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
// Component-only pieces: the Range thumb variant, the Material JS ripple wave and
// its colors, and the iOS preloader spin.
const components = await postcss([tailwindcss()]).process(
  `${css}\n@source inline("range-thumb:w-7 active:range-thumb:scale-150 touch-ripple-primary touch-ripple-white touch-ripple-black animate-preloader-ios");`,
  { from },
);
expectations.push(
  [/::-webkit-slider-thumb[^{]*\{[^}]*width:\s*(?:calc\(var\(--spacing\)\s*\*\s*7\)|1\.75rem)/, 'range-thumb variant (webkit)'],
  [/::-moz-range-thumb/, 'range-thumb variant (moz)'],
  [/\.active\\:range-thumb\\:scale-150\s*\{\s*&:active\s*\{\s*&::-webkit-slider-thumb/, 'active:range-thumb order'],
  [/\.c-touch-ripple-wave\s*\{[^}]*animation:\s*c-touch-ripple-in/, 'touch ripple wave'],
  [/@keyframes c-touch-ripple-in/, 'touch ripple keyframes'],
  // Must not depend on --c-primary-rgb: plugin-base.js emits it comma-separated, so `rgb(x / a)` is invalid.
  [/\.touch-ripple-primary\s*\{[^}]*--c-touch-ripple-color:\s*color-mix\(in srgb, var\(--color-primary\)/, 'touch-ripple-primary'],
  [/\.animate-preloader-ios\s*\{/, 'iOS preloader animation'],
  [/--animate-preloader-ios:\s*preloader-ios-spin/, 'iOS preloader animation token'],
  [/@keyframes preloader-ios-spin/, 'iOS preloader keyframes'],
);
const motionCss = motion.css + components.css;
for (const [pattern, name] of expectations) {
  if (!pattern.test(motionCss)) {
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
