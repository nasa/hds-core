import postcss from 'postcss';
import { expect, it } from 'vitest';

import { compileHds } from './compile-hds.js';

const selector = '.usa-link--external::after';

it('keeps the external-link arrow perceivable in forced-colors mode', () => {
  const css = compileHds();
  const stylesheet = postcss.parse(css);
  let arrowColor;

  stylesheet.walkAtRules('media', (media) => {
    if (media.params !== '(forced-colors: active)') return;
    media.walkRules(selector, (rule) => {
      rule.walkDecls('background-color', (decl) => {
        arrowColor = decl.value;
      });
    });
  });

  expect(arrowColor).toBe('CanvasText');
}, 15_000);
