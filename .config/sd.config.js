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
    const tokens = dictionary.allTokens.map((token) => {
      const { label, preview } = tokenCategory(token);
      return {
        name: `--${token.name}`,
        value: String(token.$value ?? token.value),
        category: label,
        preview,
        description: tokenDescription(token),
      };
    });
    return `${JSON.stringify(tokens, null, 2)}\n`;
  },
});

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
