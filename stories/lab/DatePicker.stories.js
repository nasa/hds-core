// ============================================================
// Date Picker — unstyled USWDS baseline (lab)
// @nasa-hds/core
//
// HDS styling: none. The visible input keeps `.usa-input`, so it picks
// up `components/_form.scss`; the button and calendar are stock USWDS.
//
// USWDS docs:   https://designsystem.digital.gov/components/date-picker/
// USWDS styles: packages/usa-date-picker/src/styles/_usa-date-picker.scss
// USWDS JS:     packages/usa-date-picker/src/index.js (required)
//
// `init()` clones the input into the visible external input, hides the
// original, and adds the calendar button and a hidden calendar. The
// calendar opens only on click, and lab stories have no play functions,
// so no story here shows it open.
//
// Findings: docs/UNSTYLED-USWDS-INVENTORY.md → "Date Picker".
// Hidden from the sidebar and from Vitest; see stories/lab/README.md.
// ============================================================

import {
  disabledAttr,
  block,
  labParams,
  labPaletteHoverParams,
  labPaletteParams,
  stack,
  labPaletteRender,
} from './labHelpers';

export default {
  title: 'Components/Date Picker',
  parameters: {
    ...labParams,
    // Opts into the USWDS DOM enhancement decorator in preview.js.
    uswds: ['datePicker'],
  },
};

// --- Helpers ---

/**
 * A date picker, in its pre-enhancement form.
 *
 * `enhanceDatePicker()` reads `data-min-date` / `data-max-date` /
 * `data-default-value` off the `.usa-date-picker` wrapper (not the
 * input) and clones the inner `<input>` into the visible external
 * input, so the markup here is what an author writes, not what ends
 * up in the DOM after `init()` runs.
 *
 * @param {object} options
 * @param {string} options.prefix       Unique id/for prefix
 * @param {string} options.label        Field label
 * @param {string} options.hint         Hint text under the label
 * @param {string} options.minDate      `data-min-date`, YYYY-MM-DD
 * @param {string} options.maxDate      `data-max-date`, YYYY-MM-DD
 * @param {string} options.defaultValue `data-default-value`, YYYY-MM-DD
 * @param {string} options.disabledState '', 'disabled' or 'aria-disabled'
 */
const datePicker = ({
  prefix = 'dp',
  label: fieldLabel = 'Appointment date',
  hint = 'mm/dd/yyyy',
  minDate = '',
  maxDate = '',
  defaultValue = '',
  disabledState = '',
} = {}) => {
  const wrapperAttrs = [
    minDate ? `data-min-date="${minDate}"` : '',
    maxDate ? `data-max-date="${maxDate}"` : '',
    defaultValue ? `data-default-value="${defaultValue}"` : '',
  ]
    .filter(Boolean)
    .join(' ');

  return `
    <div class="usa-form-group">
      <label class="usa-label" id="${prefix}-label" for="${prefix}-input">${fieldLabel}</label>
      <div class="usa-hint" id="${prefix}-hint">${hint}</div>
      <div class="usa-date-picker" ${wrapperAttrs}>
        <input
          class="usa-input"
          id="${prefix}-input"
          name="${prefix}-input"
          aria-labelledby="${prefix}-label"
          aria-describedby="${prefix}-hint"
          ${disabledAttr(disabledState)}
        />
      </div>
    </div>`;
};

const dateArgTypes = {
  label: { control: 'text', name: 'Label' },
  hint: { control: 'text', name: 'Hint' },
};

// --- Variants ---

export const Default = {
  name: 'Default',
  tags: ['!dev', '!test'],
  args: {
    label: 'Appointment date',
    hint: 'mm/dd/yyyy',
  },
  argTypes: dateArgTypes,
  render: (args = {}) => datePicker({ prefix: 'default', ...args }),
};

export const MinMaxRange = {
  name: 'Min/max range',
  tags: ['!dev', '!test'],
  args: {
    label: 'Launch window date',
    hint: 'mm/dd/yyyy — 2026 only',
  },
  argTypes: dateArgTypes,
  render: (args = {}) =>
    datePicker({
      prefix: 'minmax',
      minDate: '2026-01-01',
      maxDate: '2026-12-31',
      ...args,
    }),
};

export const PreFilled = {
  name: 'Pre-filled',
  tags: ['!dev', '!test'],
  render: () =>
    datePicker({
      prefix: 'prefilled',
      label: 'Landing date',
      hint: 'mm/dd/yyyy',
      defaultValue: '2026-06-15',
    }),
};

export const Disabled = {
  name: 'Disabled',
  tags: ['!dev', '!test'],
  render: () =>
    stack([
      block(
        'Disabled',
        datePicker({
          prefix: 'disabled',
          label: 'Appointment date',
          hint: 'mm/dd/yyyy',
          disabledState: 'disabled',
        }),
      ),
      block(
        'aria-disabled',
        datePicker({
          prefix: 'aria-disabled',
          label: 'Appointment date',
          hint: 'mm/dd/yyyy',
          disabledState: 'aria-disabled',
        }),
      ),
    ]),
};

export const AllVariants = {
  name: 'All Variants',
  tags: ['!dev', '!test'],
  render: () =>
    stack([
      block('Default', datePicker({ prefix: 'date-picker-default' })),
      block(
        'Min/max range',
        datePicker({
          prefix: 'date-picker-minmax',
          label: 'Launch window date',
          hint: 'mm/dd/yyyy — 2026 only',
          minDate: '2026-01-01',
          maxDate: '2026-12-31',
        }),
      ),
      block(
        'Pre-filled',
        datePicker({
          prefix: 'date-picker-prefilled',
          label: 'Landing date',
          defaultValue: '2026-06-15',
        }),
      ),
      block(
        'Disabled',
        datePicker({
          prefix: 'date-picker-disabled',
          disabledState: 'disabled',
        }),
      ),
      block(
        'aria-disabled',
        datePicker({
          prefix: 'date-picker-aria-disabled',
          disabledState: 'aria-disabled',
        }),
      ),
    ]),
};

// --- Palette accessibility tests ---

export const PaletteA11y = {
  name: 'Palette a11y',
  tags: ['!dev', '!test'],
  parameters: labPaletteParams,
  render: labPaletteRender((palette) =>
    stack([
      block('Default', datePicker({ prefix: `${palette}-default` })),
      block(
        'Min/max range',
        datePicker({
          prefix: `${palette}-minmax`,
          label: 'Launch window date',
          hint: 'mm/dd/yyyy — 2026 only',
          minDate: '2026-01-01',
          maxDate: '2026-12-31',
        }),
      ),
      block(
        'Pre-filled',
        datePicker({
          prefix: `${palette}-prefilled`,
          label: 'Landing date',
          defaultValue: '2026-06-15',
        }),
      ),
      block(
        'Disabled',
        datePicker({
          prefix: `${palette}-disabled`,
          disabledState: 'disabled',
        }),
      ),
      block(
        'aria-disabled',
        datePicker({
          prefix: `${palette}-aria-disabled`,
          disabledState: 'aria-disabled',
        }),
      ),
    ]),
  ),
};

export const PaletteA11yHover = {
  name: 'Palette a11y [hover]',
  tags: ['!dev', '!test'],
  parameters: labPaletteHoverParams,
  render: PaletteA11y.render,
};
