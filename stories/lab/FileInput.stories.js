// ============================================================
// File Input — unstyled USWDS baseline (lab)
// @nasa-hds/core
//
// HDS styling: none.
//
// USWDS docs:   https://designsystem.digital.gov/components/file-input/
// USWDS styles: packages/usa-file-input/src/styles/_usa-file-input.scss
// USWDS JS:     packages/usa-file-input/src/index.js (required)
//
// `init()` replaces the authored markup rather than decorating it: it
// wraps the input and adds the drop target, instructions and a live
// status region. Every class the SCSS styles exists only after that pass.
//
// These stories are excluded from axe and Chromatic, so the enhanced
// file input is still not checked in CI.
//
// Findings: docs/UNSTYLED-USWDS-INVENTORY.md → "File Input".
// Hidden from the sidebar and from Vitest; see stories/lab/README.md.
// ============================================================

import {
  disabledAttr,
  block,
  labParams,
  labPaletteHoverParams,
  labPaletteParams,
  labPaletteRender,
  stack,
} from './labHelpers';

export default {
  title: 'Components/File Input',
  parameters: {
    ...labParams,
    // Opts into the USWDS DOM enhancement decorator in preview.js.
    uswds: ['fileInput'],
  },
};

// --- Helpers ---

/**
 * A file input form group, in its pre-enhancement form.
 *
 * `init()` selects `.usa-file-input` and rebuilds everything from this
 * input outwards, so what is authored here is what a developer writes,
 * not what ends up in the DOM. `aria-describedby` wiring is the author's
 * responsibility; `aria-label` is written by `updateVisibleInstructions()`.
 *
 * Note: USWDS's own error example points `aria-describedby` at the hint
 * only, not at `.usa-error-message`. Reproduced verbatim so this stays a
 * baseline of the published markup rather than an improvement on it.
 *
 * @param {object} options
 * @param {string} options.prefix    Unique id prefix (see stories/lab/README.md)
 * @param {string} options.text      Label text
 * @param {string} options.hint      `.usa-hint` copy, omitted when empty
 * @param {string} options.accept    `accept` attribute value, omitted when empty
 * @param {string} options.errorText `.usa-error-message` copy, omitted when empty
 * @param {string} options.errorMessage `data-errormessage` override for the
 *   rejected-file-type string `preventInvalidFiles()` inserts
 * @param {boolean} options.multiple Accept more than one file
 * @param {string} options.disabledState '', 'disabled' or 'aria-disabled'
 */
const fileInput = ({
  prefix = 'fi',
  text = 'Upload mission telemetry',
  hint = '',
  accept = '',
  errorText = '',
  errorMessage = '',
  multiple = false,
  disabledState = '',
} = {}) => {
  const inputId = `${prefix}-input`;
  const hintId = `${prefix}-hint`;
  const errorId = `${prefix}-error`;

  return `
  <div class="usa-form-group${errorText ? ' usa-form-group--error' : ''}">
    <label class="usa-label${errorText ? ' usa-label--error' : ''}" for="${inputId}">${text}</label>
    ${hint ? `<span class="usa-hint" id="${hintId}">${hint}</span>` : ''}
    ${errorText ? `<span class="usa-error-message" id="${errorId}">${errorText}</span>` : ''}
    <input
      id="${inputId}"
      class="usa-file-input"
      type="file"
      name="${inputId}"
      ${hint ? `aria-describedby="${hintId}"` : ''}
      ${accept ? `accept="${accept}"` : ''}
      ${errorMessage ? `data-errormessage="${errorMessage}"` : ''}
      ${multiple ? 'multiple="multiple"' : ''}
      ${disabledAttr(disabledState)}
    />
  </div>`;
};

/** Constrains the 480px (`$theme-input-max-width`) component sensibly. */
const wrap = (content) => `<div style="max-width: 34rem;">${content}</div>`;

/**
 * Every variant in one stack, with a caller-supplied id prefix so the six
 * palette copies do not collide.
 *
 * @param {string} prefix Unique per rendered copy
 */
function allVariants(prefix) {
  return stack([
    block('Default (single file)', fileInput({ prefix: `${prefix}-default` })),
    block(
      'With hint text',
      fileInput({
        prefix: `${prefix}-hint`,
        text: 'Upload an instrument calibration report',
        hint: 'Reports from Webb, Hubble, and Chandra are accepted.',
      }),
    ),
    block(
      'Accepts specific file types',
      fileInput({
        prefix: `${prefix}-accept`,
        text: 'Upload a Planetary Data System label',
        hint: 'Select PDF or TXT files.',
        accept: '.pdf,.txt',
        errorMessage: 'Error: Select a PDF or TXT file.',
      }),
    ),
    block(
      'Accepts multiple files',
      fileInput({
        prefix: `${prefix}-multiple`,
        text: 'Upload Landsat scene imagery',
        hint: 'Select one or more files.',
        multiple: true,
      }),
    ),
    block(
      'Error state',
      fileInput({
        prefix: `${prefix}-error`,
        text: 'Upload mission telemetry',
        hint: 'Select any valid file.',
        errorText: 'Select a telemetry file before continuing.',
      }),
    ),
    block(
      'Disabled',
      fileInput({
        prefix: `${prefix}-disabled`,
        text: 'Upload mission telemetry',
        hint: 'Uploads open once the launch window is confirmed.',
        disabledState: 'disabled',
      }),
    ),
    block(
      'aria-disabled',
      fileInput({
        prefix: `${prefix}-aria-disabled`,
        text: 'Upload mission telemetry',
        hint: 'Uploads open once the launch window is confirmed.',
        disabledState: 'aria-disabled',
      }),
    ),
  ]);
}

const baseArgTypes = {
  text: { control: 'text', name: 'Label' },
  hint: { control: 'text', name: 'Hint text' },
};

// --- Variants ---

export const Default = {
  name: 'Default (single file)',
  tags: ['!dev', '!test'],
  args: {
    text: 'Upload mission telemetry',
    hint: '',
  },
  argTypes: baseArgTypes,
  render: (args = {}) => wrap(fileInput({ ...args, prefix: 'default' })),
};

export const WithHint = {
  name: 'With hint text',
  tags: ['!dev', '!test'],
  args: {
    text: 'Upload an instrument calibration report',
    hint: 'Reports from Webb, Hubble, and Chandra are accepted.',
  },
  argTypes: baseArgTypes,
  render: (args = {}) => wrap(fileInput({ ...args, prefix: 'hint' })),
};

export const SpecificFileTypes = {
  name: 'Accepts specific file types',
  tags: ['!dev', '!test'],
  render: () =>
    wrap(
      fileInput({
        prefix: 'accept',
        text: 'Upload a Planetary Data System label',
        hint: 'Select PDF or TXT files.',
        accept: '.pdf,.txt',
        errorMessage: 'Error: Select a PDF or TXT file.',
      }),
    ),
};

export const MultipleFiles = {
  name: 'Accepts multiple files',
  tags: ['!dev', '!test'],
  render: () =>
    wrap(
      fileInput({
        prefix: 'multiple',
        text: 'Upload Landsat scene imagery',
        hint: 'Select one or more files.',
        multiple: true,
      }),
    ),
};

export const ErrorState = {
  name: 'Error state',
  tags: ['!dev', '!test'],
  render: () =>
    wrap(
      fileInput({
        prefix: 'error',
        text: 'Upload mission telemetry',
        hint: 'Select any valid file.',
        errorText: 'Select a telemetry file before continuing.',
      }),
    ),
};

export const Disabled = {
  name: 'Disabled',
  tags: ['!dev', '!test'],
  render: () =>
    wrap(
      stack([
        block(
          'Disabled',
          fileInput({
            prefix: 'disabled',
            text: 'Upload mission telemetry',
            hint: 'Uploads open once the launch window is confirmed.',
            disabledState: 'disabled',
          }),
        ),
        block(
          'aria-disabled',
          fileInput({
            prefix: 'aria-disabled',
            text: 'Upload mission telemetry',
            hint: 'Uploads open once the launch window is confirmed.',
            disabledState: 'aria-disabled',
          }),
        ),
      ]),
    ),
};

export const AllVariants = {
  name: 'All Variants',
  tags: ['!dev', '!test'],
  render: () => allVariants('file-input'),
};

// --- Palette accessibility tests ---

export const PaletteA11y = {
  name: 'Palette a11y',
  tags: ['!dev', '!test'],
  parameters: labPaletteParams,
  render: labPaletteRender((palette) => allVariants(palette)),
};

export const PaletteA11yHover = {
  name: 'Palette a11y [hover]',
  tags: ['!dev', '!test'],
  parameters: labPaletteHoverParams,
  render: labPaletteRender((palette) => allVariants(`hover-${palette}`)),
};
