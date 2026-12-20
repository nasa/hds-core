import StyleDictionary from 'style-dictionary';
import { fileHeader } from 'style-dictionary/utils';

// -------------------------------------------------------
// Name transform: drop 'default' as the last path segment.
// border.radius.default → hds-border-radius (not hds-border-radius-default)
// Runs after name/kebab so token.name is already set with prefix.
// -------------------------------------------------------
StyleDictionary.registerTransform({
  name: 'name/hds/drop-default',
  type: 'name',
  filter: (token) => token.path[token.path.length - 1] === 'default',
  transform: (token) => token.name.replace(/-default$/, ''),
});

// -------------------------------------------------------
// Letter-spacing value transform: normalize '0em' → '0' (unitless).
// CSS accepts both, but unitless is canonical for zero values.
// All other values pass through unchanged (e.g. '-0.07em' stays '-0.07em').
// -------------------------------------------------------
StyleDictionary.registerTransform({
  name: 'value/hds/ls-normalize-zero',
  type: 'value',
  filter: (token) => token.path[0] === 'letter-spacing',
  transform: (token) => {
    const v = token.$value ?? token.value;
    return v === '0em' ? '0' : v;
  },
});

// -------------------------------------------------------
// Token categories. `label` heads each group in the generated custom
// properties and is the `category` a <TokenTable> in the Storybook docs
// selects. `preview` tells TokenTable how to draw the token
// (stories/helpers/TokenTable.jsx). Group comments live in the Sass
// source only; they are stripped from the minified CSS, so the public
// contract is unchanged.
// -------------------------------------------------------
const tokenCategory = (token) => {
  const [domain, sub] = token.path;
  switch (domain) {
    case 'color':
      return { label: 'Colors', preview: 'color' };
    case 'border':
      return sub === 'radius'
        ? { label: 'Border Radius', preview: 'border-radius' }
        : { label: 'Border Widths', preview: 'border-width' };
    case 'focus':
      return { label: 'Focus', preview: `focus-${sub}` };
    case 'layout':
      return { label: 'Layout', preview: 'length' };
    case 'spacing':
      return { label: 'Spacing', preview: 'length' };
    case 'line-height':
      return { label: 'Line Heights', preview: 'line-height' };
    case 'letter-spacing':
      return { label: 'Letter Spacing', preview: 'letter-spacing' };
    case 'font-weight':
      return { label: 'Font Weights', preview: 'font-weight' };
    case 'font-size':
      return { label: 'Font Sizes', preview: 'font-size' };
    case 'font-family':
      return { label: 'Font Families', preview: 'font-family' };
    case 'motion':
      return sub === 'easing'
        ? { label: 'Motion Easing', preview: 'easing' }
        : { label: 'Motion Duration', preview: 'duration' };
    default:
      return { label: domain, preview: null };
  }
};

const tokenDescription = (token) => (token.$description ?? token.description ?? '').replace(/\s+/g, ' ').trim();

// -------------------------------------------------------
// CSS format: :root { … } with no @layer wrapper. hds.scss loads
// the base tree inside `@layer hds-base` already; a wrapper here
// would nest an hds-base sublayer whose declarations lose to any
// direct hds-base rule, silently reversing source-order semantics.
// Emits a comment naming each domain group (see tokenCategory).
// -------------------------------------------------------
StyleDictionary.registerFormat({
  name: 'hds/css/custom-properties',
  format: async ({ dictionary, file }) => {
    const header = await fileHeader({ file });
    const lines = [];
    let currentLabel = null;
    for (const token of dictionary.allTokens) {
      const { label } = tokenCategory(token);
      if (label !== currentLabel) {
        if (lines.length) lines.push('');
        lines.push(`  /* ${label} */`);
        currentLabel = label;
      }
      const value = token.$value ?? token.value;
      // Append the token's description as an inline comment, so the usage
      // guidance in tokens.json travels with the Sass source. Stripped from
      // the minified CSS, so the public contract is unaffected.
      const desc = tokenDescription(token).replace(/\*\//g, '* /');
      lines.push(`  --${token.name}: ${value};` + (desc ? ` /* ${desc} */` : ''));
    }
    return `${header}:root {\n${lines.join('\n')}\n}\n`;
  },
});

// -------------------------------------------------------
// Docs data: one entry per custom property, in output order, for the
// <TokenTable> doc block and the llms/skill export. Committed like the
// Sass outputs, so check:tokens catches drift.
// -------------------------------------------------------
StyleDictionary.registerFormat({
  name: 'hds/json/token-docs',
  format: ({ dictionary }) => {
    const names = new Set(dictionary.allTokens.map((t) => `--${t.name}`));
    const tokens = dictionary.allTokens.map((token) => {
      const { label, preview } = tokenCategory(token);
      const name = `--${token.name}`;
      const value = String(token.$value ?? token.value);
      const description = tokenDescription(token);
      const [summary, details = ''] = splitSummary(description);
      if (summary.length > SUMMARY_MAX) {
        throw new Error(
          `${name}: the first sentence of its $description is ${summary.length} characters (max ${SUMMARY_MAX}). ` +
            'Docs show only that sentence until expanded, so it must stand alone: shorten it and move detail into later sentences.',
        );
      }
      const entry = { name, value, category: label, preview, description, summary, details };
      if (preview === 'color') entry.contrast = contrastPair(value, name);
      if (preview === 'duration') {
        entry.easing = DURATION_EASING[token.path.at(-1)] ?? '--hds-motion-easing';
        if (!names.has(entry.easing)) throw new Error(`${name}: paired easing ${entry.easing} is not a token.`);
      }
      return entry;
    });
    return `${JSON.stringify(tokens, null, 2)}\n`;
  },
});

// The docs show a description's first sentence and put the rest behind a
// "More" control, so that sentence is the token's one-line summary. Split
// at a sentence end followed by a capital (".usa-button" mid-sentence is
// not a sentence end).
const SUMMARY_MAX = 100;
const splitSummary = (text) => {
  const m = text.match(/^(.*?[.!?])\s+(?=[A-Z(])(.*)$/);
  return m ? [m[1], m[2]] : [text, ''];
};

// Each duration is used with one easing curve (see the motion group's
// $description). Blink pairs with Snap; every other duration with Default.
// The docs preview plays each duration on its curve.
const DURATION_EASING = { blink: '--hds-motion-easing-snap' };

// WCAG 2.x contrast ratio of a color token against white and black, the
// two surfaces HDS text sits on. Shown on color swatches in the docs.
const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  // Rounded down, so a ratio just under a WCAG threshold never displays as passing it.
  return Math.floor(((hi + 0.05) / (lo + 0.05)) * 100) / 100;
};
const contrastPair = (value, name) => {
  if (!/^#[0-9a-f]{6}$/i.test(value)) throw new Error(`${name}: contrast needs a #rrggbb value, got ${value}.`);
  return { white: ratio(value, '#ffffff'), black: ratio(value, '#000000') };
};

// -------------------------------------------------------
// Shared transform list for both platforms.
// Omits size/rem intentionally; HDS dimension values are px, not rem.
// Omitting size/rem keeps 1px as 1px (not 0.0625rem).
// -------------------------------------------------------
const hdsTransforms = [
  'attribute/cti',
  'name/kebab',
  'name/hds/drop-default',
  'color/css',
  'value/hds/ls-normalize-zero',
  // Serializes cubicBezier arrays as cubic-bezier(...). Without it the raw
  // array reaches the output and neither Sass nor CSS can use it.
  'cubicBezier/css',
];

StyleDictionary.registerTransformGroup({
  name: 'hds/scss',
  transforms: hdsTransforms,
});

StyleDictionary.registerTransformGroup({
  name: 'hds/css',
  transforms: hdsTransforms,
});

// Tokens emitted as custom properties: everything except dataviz,
// breakpoints (Sass-only) and typography composites.
const isCustomProperty = (token) => {
  const domain = token.path[0];
  return domain !== 'dataviz' && domain !== 'breakpoint' && token.$type !== 'typography';
};

export default {
  source: ['tokens.json'],
  platforms: {
    scss: {
      transformGroup: 'hds/scss',
      prefix: 'hds',
      buildPath: 'src/scss/',
      files: [
        {
          destination: '_hds-tokens.scss',
          format: 'scss/variables',
          filter: (token) => {
            // Exclude dataviz and typography composites (source of truth only)
            return token.path[0] !== 'dataviz' && token.$type !== 'typography';
          },
        },
      ],
    },
    css: {
      transformGroup: 'hds/css',
      prefix: 'hds',
      buildPath: 'src/scss/base/',
      files: [
        {
          destination: '_custom-properties.scss',
          format: 'hds/css/custom-properties',
          filter: isCustomProperty,
        },
      ],
    },
    docs: {
      transformGroup: 'hds/css',
      prefix: 'hds',
      buildPath: 'stories/helpers/',
      files: [
        {
          destination: 'design-tokens.json',
          format: 'hds/json/token-docs',
          filter: isCustomProperty,
        },
      ],
    },
  },
};
