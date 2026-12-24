import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { breakevenGoldJumpPct } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.formats.map(f=>({ ...f, jump: breakevenGoldJumpPct(f.making, f.tax, f.haircut) }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['format,making_pct,tax_pct,haircut_pct,breakeven_jump_pct', ...rows.map(r=>`${r.id},${r.making},${r.tax},${r.haircut},${r.jump.toFixed(1)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — Gold Jewelry Spread Trap', '',
  `A **Gold ETF** breaks even after a **+${rows[0].jump.toFixed(2)}%** price move. Buying **designer bridal jewelry (22% making + 3% GST + 3% melt haircut)** requires spot gold to surge **+${rows[3].jump.toFixed(1)}%** just to recover your principal.`, '',
  '## What This Calculation Cannot Say',
  '- Jewelry carries wearable joy and cultural heritage value that financial ETFs cannot provide.',
  '- Zero-making exchange offers offset part of the spread if rolling into new jewelry rather than cash.', ''
].join('\n'));
console.log('Wrote gold spread results');
