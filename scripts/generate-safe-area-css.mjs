import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

function joinSafeClassSelector(...parts) {
  const className = parts.join('-');
  return (
    '.' +
    className.replace(/\\/g, '\\\\').replace(/([.#:[\]])/g, '\\$1')
  );
}

const spacingKeys = [
  '0',
  'px',
  '0.5',
  '1',
  '1.5',
  '2',
  '2.5',
  '3',
  '3.5',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  '11',
  '12',
  '14',
  '16',
  '20',
  '24',
  '28',
  '32',
  '36',
  '40',
  '44',
  '48',
  '52',
  '56',
  '60',
  '64',
  '72',
  '80',
  '96',
];

const sides = [
  { side: 'top', pad: 'padding-top', margin: 'margin-top', areaSide: 'top' },
  { side: 'right', pad: 'padding-right', margin: 'margin-right', areaSide: 'right' },
  { side: 'bottom', pad: 'padding-bottom', margin: 'margin-bottom', areaSide: 'bottom' },
  { side: 'left', pad: 'padding-left', margin: 'margin-left', areaSide: 'left' },
  // Logical (RTL-aware) sides. Components use ps-4-safe / pe-4-safe /
  // start-4-safe / end-4-safe, so these must exist or left/right insets
  // (landscape notch, punch-hole cameras, foldable cover screens) are ignored.
  {
    side: 'start',
    prefix: 's',
    pad: 'padding-inline-start',
    margin: 'margin-inline-start',
    pos: 'inset-inline-start',
    areaSide: 'start',
  },
  {
    side: 'end',
    prefix: 'e',
    pad: 'padding-inline-end',
    margin: 'margin-inline-end',
    pos: 'inset-inline-end',
    areaSide: 'end',
  },
];

function cssLength(key) {
  if (key === 'px') return '1px';
  if (key.includes('.')) return `${Number(key) * 0.25}rem`;
  return `${Number(key) * 0.25}rem`;
}

function utilityNameFromSelector(selector) {
  return selector.slice(1).replace(/\\/g, '');
}

const lines = [];

for (const { side, prefix = side[0], pad, margin, pos = side, areaSide } of sides) {
  for (const key of spacingKeys) {
    const len = cssLength(key);
    const selPt = joinSafeClassSelector(`p${prefix}`, key, 'safe');
    const selMt = joinSafeClassSelector(`m${prefix}`, key, 'safe');
    const selPos = joinSafeClassSelector(side, key, 'safe');

    const blocks = [
      [selPt, `${pad}: calc(var(--c-safe-area-${areaSide}) + ${len});`],
      [selMt, `${margin}: calc(var(--c-safe-area-${areaSide}) + ${len});`],
      [selPos, `${pos}: calc(var(--c-safe-area-${areaSide}) + ${len});`],
    ];

    // Every key, fractional ones included, is registered with @utility so
    // variants work (`md:ps-0.5-safe`). A plain class in `@layer utilities`
    // gets no variants in Tailwind 4. The emitted selector is still escaped
    // (`.ps-0\\.5-safe`).
    for (const [sel, decl] of blocks) {
      lines.push(`@utility ${utilityNameFromSelector(sel)} {`);
      lines.push(`  ${decl}`);
      lines.push('}');
    }
  }
}

const outPath = fileURLToPath(
  new URL('../registry/capacitor/styles/safe-areas-generated.css', import.meta.url),
);
writeFileSync(outPath, `${lines.join('\n')}\n`);
console.log(`wrote ${outPath}`);
