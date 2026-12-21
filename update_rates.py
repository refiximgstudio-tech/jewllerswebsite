"""
Nandlal Jewellers (नंदलाल ज्वेलर) — Live Gold & Silver Rate Updater
Fetches live XAU (Gold) and XAG (Silver) prices in INR from GoldAPI.io,
converts troy ounce prices to per-10g and per-gram rates for 24K, 22K,
18K, 18K Rose Gold, and 925 Sterling Silver, and writes assets/data/rates.json.
"""

from __future__ import annotations

import json
import os
import sys
from datetime import datetime, timezone, timedelta
from pathlib import Path
from typing import Any
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

TROY_OUNCE_TO_GRAMS = 31.1034768
IST = timezone(timedelta(hours=5, minutes=30))
BASE_DIR = Path(__file__).resolve().parent
ENV_PATH = BASE_DIR / ".env"
OUTPUT_PATH = BASE_DIR / "assets" / "data" / "rates.json"

PURITY_FACTORS = {
    "gold24K": 1.000,
    "gold22K": 0.916,
    "gold18K": 0.750,
    "silver925": 0.925,
}


def load_env_file(env_path: Path) -> None:
    """Load simple KEY=VALUE pairs from .env without requiring external packages."""
    if not env_path.exists():
        return
    for raw_line in env_path.read_text(encoding="utf-8").splitlines():
        line = raw_line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, value = line.split("=", 1)
        key = key.strip()
        value = value.strip().strip('"').strip("'")
        if key and key not in os.environ:
            os.environ[key] = value


def fetch_metal_price_inr(symbol: str, api_key: str) -> dict[str, Any]:
    """Fetch spot metal quote in INR from GoldAPI.io."""
    url = f"https://www.goldapi.io/api/{symbol}/INR"
    request = Request(
        url,
        headers={
            "x-access-token": api_key,
            "Content-Type": "application/json",
            "User-Agent": "NandlalJewellers-RateUpdater/1.0",
        },
    )
    with urlopen(request, timeout=15) as response:
        payload = json.loads(response.read().decode("utf-8"))

    if "price" not in payload or not isinstance(payload["price"], (int, float)):
        raise ValueError(f"Unexpected GoldAPI response for {symbol}")
    return payload


def price_per_10g_from_payload(payload: dict[str, Any]) -> float:
    """
    Extract price per 10 grams in INR from a GoldAPI response.
    Uses price_gram_24k when provided for gold, otherwise converts troy-ounce price.
    """
    if isinstance(payload.get("price_gram_24k"), (int, float)):
        return float(payload["price_gram_24k"]) * 10.0
    ounce_price = float(payload["price"])
    return (ounce_price / TROY_OUNCE_TO_GRAMS) * 10.0


def build_rates_payload(gold_10g_24k: float, silver_10g_fine: float, source: str) -> dict[str, Any]:
    """Compute purity-adjusted per-10g and per-gram rates in INR."""
    now_ist = datetime.now(IST)

    gold_24k = round(gold_10g_24k * PURITY_FACTORS["gold24K"], 2)
    gold_22k = round(gold_10g_24k * PURITY_FACTORS["gold22K"], 2)
    gold_18k = round(gold_10g_24k * PURITY_FACTORS["gold18K"], 2)
    # 18K Rose Gold includes copper-alloy craftsmanship parity slightly above 18K yellow base
    rose_gold_18k = round(gold_18k * 1.013, 2)
    silver_925 = round(silver_10g_fine * PURITY_FACTORS["silver925"], 2)

    rates_10g = {
        "gold24K": gold_24k,
        "gold22K": gold_22k,
        "gold18K": gold_18k,
        "roseGold18K": rose_gold_18k,
        "silver925": silver_925,
    }
    per_gram = {key: round(val / 10.0, 2) for key, val in rates_10g.items()}

    return {
        "currency": "INR",
        "unit": "10g",
        "source": source,
        "updatedAt": now_ist.isoformat(timespec="seconds"),
        "updatedDateDisplay": now_ist.strftime("%d %b %Y, %I:%M %p IST"),
        "rates": rates_10g,
        "perGram": per_gram,
    }


def main() -> int:
    load_env_file(ENV_PATH)
    api_key = os.getenv("GOLDAPI_KEY", "").strip()

    if not api_key or api_key == "your_goldapi_key_here":
        print(
            "Error: GOLDAPI_KEY is not configured. Copy .env.example to .env and add your GoldAPI.io key.",
            file=sys.stderr,
        )
        return 1

    try:
        gold_payload = fetch_metal_price_inr("XAU", api_key)
        silver_payload = fetch_metal_price_inr("XAG", api_key)
    except (HTTPError, URLError, TimeoutError, ValueError, json.JSONDecodeError) as exc:
        print(f"Failed to fetch live rates from GoldAPI.io: {exc}", file=sys.stderr)
        return 2

    gold_10g_24k = price_per_10g_from_payload(gold_payload)
    silver_10g_fine = price_per_10g_from_payload(silver_payload)

    output_data = build_rates_payload(
        gold_10g_24k=gold_10g_24k,
        silver_10g_fine=silver_10g_fine,
        source="GoldAPI.io Live Spot (INR)",
    )

    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_PATH.write_text(json.dumps(output_data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Updated live metal rates -> {OUTPUT_PATH}")
    print(json.dumps(output_data["rates"], indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
