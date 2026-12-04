// Guards the component class maps against motion regressions.
//
// A `duration-*` utility without a `transition-*` property utility falls back to the
// CSS initial value `transition-property: all`, so every property change (width,
// padding, border-width, ...) animates. Each resolved class string (per theme and
// state, like the components build them) that sets a duration must name its
// transition properties explicitly.
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { repoRoot } from './repo-root.mjs';

const classesDir = join(repoRoot, 'src/shared/classes');

// Stand-in for colors, class names and helper callbacks: callable, stringifies to ''.
const stub = () =>
  new Proxy(function stubFn() {}, {
    get: (target, key) =>
      key === Symbol.toPrimitive || key === 'toString' ? () => '' : stub(),
    apply: (target, thisArg, args) =>
      typeof args[0] === 'string' ? args[0] : '',
  });
const propsWith = (value) => new Proxy({}, { get: () => value });

const THEME_KEYS = ['common', 'ios', 'material'];
const pick = (node, theme) =>
  [node.common, node[theme]].filter((v) => typeof v === 'string').join(' ');

// Mirrors themeClasses(): base = common + theme, each state = base + state classes.
function resolve(node, theme, path, out) {
  if (typeof node === 'string') {
    out.push([path, node]);
    return;
  }
  if (!node || typeof node !== 'object') return;
  const base = pick(node, theme);
  out.push([path, base]);
  for (const key of Object.keys(node)) {
    const value = node[key];
    if (THEME_KEYS.includes(key)) {
      if (value && typeof value === 'object') resolve(value, theme, `${path}.${key}`, out);
      continue;
    }
    if (typeof value === 'string') {
      out.push([`${path}.${key}`, `${base} ${value}`]);
    } else if (value && typeof value === 'object') {
      out.push([`${path}.${key}`, `${base} ${pick(value, theme)}`]);
      for (const sub of Object.keys(value).filter((k) => !THEME_KEYS.includes(k))) {
        resolve(value[sub], theme, `${path}.${key}.${sub}`, out);
      }
    }
  }
}

const implicitAll = (tokens) =>
  tokens.some((t) => /^duration-[1-9]/.test(t)) &&
  !tokens.some((t) => /^transition-/.test(t));

const failures = [];
let checked = 0;
for (const file of readdirSync(classesDir).filter((f) => f.endsWith('.js'))) {
  const mod = await import(pathToFileURL(join(classesDir, file)).href);
  for (const [name, fn] of Object.entries(mod)) {
    if (typeof fn !== 'function') continue;
    // Exercise both the "all props off" and "all props on" branches.
    for (const props of [propsWith(''), propsWith(true)]) {
      const result = fn(props, stub(), stub(), stub(), stub());
      for (const theme of ['ios', 'material']) {
        const out = [];
        for (const key of Object.keys(result)) resolve(result[key], theme, key, out);
        for (const [path, value] of out) {
          checked += 1;
          const tokens = String(value).split(/\s+/).filter(Boolean);
          if (implicitAll(tokens.filter((t) => !t.includes(':')))) {
            failures.push(`${name} (${theme}) ${path}`);
          }
          // Same rule for the range thumb pseudo-element variant.
          const thumb = tokens
            .filter((t) => t.startsWith('range-thumb:'))
            .map((t) => t.slice('range-thumb:'.length));
          if (implicitAll(thumb)) failures.push(`${name} (${theme}) ${path} [range-thumb]`);
        }
      }
    }
  }
}

assert.ok(checked > 500, `expected to check many class strings, checked ${checked}`);
assert.deepEqual(
  [...new Set(failures)],
  [],
  'class strings with duration-* but no transition-* property (implicit `transition: all`)',
);
console.log(`test-class-motion: ok (${checked} class strings)`);

// Filled buttons use a primary background, so a primary focus ring drawn inside them is
// invisible. Inset rings on Button/Stepper must follow the text color instead.
{
  const { ButtonClasses } = await import(pathToFileURL(join(classesDir, 'ButtonClasses.js')).href);
  const { StepperClasses } = await import(pathToFileURL(join(classesDir, 'StepperClasses.js')).href);
  const button = ButtonClasses(propsWith(''), stub(), stub(), stub()).base.common;
  const stepper = StepperClasses(propsWith(''), stub()).button.common;
  for (const [name, value] of [['Button', button], ['Stepper button', stepper]]) {
    assert.match(value, /focus-visible:outline-current/, `${name} focus ring must contrast with its fill`);
    assert.doesNotMatch(value, /focus-visible:outline-primary/, `${name} focus ring must not match a primary fill`);
    // Inset past the 2px iOS outline border, so it never sits on top of it.
    assert.match(value, /focus-visible:-outline-offset-4/, `${name} focus ring must clear the outline border`);
  }
  console.log('test-class-motion: focus rings ok');
}
