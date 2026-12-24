export function breakevenGoldJumpPct(makingPct = 18, taxPct = 3, haircutPct = 2) {
  const buyMult = (1 + makingPct / 100) * (1 + taxPct / 100);
  const sellKeep = 1 - haircutPct / 100;
  return ((buyMult / Math.max(0.5, sellKeep)) - 1) * 100;
}
