#!/usr/bin/env python3
"""Generate web/data/study.json for gold-jewelry-making-charge-spread-trap."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"
PAYLOAD = {
  "schema": "gold-spread-v1",
  "formats": [
    {
      "id": "etf",
      "label": "Gold ETF (0.5% spread)",
      "making": 0,
      "tax": 0,
      "haircut": 0.5
    },
    {
      "id": "coin",
      "label": "24K bullion coin (3% make + 3% GST)",
      "making": 3,
      "tax": 3,
      "haircut": 1.0
    },
    {
      "id": "plain",
      "label": "Plain 22K bangle (10% make + 3%)",
      "making": 10,
      "tax": 3,
      "haircut": 2.0
    },
    {
      "id": "designer",
      "label": "Bridal/designer (22% make + 3%)",
      "making": 22,
      "tax": 3,
      "haircut": 3.0
    }
  ]
}


def main() -> None:
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(PAYLOAD, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    print(f"Wrote {OUT.name} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
