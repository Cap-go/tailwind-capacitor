const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const postcss = require('postcss');
const tailwindcss = require('@tailwindcss/postcss');
const joinSafeClassSelector = require('../src/config/join-safe-class-selector.js');

assert.equal(joinSafeClassSelector('top', '0.5', 'safe'), '.top-0\\.5-safe');
assert.equal(joinSafeClassSelector('mr', '1.5', 'safe'), '.mr-1\\.5-safe');

function assertSafeAreaSourceCss() {
  const generated = readFileSync(
    `${process.cwd()}/registry/capacitor/styles/safe-areas-generated.css`,
    'utf8',
  );
  assert.ok(
    generated.includes('padding-top:'),
    'safe area generator must emit hyphenated CSS properties',
  );
  assert.ok(
    !generated.includes('paddingTop'),
    'safe area generator must not emit camelCase CSS properties',
  );
}

assertSafeAreaSourceCss();

async function assertGeneratedCss() {
  const from = `${process.cwd()}/registry/capacitor/styles/tailwind-capacitor.css`;
  const css = readFileSync(from, 'utf8');
  const result = await postcss([tailwindcss()]).process(css, { from });

  assert.ok(
    !/\.[a-z]+-\d+\.\d+-safe/.test(result.css),
    'found unescaped fractional safe-area selector in generated CSS',
  );
  assert.ok(
    result.css.includes('top-0\\.5-safe') || result.css.includes('.top-0\\.5-safe'),
    'expected escaped top-0.5-safe utility in generated CSS',
  );
}

// Components use logical safe-area utilities (ListItem ps-4-safe / pe-4-safe,
// Toast sm:start-4-safe / sm:end-4-safe). They must be generated, and the
// logical vars must be re-resolved per element; otherwise left/right insets
// (landscape notch, punch-hole cameras, foldable cover screens) are ignored.
async function assertLogicalSafeAreaUtilities() {
  const from = `${process.cwd()}/registry/capacitor/styles/tailwind-capacitor.css`;
  const css = readFileSync(from, 'utf8');
  const probe = `${css}\n@source inline("ps-4-safe pe-4-safe ms-2-safe me-2-safe start-4-safe end-4-safe");\n`;
  const result = await postcss([tailwindcss()]).process(probe, { from });
  const expectations = {
    '.ps-4-safe': 'padding-inline-start: calc(var(--c-safe-area-start) + 1rem)',
    '.pe-4-safe': 'padding-inline-end: calc(var(--c-safe-area-end) + 1rem)',
    '.ms-2-safe': 'margin-inline-start: calc(var(--c-safe-area-start) + 0.5rem)',
    '.me-2-safe': 'margin-inline-end: calc(var(--c-safe-area-end) + 0.5rem)',
    '.start-4-safe': 'inset-inline-start: calc(var(--c-safe-area-start) + 1rem)',
    '.end-4-safe': 'inset-inline-end: calc(var(--c-safe-area-end) + 1rem)',
  };
  for (const [selector, declaration] of Object.entries(expectations)) {
    const block = result.css.split(`${selector} {`)[1];
    assert.ok(block, `expected ${selector} utility in generated CSS`);
    assert.ok(
      block.slice(0, block.indexOf('}')).includes(declaration),
      `expected ${selector} to contain "${declaration}"`,
    );
  }
  assert.match(
    result.css,
    /:where\(\*, ::before, ::after\) \{\s*--c-safe-area-start: var\(--c-safe-area-left\);/,
    'logical safe-area vars must be resolved on every element, not only :root',
  );
}

assertGeneratedCss()
  .then(assertLogicalSafeAreaUtilities)
  .then(() => {
    console.log('verify-safe-area-selectors: ok');
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
