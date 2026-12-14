import postcss from 'postcss';
import { expect, it } from 'vitest';

import { compileHds } from './compile-hds.js';

const selector = '.usa-radio__input:checked + .usa-radio__label::before';

it('keeps the selected radio perceivable in forced-colors mode', () => {
  const css = compileHds();
  const stylesheet = postcss.parse(css);
  let selectedColor;

  stylesheet.walkAtRules('media', (media) => {
    if (media.params !== '(forced-colors: active)') return;
    media.walkRules(selector, (rule) => {
      rule.walkDecls('background-color', (decl) => {
        selectedColor = decl.value;
      });
    });
  });

  // Highlight, not SelectedItem: see the comment on this rule in _form.scss.
  expect(selectedColor).toBe('Highlight');
}, 15_000);
