// ============================================================
// Input Prefix and Suffix — unstyled USWDS baseline (lab)
// @nasa-hds/core
//
// HDS styling: none on `.usa-input-group` or its prefix and suffix. The
// inner `<input>` keeps `.usa-input`, which `components/_form.scss`
// themes in `@layer hds-components`. That layer outranks `uswds`, so the
// HDS input border and padding override the group's own. That collision
// is what this file shows.
//
// USWDS docs:   https://designsystem.digital.gov/components/input-prefix-suffix/
// USWDS styles: packages/usa-input-prefix-suffix/src/styles/_usa-input-prefix-suffix.scss
// USWDS JS:     none
//
// Findings: docs/UNSTYLED-USWDS-INVENTORY.md → "Input Prefix and Suffix".
// Hidden from the sidebar and from Vitest; see stories/lab/README.md.
// ============================================================

import {
  block,
  disabledAttr,
  labParams,
  labPaletteHoverParams,
  labPaletteParams,
  labPaletteRender,
  stack,
} from './labHelpers';

export default {
  title: 'Components/Input Prefix and Suffix',
  parameters: labParams,
};

// --- Helpers ---

const sprite = 'assets/img/sprite.svg';

/** @param {string} name USWDS icon id, e.g. "credit_card" */
const icon = (name) =>
  `<svg aria-hidden="true" role="img" focusable="false" class="usa-icon"><use href="${sprite}#${name}"></use></svg>`;

/**
 * @param {object} options
 * @param {string} options.prefixId    Unique id root for label/input pairing
 * @param {string} options.label       Field label text
 * @param {string} options.prefixText  Text prefix content (mutually exclusive with prefixIcon)
 * @param {string} options.prefixIcon  USWDS icon id for an icon prefix
 * @param {string} options.suffixText  Text suffix content (mutually exclusive with suffixIcon)
 * @param {string} options.suffixIcon  USWDS icon id for an icon suffix
 * @param {boolean} options.error      Apply `usa-input-group--error`
 * @param {string} options.groupClass  Extra `.usa-input-group` modifiers (e.g. width)
 * @param {string} options.disabledState '', 'disabled' or 'aria-disabled'
 */
const inputGroup = ({
  prefixId = 'ips',
  label: fieldLabel = 'Credit card number',
  prefixText = '',
  prefixIcon = '',
  suffixText = '',
  suffixIcon = '',
  error = false,
  groupClass = '',
  disabledState = '',
} = {}) => {
  const groupClasses = ['usa-input-group', error ? 'usa-input-group--error' : '', groupClass].filter(Boolean).join(' ');
  const prefix = prefixIcon
    ? `<div class="usa-input-prefix" aria-hidden="true">${icon(prefixIcon)}</div>`
    : prefixText
      ? `<div class="usa-input-prefix" aria-hidden="true">${prefixText}</div>`
      : '';
  const suffix = suffixIcon
    ? `<div class="usa-input-suffix" aria-hidden="true">${icon(suffixIcon)}</div>`
    : suffixText
      ? `<div class="usa-input-suffix" aria-hidden="true">${suffixText}</div>`
      : '';
  const inputId = `${prefixId}-input`;
  return `
    <div class="usa-form-group">
      <label class="usa-label" for="${inputId}">${fieldLabel}</label>
      <div class="${groupClasses}">
        ${prefix}
        <input type="text" id="${inputId}" class="usa-input"${disabledAttr(disabledState)} />
        ${suffix}
      </div>
    </div>`;
};

const contentArgTypes = {
  label: { control: 'text', name: 'Field label' },
  prefixText: { control: 'text', name: 'Prefix text' },
  suffixText: { control: 'text', name: 'Suffix text' },
};

// --- Variants ---

export const TextPrefix = {
  name: 'Text prefix',
  tags: ['!dev', '!test'],
  args: {
    label: 'Total mission cost',
    prefixText: '$',
  },
  argTypes: contentArgTypes,
  render: (args = {}) => inputGroup({ prefixId: 'text-prefix', label: args.label, prefixText: args.prefixText ?? '$' }),
};

export const TextSuffix = {
  name: 'Text suffix',
  tags: ['!dev', '!test'],
  args: {
    label: 'Payload mass, in kilograms',
    suffixText: 'kg',
  },
  argTypes: contentArgTypes,
  render: (args = {}) =>
    inputGroup({ prefixId: 'text-suffix', label: args.label, suffixText: args.suffixText ?? 'kg' }),
};

export const TextPrefixAndSuffix = {
  name: 'Text prefix and suffix',
  tags: ['!dev', '!test'],
  render: () =>
    inputGroup({
      prefixId: 'text-both',
      label: 'Orbital altitude',
      prefixText: '~',
      suffixText: 'km',
    }),
};

export const IconPrefix = {
  name: 'Icon prefix',
  tags: ['!dev', '!test'],
  render: () =>
    inputGroup({
      prefixId: 'icon-prefix',
      label: 'Credit card number',
      prefixIcon: 'credit_card',
    }),
};

export const IconSuffix = {
  name: 'Icon suffix',
  tags: ['!dev', '!test'],
  render: () =>
    inputGroup({
      prefixId: 'icon-suffix',
      label: 'Launch date',
      suffixIcon: 'calendar_today',
    }),
};

export const ErrorState = {
  name: 'Error state',
  tags: ['!dev', '!test'],
  render: () =>
    inputGroup({
      prefixId: 'error-state',
      label: 'Credit card number',
      prefixIcon: 'credit_card',
      error: true,
    }),
};

/**
 * Every variant, stacked. Shared by `AllVariants` and the palette
 * tests — each caller supplies its own `prefix` so the six stacked
 * palette copies never collide on `id`/`for`.
 *
 * @param {string} prefix Unique id root for this stack's instances
 */
const allVariantsStack = (prefix) =>
  stack([
    block(
      'Text prefix',
      inputGroup({ prefixId: `${prefix}-text-prefix`, label: 'Total mission cost', prefixText: '$' }),
    ),
    block(
      'Text suffix',
      inputGroup({ prefixId: `${prefix}-text-suffix`, label: 'Payload mass, in kilograms', suffixText: 'kg' }),
    ),
    block(
      'Text prefix and suffix',
      inputGroup({ prefixId: `${prefix}-text-both`, label: 'Orbital altitude', prefixText: '~', suffixText: 'km' }),
    ),
    block(
      'Icon prefix',
      inputGroup({ prefixId: `${prefix}-icon-prefix`, label: 'Credit card number', prefixIcon: 'credit_card' }),
    ),
    block(
      'Icon suffix',
      inputGroup({ prefixId: `${prefix}-icon-suffix`, label: 'Launch date', suffixIcon: 'calendar_today' }),
    ),
    block(
      'Error state',
      inputGroup({
        prefixId: `${prefix}-error`,
        label: 'Credit card number',
        prefixIcon: 'credit_card',
        error: true,
      }),
    ),
    block(
      'Disabled',
      inputGroup({
        prefixId: `${prefix}-disabled`,
        label: 'Credit card number',
        prefixIcon: 'credit_card',
        disabledState: 'disabled',
      }),
    ),
    block(
      'aria-disabled',
      inputGroup({
        prefixId: `${prefix}-aria-disabled`,
        label: 'Payload mass, in kilograms',
        suffixText: 'kg',
        disabledState: 'aria-disabled',
      }),
    ),
  ]);

export const AllVariants = {
  name: 'All Variants',
  tags: ['!dev', '!test'],
  render: () => allVariantsStack('input-prefix-and-suffix'),
};

// --- Palette accessibility tests ---

export const PaletteA11y = {
  name: 'Palette a11y',
  tags: ['!dev', '!test'],
  parameters: labPaletteParams,
  render: labPaletteRender((palette) => allVariantsStack(palette)),
};

export const PaletteA11yHover = {
  name: 'Palette a11y [hover]',
  tags: ['!dev', '!test'],
  parameters: labPaletteHoverParams,
  render: labPaletteRender((palette) => allVariantsStack(palette)),
};
