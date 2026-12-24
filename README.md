# Gold Jewelry Spread Trap

**Question:** How much must gold rise just for you to break even after buying jewelry with 18% making charges + 3% GST?

> Exact round-trip breakeven gold-price jump comparing sovereign gold ETFs, coins, plain bangles, and bridal jewelry.

Part of the open-calculation Tier 3 series (`#363`, `Strange money & economic traps`). Parent scaffold: `MoneyAtlas`.

## Live site (once published)
- GitHub Pages: `https://sanh2o.github.io/gold-jewelry-making-charge-spread-trap/`
- Interactive calculator: `calculator.html`
- Equations, sources & limits: `methods.html`
- Deterministic outputs: `results/RESULTS.md` and `results/results.csv`

## Reproduce locally
```bash
python3 scripts/build_data.py
node --test tests/*.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

## What This Calculation Cannot Say
- Excludes capital-gains tax on resale and annual locker/insurance fees.

## License
MIT License — see `LICENSE`. Zero LLM calls in the calculation pipeline.
