// ============================================================
// Input Mask — unstyled USWDS baseline (lab)
// @nasa-hds/core
//
// HDS styling: none on the mask. The input it decorates keeps
// `.usa-input`, which `components/_form.scss` themes, and that collision
// is this component's main defect.
//
// USWDS docs:   https://designsystem.digital.gov/components/input-mask/
// USWDS styles: packages/usa-input-mask/src/styles/_usa-input-mask.scss
// USWDS JS:     packages/usa-input-mask/src/index.js (required)
//
// `init()` moves each input's `placeholder` into a positioned overlay
// and reformats the value as you type. Without it this is a plain
// `.usa-input`.
//
// Findings: docs/UNSTYLED-USWDS-INVENTORY.md → "Input Mask".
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
  title: 'Components/Input Mask',
  parameters: {
    ...labParams,
    // Opts into the USWDS DOM enhancement decorator in preview.js.
    uswds: ['inputMask'],
  },
};

// --- Helpers ---

/**
 * A masked text input, in its pre-enhancement form.
 *
 * `init()` reads `placeholder` and (optionally) `data-charset` and
 * replaces this element with the shell/overlay pair described above,
 * so the markup here is what an author writes, not what ends up in
 * the DOM. `prefix` keeps `id`/`aria-describedby` unique when several
 * copies of this component render in one document (`AllVariants`,
 * the six stacked palette copies).
 *
 * @param {object} options
 * @param {string} options.prefix      Unique id namespace
 * @param {string} options.labelText   Field label
 * @param {string} options.hint        Hint text below the label
 * @param {string} options.type        `<input>` type attribute
 * @param {string} options.inputmode   `<input>` inputmode attribute
 * @param {string} options.placeholder The mask template, e.g. `___-___-____`
 * @param {string} options.pattern     Validation pattern
 * @param {string} options.dataCharset Wildcard charset for non-numeric masks
 * @param {string} options.disabledState '', 'disabled' or 'aria-disabled'
 */
const maskedInput = ({
  prefix = 'mask',
  labelText = 'US telephone number',
  hint = 'Format: area code-prefix-line number',
  type = 'tel',
  inputmode = 'numeric',
  placeholder = '___-___-____',
  pattern = '\\d{3}-\\d{3}-\\d{4}',
  dataCharset = '',
  disabledState = '',
} = {}) => {
  const inputId = `${prefix}-input`;
  const hintId = `${prefix}-hint`;
  return `
  <div class="usa-form" style="max-width: 20rem;">
    <label class="usa-label" for="${inputId}">${labelText}</label>
    <div class="usa-hint" id="${hintId}">${hint}</div>
    <input
      id="${inputId}"
      type="${type}"
      inputmode="${inputmode}"
      name="${inputId}"
      placeholder="${placeholder}"
      pattern="${pattern}"
      class="usa-input usa-masked"
      aria-describedby="${hintId}"
      ${dataCharset ? `data-charset="${dataCharset}"` : ''}${disabledAttr(disabledState)}
    />
  </div>`;
};

const maskedInputArgTypes = {
  labelText: { control: 'text', name: 'Label' },
  hint: { control: 'text', name: 'Hint text' },
  placeholder: { control: 'text', name: 'Mask template' },
  type: { control: 'select', options: ['text', 'tel'], name: 'Input type' },
};

/** All four documented mask patterns, stacked, for one prefix namespace. */
const allMaskPatterns = (prefix) =>
  stack([
    block(
      'Telephone number',
      maskedInput({
        prefix: `${prefix}-phone`,
        labelText: 'US telephone number',
        hint: 'Format: area code-prefix-line number',
        type: 'tel',
        inputmode: 'numeric',
        placeholder: '___-___-____',
        pattern: '\\d{3}-\\d{3}-\\d{4}',
      }),
    ),
    block(
      'ZIP code',
      maskedInput({
        prefix: `${prefix}-zip`,
        labelText: 'ZIP code',
        hint: 'For example, a NASA center ZIP such as 20546 or 20546-0001',
        type: 'text',
        inputmode: 'numeric',
        placeholder: '_____-____',
        pattern: '^[0-9]{5}(?:-[0-9]{4})?$',
      }),
    ),
    block(
      'Launch date',
      maskedInput({
        prefix: `${prefix}-date`,
        labelText: 'Launch date',
        hint: 'mm/dd/yyyy',
        type: 'text',
        inputmode: 'numeric',
        placeholder: 'MM/DD/YYYY',
        pattern: '\\d{2}/\\d{2}/\\d{4}',
      }),
    ),
    block(
      'Observation ID (custom charset)',
      maskedInput({
        prefix: `${prefix}-custom`,
        labelText: 'Observation ID',
        hint: 'For example, A1B 2C3',
        type: 'text',
        inputmode: 'text',
        placeholder: '___ ___',
        pattern: '\\w\\d\\w \\d\\w\\d',
        dataCharset: 'A#A #A#',
      }),
    ),
    block('Disabled', maskedInput({ prefix: `${prefix}-disabled`, disabledState: 'disabled' })),
    block('aria-disabled', maskedInput({ prefix: `${prefix}-aria-disabled`, disabledState: 'aria-disabled' })),
  ]);

// --- Variants ---

export const Phone = {
  name: 'Telephone number',
  tags: ['!dev', '!test'],
  args: {
    labelText: 'US telephone number',
    hint: 'Format: area code-prefix-line number',
    placeholder: '___-___-____',
    type: 'tel',
  },
  argTypes: maskedInputArgTypes,
  render: (args = {}) =>
    maskedInput({
      prefix: 'phone',
      pattern: '\\d{3}-\\d{3}-\\d{4}',
      inputmode: 'numeric',
      ...args,
    }),
};

export const ZipCode = {
  name: 'ZIP code',
  tags: ['!dev', '!test'],
  render: () =>
    maskedInput({
      prefix: 'zip',
      labelText: 'ZIP code',
      hint: 'For example, a NASA center ZIP such as 20546 or 20546-0001',
      type: 'text',
      inputmode: 'numeric',
      placeholder: '_____-____',
      pattern: '^[0-9]{5}(?:-[0-9]{4})?$',
    }),
};

export const LaunchDate = {
  name: 'Date (numeric wildcard)',
  tags: ['!dev', '!test'],
  render: () =>
    maskedInput({
      prefix: 'date',
      labelText: 'Launch date',
      hint: 'mm/dd/yyyy',
      type: 'text',
      inputmode: 'numeric',
      placeholder: 'MM/DD/YYYY',
      pattern: '\\d{2}/\\d{2}/\\d{4}',
    }),
};

export const CustomCharset = {
  name: 'Custom (alphanumeric charset)',
  tags: ['!dev', '!test'],
  render: () =>
    maskedInput({
      prefix: 'custom',
      labelText: 'Observation ID',
      hint: 'For example, A1B 2C3',
      type: 'text',
      inputmode: 'text',
      placeholder: '___ ___',
      pattern: '\\w\\d\\w \\d\\w\\d',
      dataCharset: 'A#A #A#',
    }),
};

export const AllVariants = {
  name: 'All Variants',
  tags: ['!dev', '!test'],
  render: () => allMaskPatterns('input-mask'),
};

// --- Palette accessibility tests ---

export const PaletteA11y = {
  name: 'Palette a11y',
  tags: ['!dev', '!test'],
  parameters: labPaletteParams,
  render: labPaletteRender((palette) => allMaskPatterns(palette)),
};

export const PaletteA11yHover = {
  name: 'Palette a11y [hover]',
  tags: ['!dev', '!test'],
  parameters: labPaletteHoverParams,
  render: labPaletteRender((palette) => allMaskPatterns(palette)),
};
