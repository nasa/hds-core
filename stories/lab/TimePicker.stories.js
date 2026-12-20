// ============================================================
// Time Picker — unstyled USWDS baseline (lab)
// @nasa-hds/core
//
// HDS styling: none. The field is an enhanced combo box, and
// `components/_form.scss` does not target `.usa-combo-box__input`, so no
// HDS form styling reaches it.
//
// USWDS docs:   https://designsystem.digital.gov/components/time-picker/
// USWDS styles: packages/usa-time-picker/src/styles/_usa-time-picker.scss
//               (one width rule; the rest is usa-combo-box)
// USWDS JS:     packages/usa-time-picker/src/index.js (required)
//
// `init()` builds a `<select>` of times from `data-min-time`,
// `data-max-time` and `data-step`, then calls `enhanceComboBox()` itself,
// so `comboBox` does not need to be listed in `parameters.uswds`.
//
// Findings: docs/UNSTYLED-USWDS-INVENTORY.md → "Time Picker".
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
  title: 'Components/Time Picker',
  parameters: {
    ...labParams,
    // Opts into the USWDS DOM enhancement decorator in preview.js.
    uswds: ['timePicker'],
  },
};

// --- Helpers ---

/**
 * A time picker, in its pre-enhancement form.
 *
 * `init()` reads `data-min-time` / `data-max-time` / `data-step` off the
 * `.usa-time-picker` wrapper, replaces the inner `<input>` with a
 * generated `<select>`, and hands off to `enhanceComboBox()`. `minTime` / `maxTime` are `hh:mm` 24-hour strings;
 * `value`, if given, must match a generated option's text exactly
 * (`h:mm` + lowercase `am`/`pm`, no space) to be pre-selected.
 *
 * @param {object} options
 * @param {string} options.prefix    Unique id/for prefix for this copy
 * @param {string} options.labelText Field label
 * @param {string} options.hint      Hint text under the label
 * @param {string} options.value     Authored `value`, pre-enhancement
 * @param {string} options.minTime   `data-min-time` (`hh:mm`, 24-hour)
 * @param {string} options.maxTime   `data-max-time` (`hh:mm`, 24-hour)
 * @param {string} options.step      `data-step`, in minutes
 * @param {string} options.disabledState '', 'disabled' or 'aria-disabled'
 */
const timePicker = ({
  prefix = 'time',
  labelText = 'Launch window open (UTC)',
  hint = 'Select a time, or type to filter the list.',
  value = '',
  minTime = '',
  maxTime = '',
  step = '',
  disabledState = '',
} = {}) => `
  <div class="usa-form-group">
    <label class="usa-label" id="${prefix}-label" for="${prefix}-input">${labelText}</label>
    <div class="usa-hint" id="${prefix}-hint">${hint}</div>
    <div
      class="usa-time-picker"
      ${minTime ? `data-min-time="${minTime}"` : ''}
      ${maxTime ? `data-max-time="${maxTime}"` : ''}
      ${step ? `data-step="${step}"` : ''}
    >
      <input
        class="usa-input"
        id="${prefix}-input"
        name="${prefix}-input"
        type="text"
        aria-describedby="${prefix}-label ${prefix}-hint"
        ${value ? `value="${value}"` : ''}
        ${disabledAttr(disabledState)}
      />
    </div>
  </div>`;

const contentArgTypes = {
  labelText: { control: 'text', name: 'Label' },
  hint: { control: 'text', name: 'Hint text' },
  value: { control: 'text', name: 'Pre-filled value' },
};

/** One copy of every variant, uniquely prefixed — reused by AllVariants and the palette tests. */
const variants = (prefix) =>
  stack([
    block(
      'Default',
      timePicker({
        prefix: `${prefix}-default`,
        labelText: 'Launch window open (UTC)',
        hint: 'Select a time, or type to filter the list.',
      }),
    ),
    block(
      'Min/max range with step',
      timePicker({
        prefix: `${prefix}-range`,
        labelText: 'Static fire test window — Kennedy Space Center (UTC)',
        hint: 'Select a time between 08:00 and 18:00, in 15-minute increments.',
        minTime: '08:00',
        maxTime: '18:00',
        step: '15',
      }),
    ),
    block(
      'Pre-filled value',
      timePicker({
        prefix: `${prefix}-prefilled`,
        labelText: 'Preferred launch time (UTC)',
        hint: 'Select a time, or type to filter the list.',
        value: '2:00pm',
      }),
    ),
    block(
      'Disabled',
      timePicker({
        prefix: `${prefix}-disabled`,
        labelText: 'Launch time (UTC) — window closed',
        hint: 'This launch window has closed and cannot be edited.',
        value: '11:00pm',
        disabledState: 'disabled',
      }),
    ),
    block(
      'aria-disabled',
      timePicker({
        prefix: `${prefix}-aria-disabled`,
        labelText: 'Launch time (UTC) — window closed',
        hint: 'This launch window has closed and cannot be edited.',
        value: '11:00pm',
        disabledState: 'aria-disabled',
      }),
    ),
  ]);

// --- Variants ---

export const Default = {
  name: 'Default',
  tags: ['!dev', '!test'],
  args: {
    labelText: 'Launch window open (UTC)',
    hint: 'Select a time, or type to filter the list.',
    value: '',
  },
  argTypes: contentArgTypes,
  render: (args = {}) => timePicker({ ...args, prefix: 'default' }),
};

export const RangeWithStep = {
  name: 'Min/max range with step',
  tags: ['!dev', '!test'],
  render: (args = {}) =>
    timePicker({
      ...args,
      prefix: 'range',
      labelText: 'Static fire test window — Kennedy Space Center (UTC)',
      hint: 'Select a time between 08:00 and 18:00, in 15-minute increments.',
      minTime: '08:00',
      maxTime: '18:00',
      step: '15',
    }),
};

export const PreFilled = {
  name: 'Pre-filled value',
  tags: ['!dev', '!test'],
  render: (args = {}) =>
    timePicker({
      ...args,
      prefix: 'prefilled',
      labelText: 'Preferred launch time (UTC)',
      hint: 'Select a time, or type to filter the list.',
      value: '2:00pm',
    }),
};

export const Disabled = {
  name: 'Disabled',
  tags: ['!dev', '!test'],
  render: (args = {}) =>
    stack([
      block(
        'Disabled',
        timePicker({
          ...args,
          prefix: 'disabled',
          labelText: 'Launch time (UTC) — window closed',
          hint: 'This launch window has closed and cannot be edited.',
          value: '11:00pm',
          disabledState: 'disabled',
        }),
      ),
      block(
        'aria-disabled',
        timePicker({
          ...args,
          prefix: 'aria-disabled',
          labelText: 'Launch time (UTC) — window closed',
          hint: 'This launch window has closed and cannot be edited.',
          value: '11:00pm',
          disabledState: 'aria-disabled',
        }),
      ),
    ]),
};

export const AllVariants = {
  name: 'All Variants',
  tags: ['!dev', '!test'],
  render: () => variants('time-picker'),
};

// --- Palette accessibility tests ---

export const PaletteA11y = {
  name: 'Palette a11y',
  tags: ['!dev', '!test'],
  parameters: labPaletteParams,
  render: labPaletteRender((palette) => variants(palette)),
};

export const PaletteA11yHover = {
  name: 'Palette a11y [hover]',
  tags: ['!dev', '!test'],
  parameters: labPaletteHoverParams,
  render: labPaletteRender((palette) => variants(palette)),
};
