import { readFileSync, writeFileSync } from 'node:fs';

const file = 'dist/_routes.json';
const data = JSON.parse(readFileSync(file, 'utf8'));
const exclude = Array.isArray(data.exclude) ? data.exclude : [];

const coveredBySplat = (entry, splat) => {
  const prefix = splat.endsWith('/*') ? splat.slice(0, -2) : splat.slice(0, -1);
  return entry === prefix || entry.startsWith(prefix);
};

const keep = [
  ...new Set(
    exclude.filter((entry) => {
      if (entry.includes('*')) return true;
      return !exclude.some((other) => other.includes('*') && coveredBySplat(entry, other));
    })
  ),
];

data.exclude = keep;
writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
console.log(`_routes.json: ${exclude.length} exclusions -> ${keep.length} (no overlaps)`);
