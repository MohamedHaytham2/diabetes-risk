"""Train the Sugar risk model on the CDC BRFSS 2015 health indicators.

One command rebuilds model.joblib and results.json from brfss.csv.
Every number written to results.json is measured on a held-out split that
the model never sees during fitting.
"""
import json
from pathlib import Path

import joblib
import pandas as pd
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import (
    average_precision_score,
    brier_score_loss,
    roc_auc_score,
)
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

ROOT = Path(__file__).resolve().parent
CSV = ROOT / "brfss.csv"
TARGET = "Diabetes_binary"
FEATURES = [
    "HighBP", "HighChol", "CholCheck", "BMI", "Smoker", "Stroke",
    "HeartDiseaseorAttack", "PhysActivity", "Fruits", "Veggies",
    "HvyAlcoholConsump", "AnyHealthcare", "NoDocbcCost", "GenHlth",
    "MentHlth", "PhysHlth", "DiffWalk", "Sex", "Age", "Education", "Income",
]


def load():
    df = pd.read_csv(CSV)
    df = df.dropna(subset=[TARGET])
    return df


def main():
    df = load()
    X = df[FEATURES]
    y = df[TARGET].astype(int)
    X_tr, X_te, y_tr, y_te = train_test_split(
        X, y, test_size=0.2, random_state=7, stratify=y
    )

    gb = HistGradientBoostingClassifier(
        max_depth=6, max_iter=300, learning_rate=0.08, random_state=7
    )
    gb.fit(X_tr, y_tr)
    p_gb = gb.predict_proba(X_te)[:, 1]

    lr = make_pipeline(
        StandardScaler(),
        LogisticRegression(max_iter=2000, C=1.0, random_state=7),
    )
    lr.fit(X_tr, y_tr)
    p_lr = lr.predict_proba(X_te)[:, 1]

    # Risk deciles: how many of the real cases sit in the top tenth?
    order = p_gb.argsort()[::-1]
    tenth = len(order) // 10
    top = order[:tenth]
    cases = int(y_te.sum())
    caught = int(y_te.iloc[top].sum())
    base = float(y_te.mean())

    results = {
        "rows": int(len(df)),
        "features": len(FEATURES),
        "positive_rate": round(base * 100, 1),
        "train_rows": int(len(X_tr)),
        "test_rows": int(len(X_te)),
        "test_cases": cases,
        "roc_auc": round(float(roc_auc_score(y_te, p_gb)), 3),
        "average_precision": round(float(average_precision_score(y_te, p_gb)), 3),
        "brier": round(float(brier_score_loss(y_te, p_gb)), 4),
        "logistic_roc_auc": round(float(roc_auc_score(y_te, p_lr)), 3),
        "logistic_average_precision": round(float(average_precision_score(y_te, p_lr)), 3),
        "top10_flagged": int(tenth),
        "top10_caught": caught,
        "top10_precision": round(100.0 * caught / tenth, 1),
        "top10_of_all_cases": round(100.0 * caught / cases, 1),
        "lift": round((caught / tenth) / base, 2),
        "base_rate": round(base * 100, 1),
    }
    (ROOT / "results.json").write_text(json.dumps(results, indent=2) + "\n")
    joblib.dump({"model": gb, "features": FEATURES}, ROOT / "model.joblib")
    print(json.dumps(results, indent=2))


if __name__ == "__main__":
    main()
