"""Download the CDC BRFSS 2015 health indicators file used by train.py.

253,680 rows, 21 answers and one diabetes label, published by the CDC as part
of the Behavioral Risk Factor Surveillance System. Public domain.
"""
import sys
import urllib.request
from pathlib import Path

URL = ("https://raw.githubusercontent.com/AlainDot/mlzc-cp1/main/data/"
       "diabetes_binary_health_indicators_BRFSS2015.csv")
OUT = Path(__file__).resolve().parent / "brfss.csv"


def main():
    if OUT.exists() and OUT.stat().st_size > 1_000_000:
        print(f"{OUT.name} already here, {OUT.stat().st_size:,} bytes")
        return
    print(f"downloading to {OUT} ...")
    urllib.request.urlretrieve(URL, OUT)
    print(f"done, {OUT.stat().st_size:,} bytes")


if __name__ == "__main__":
    sys.exit(main())
