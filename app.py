"""Sugar: a diabetes risk read from nine answers, on the CDC BRFSS 2015 survey.

Standard library HTTP server, no framework. The model loads once at startup.

Routes
  GET  /                 the page
  GET  /static/<file>    css, js and the Arabic font
  GET  /api/meta         the measured numbers and the question lists
  POST /api/score        nine answers in, a probability and the drivers out
"""
from __future__ import annotations

import json
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

import joblib
import pandas as pd

ROOT = Path(__file__).parent
STATIC = ROOT / "static"
PORT = 8070

BUNDLE = joblib.load(ROOT / "model.joblib")
MODEL = BUNDLE["model"]
FEATURES = BUNDLE["features"]
RESULTS = json.loads((ROOT / "results.json").read_text(encoding="utf-8"))

# The nine answers the page asks. Everything else in the 21-column survey is
# held at its population value, which the README states plainly.
ASKED = [
    "Age", "Sex", "BMI", "HighBP", "HighChol", "GenHlth",
    "PhysActivity", "Smoker", "DiffWalk", "HeartDiseaseorAttack",
    "Fruits", "Veggies",
]

# Population values from the survey, used for the columns the page does not ask.
POPULATION = {
    "CholCheck": 0.96, "Stroke": 0.04, "HvyAlcoholConsump": 0.06,
    "AnyHealthcare": 0.95, "NoDocbcCost": 0.08, "MentHlth": 3.0,
    "PhysHlth": 4.0, "Education": 5.0, "Income": 6.0,
}

# A healthy answer for each asked question, used to explain the score.
HEALTHY = {
    "HighBP": 0.0, "HighChol": 0.0, "Smoker": 0.0, "DiffWalk": 0.0,
    "HeartDiseaseorAttack": 0.0, "GenHlth": 1.0, "PhysActivity": 1.0,
    "Fruits": 1.0, "Veggies": 1.0, "BMI": 24.0,
}

LABELS = {
    "BMI": ("body mass index", "مؤشر كتلة الجسم"),
    "Age": ("age band", "الفئة العمرية"),
    "HighBP": ("high blood pressure", "ضغط الدم العالي"),
    "HighChol": ("high cholesterol", "الكوليسترول العالي"),
    "GenHlth": ("general health", "الصحة العامة"),
    "PhysActivity": ("physical activity", "النشاط البدني"),
    "Smoker": ("smoking", "التدخين"),
    "DiffWalk": ("difficulty walking", "صعوبة المشي"),
    "HeartDiseaseorAttack": ("heart disease", "أمراض القلب"),
    "Fruits": ("fruit daily", "فاكهة يوميًا"),
    "Veggies": ("vegetables daily", "خضار يوميًا"),
    "Sex": ("sex", "النوع"),
}


def row_from(payload: dict) -> pd.DataFrame:
    row = dict(POPULATION)
    row.update({
        "Age": float(payload.get("age", 8)),
        "Sex": 1.0 if payload.get("sex") == "male" else 0.0,
        "BMI": float(payload.get("bmi", 27)),
        "HighBP": 1.0 if payload.get("highbp") else 0.0,
        "HighChol": 1.0 if payload.get("highchol") else 0.0,
        "GenHlth": float(payload.get("genhlth", 3)),
        "PhysActivity": 1.0 if payload.get("physact") else 0.0,
        "Smoker": 1.0 if payload.get("smoker") else 0.0,
        "DiffWalk": 1.0 if payload.get("diffwalk") else 0.0,
        "HeartDiseaseorAttack": 1.0 if payload.get("heart") else 0.0,
        "Fruits": 1.0 if payload.get("fruits") else 0.0,
        "Veggies": 1.0 if payload.get("veggies") else 0.0,
    })
    return pd.DataFrame([row])[FEATURES]


def probability(frame: pd.DataFrame) -> float:
    return float(MODEL.predict_proba(frame)[0, 1])


def drivers(frame: pd.DataFrame, base: float) -> list[dict]:
    """Move one answer at a time to its healthy value and keep the biggest drops."""
    out = []
    for key, healthy in HEALTHY.items():
        probe = frame.copy()
        probe[key] = healthy
        moved = probability(probe)
        out.append({
            "key": key,
            "delta": round(100 * (base - moved), 1),
            "moved": round(100 * moved, 1),
        })
    out.sort(key=lambda d: -d["delta"])
    return [d for d in out if d["delta"] >= 0.5][:3]


def band(risk: float) -> str:
    if risk < 0.25:
        return "low"
    if risk < 0.5:
        return "watch"
    return "high"


class Sugar(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, *args):
        pass

    def send(self, body, status=200, ctype="application/json; charset=utf-8"):
        if isinstance(body, (dict, list)):
            body = json.dumps(body, ensure_ascii=False)
        if isinstance(body, str):
            body = body.encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        url = urlparse(self.path)
        if url.path in ("/", "/index.html"):
            return self.send((STATIC / "index.html").read_text(encoding="utf-8"),
                             ctype="text/html; charset=utf-8")
        if url.path.startswith("/static/"):
            name = url.path.split("/")[-1]
            target = STATIC / name
            if not target.exists():
                target = ROOT / "fonts" / name
            if not target.exists():
                return self.send({"error": "not found"}, 404)
            if target.suffix == ".ttf":
                return self.send(target.read_bytes(), ctype="font/ttf")
            kind = {"css": "text/css; charset=utf-8",
                    "js": "application/javascript; charset=utf-8"}.get(
                name.rsplit(".", 1)[-1], "text/plain; charset=utf-8")
            return self.send(target.read_text(encoding="utf-8"), ctype=kind)
        if url.path == "/api/meta":
            return self.send({"results": RESULTS})
        return self.send({"error": "not found"}, 404)

    def do_POST(self):
        url = urlparse(self.path)
        if url.path != "/api/score":
            return self.send({"error": "not found"}, 404)
        length = int(self.headers.get("Content-Length") or 0)
        try:
            payload = json.loads(self.rfile.read(length) or b"{}")
        except json.JSONDecodeError:
            return self.send({"error": "bad json"}, 400)
        frame = row_from(payload)
        risk = probability(frame)
        return self.send({
            "risk": round(100 * risk, 1),
            "band": band(risk),
            "drivers": drivers(frame, risk),
        })


def main():
    server = ThreadingHTTPServer(("127.0.0.1", PORT), Sugar)
    print(f"Sugar on http://127.0.0.1:{PORT}")
    server.serve_forever()


if __name__ == "__main__":
    main()
