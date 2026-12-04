import postcss from 'postcss';
import tailwindcss from '@tailwindcss/postcss';
import { readFileSync } from 'node:fs';

const css = readFileSync(
  new URL('../registry/capacitor/styles/tailwind-capacitor.css', import.meta.url),
  'utf8',
);

const from = new URL(
  '../registry/capacitor/styles/tailwind-capacitor.css',
  import.meta.url,
).pathname;
const result = await postcss([tailwindcss()]).process(css, { from });
if (!result.css.includes('.top-safe')) {
  console.error('missing top-safe utility');
  process.exit(1);
}

// Motion utilities used by the overlay components must exist and stay on the compositor.
const motion = await postcss([tailwindcss()]).process(
  `${css}\n@source inline("transition-transform-opacity ease-material-in ease-material-in-popup shadow-ios-toggle touch-ripple");`,
  { from },
);
const expectations = [
  [/\.transition-transform-opacity\s*\{[^}]*transition-property:\s*transform,\s*translate,\s*scale,\s*rotate,\s*opacity/, 'transition-transform-opacity'],
  [/\.ease-material-in\s*\{[^}]*--ease-material-in/, 'ease-material-in'],
  [/\.ease-material-in-popup\s*\{/, 'ease-material-in-popup'],
  [/\.shadow-ios-toggle\s*\{/, 'shadow-ios-toggle'],
  [/touch-action:\s*manipulation/, 'touch-action manipulation on controls'],
];
for (const [pattern, name] of expectations) {
  if (!pattern.test(motion.css)) {
    console.error(`missing ${name}`);
    process.exit(1);
  }
}
const ripple = motion.css.slice(motion.css.indexOf('.touch-ripple'));
if (/transition:\s*width/.test(ripple.slice(0, 1500))) {
  console.error('touch-ripple still animates width/height');
  process.exit(1);
}

console.log('smoke-tailwind-v4: ok', result.css.length);
