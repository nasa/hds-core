// ============================================================
// Date Range Picker — unstyled USWDS baseline (lab)
// @nasa-hds/core
//
// HDS styling: none. Both visible inputs keep `.usa-input`, so they pick
// up `components/_form.scss`; the buttons and calendars are stock USWDS.
//
// USWDS docs:   https://designsystem.digital.gov/components/date-range-picker/
// USWDS styles: packages/usa-date-picker/src/styles/_usa-date-picker.scss
//               (the range picker ships no styles of its own)
// USWDS JS:     packages/usa-date-range-picker/src/index.js and
//               usa-date-picker (both required)
//
// `datePicker` builds each input; `dateRangePicker` then links the pair,
// so a start date becomes the end picker's minimum and the reverse.
//
// Findings: docs/UNSTYLED-USWDS-INVENTORY.md → "Date Range Picker".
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
  title: 'Components/Date Range Picker',
  parameters: {
    ...labParams,
    // Opts into the USWDS DOM enhancement decorator in preview.js.
    // Order matters: dateRangePicker's init() looks for the two child
    // .usa-date-picker elements, so datePicker's own init() must have
    // already run (uswds-components.js runs them in the order given
    // when a story asks for both).
    uswds: ['datePicker', 'dateRangePicker'],
  },
};

// --- Helpers ---

/**
 * One `.usa-date-picker`-wrapped input, as authored (pre-enhancement).
 *
 * @param {object} options
 * @param {string} options.id           Input id / label `for`
 * @param {string} options.text         Label text
 * @param {string} options.defaultValue `data-default-value` on the
 *   `.usa-date-picker` wrapper (`YYYY-MM-DD`) — pre-fills the picker.
 * @param {string} options.disabledState '', 'disabled' or 'aria-disabled'
 */
const datePickerField = ({ id = 'date', text = 'Date', defaultValue = '', disabledState = '' } = {}) => `
  <div class="usa-form-group">
    <label class="usa-label" id="${id}-label" for="${id}">${text}</label>
    <div class="usa-hint" id="${id}-hint">mm/dd/yyyy</div>
    <div class="usa-date-picker"${defaultValue ? ` data-default-value="${defaultValue}"` : ''}>
      <input
        class="usa-input"
        id="${id}"
        name="${id}"
        aria-labelledby="${id}-label"
        aria-describedby="${id}-hint"
        ${disabledAttr(disabledState)}
      />
    </div>
  </div>`;

/**
 * A start/end pair wrapped in `.usa-date-range-picker`.
 *
 * @param {object} options
 * @param {string} options.prefix        Unique id root for this copy
 * @param {string} options.startLabel    Start field label
 * @param {string} options.endLabel      End field label
 * @param {string} options.minDate       `data-min-date` on the wrapper (`YYYY-MM-DD`)
 * @param {string} options.maxDate       `data-max-date` on the wrapper (`YYYY-MM-DD`)
 * @param {string} options.startDefault  `data-default-value` for the start picker
 * @param {string} options.endDefault    `data-default-value` for the end picker
 * @param {string} options.disabledState '', 'disabled' or 'aria-disabled'
 */
const dateRangePicker = ({
  prefix = 'range',
  startLabel = 'Observation window start',
  endLabel = 'Observation window end',
  minDate = '',
  maxDate = '',
  startDefault = '',
  endDefault = '',
  disabledState = '',
} = {}) => `
  <div
    class="usa-date-range-picker"
    ${minDate ? ` data-min-date="${minDate}"` : ''}
    ${maxDate ? ` data-max-date="${maxDate}"` : ''}
  >
    ${datePickerField({ id: `${prefix}-start`, text: startLabel, defaultValue: startDefault, disabledState })}
    ${datePickerField({ id: `${prefix}-end`, text: endLabel, defaultValue: endDefault, disabledState })}
  </div>`;

const rangeArgTypes = {
  startLabel: { control: 'text', name: 'Start label' },
  endLabel: { control: 'text', name: 'End label' },
};

// --- Variants ---

export const Default = {
  name: 'Default range',
  tags: ['!dev', '!test'],
  args: {
    startLabel: 'Observation window start',
    endLabel: 'Observation window end',
  },
  argTypes: rangeArgTypes,
  render: (args = {}) => dateRangePicker({ ...args, prefix: 'default' }),
};

export const MinMaxBounds = {
  name: 'Min/max bounds',
  tags: ['!dev', '!test'],
  render: () =>
    dateRangePicker({
      prefix: 'bounds',
      startLabel: 'TESS sector 1 start date',
      endLabel: 'TESS sector 1 end date',
      minDate: '2018-07-25',
      maxDate: '2018-08-22',
    }),
};

export const PreFilled = {
  name: 'Pre-filled range',
  tags: ['!dev', '!test'],
  render: () =>
    dateRangePicker({
      prefix: 'prefilled',
      startLabel: 'OSIRIS-REx sample return window start',
      endLabel: 'OSIRIS-REx sample return window end',
      minDate: '2023-01-01',
      maxDate: '2023-12-31',
      startDefault: '2023-09-24',
      endDefault: '2023-09-24',
    }),
};

export const Disabled = {
  name: 'Disabled',
  tags: ['!dev', '!test'],
  render: () =>
    stack([
      block(
        'Disabled',
        dateRangePicker({
          prefix: 'disabled',
          startLabel: 'Artemis II crewed flight window start',
          endLabel: 'Artemis II crewed flight window end',
          startDefault: '2026-02-05',
          endDefault: '2026-02-05',
          disabledState: 'disabled',
        }),
      ),
      block(
        'aria-disabled',
        dateRangePicker({
          prefix: 'aria-disabled',
          startLabel: 'Artemis II crewed flight window start',
          endLabel: 'Artemis II crewed flight window end',
          startDefault: '2026-02-05',
          endDefault: '2026-02-05',
          disabledState: 'aria-disabled',
        }),
      ),
    ]),
};

export const AllVariants = {
  name: 'All Variants',
  tags: ['!dev', '!test'],
  render: (args = {}) =>
    stack([
      block('Default range', dateRangePicker({ ...args, prefix: 'date-range-picker-default' })),
      block(
        'Min/max bounds',
        dateRangePicker({
          prefix: 'date-range-picker-bounds',
          startLabel: 'TESS sector 1 start date',
          endLabel: 'TESS sector 1 end date',
          minDate: '2018-07-25',
          maxDate: '2018-08-22',
        }),
      ),
      block(
        'Pre-filled range',
        dateRangePicker({
          prefix: 'date-range-picker-prefilled',
          startLabel: 'OSIRIS-REx sample return window start',
          endLabel: 'OSIRIS-REx sample return window end',
          minDate: '2023-01-01',
          maxDate: '2023-12-31',
          startDefault: '2023-09-24',
          endDefault: '2023-09-24',
        }),
      ),
      block(
        'Disabled',
        dateRangePicker({
          prefix: 'date-range-picker-disabled',
          startLabel: 'Artemis II crewed flight window start',
          endLabel: 'Artemis II crewed flight window end',
          startDefault: '2026-02-05',
          endDefault: '2026-02-05',
          disabledState: 'disabled',
        }),
      ),
      block(
        'aria-disabled',
        dateRangePicker({
          prefix: 'date-range-picker-aria-disabled',
          startLabel: 'Artemis II crewed flight window start',
          endLabel: 'Artemis II crewed flight window end',
          startDefault: '2026-02-05',
          endDefault: '2026-02-05',
          disabledState: 'aria-disabled',
        }),
      ),
    ]),
};

// --- Palette accessibility tests ---
//
// The calendar popup is `hidden` until the toggle button is clicked
// (`usa-date-picker/src/index.js` `enhanceDatePicker` appends it with
// the `hidden` attribute), and USWDS JS only opens it in response to a
// real click/keyboard event dispatched through `behavior.on()`. These
// palette stories render static markup with no play function per the
// lab conventions, so they cover the closed-picker chrome — the
// themed `.usa-input` fields and the unthemed toggle button — across
// all six palettes, but NOT the open calendar's hardcoded
// `primary-vivid` / `blue-10v` fills. ⚠️ Coverage limit: the open
// calendar state is not exercised by any story in this file.

export const PaletteA11y = {
  name: 'Palette a11y',
  tags: ['!dev', '!test'],
  parameters: labPaletteParams,
  render: labPaletteRender((palette) =>
    stack([
      block('Default range', dateRangePicker({ prefix: `${palette}-default` })),
      block(
        'Min/max bounds',
        dateRangePicker({
          prefix: `${palette}-bounds`,
          startLabel: 'TESS sector 1 start date',
          endLabel: 'TESS sector 1 end date',
          minDate: '2018-07-25',
          maxDate: '2018-08-22',
        }),
      ),
      block(
        'Pre-filled range',
        dateRangePicker({
          prefix: `${palette}-prefilled`,
          startLabel: 'OSIRIS-REx sample return window start',
          endLabel: 'OSIRIS-REx sample return window end',
          minDate: '2023-01-01',
          maxDate: '2023-12-31',
          startDefault: '2023-09-24',
          endDefault: '2023-09-24',
        }),
      ),
      block(
        'Disabled',
        dateRangePicker({
          prefix: `${palette}-disabled`,
          startLabel: 'Artemis II crewed flight window start',
          endLabel: 'Artemis II crewed flight window end',
          startDefault: '2026-02-05',
          endDefault: '2026-02-05',
          disabledState: 'disabled',
        }),
      ),
      block(
        'aria-disabled',
        dateRangePicker({
          prefix: `${palette}-aria-disabled`,
          startLabel: 'Artemis II crewed flight window start',
          endLabel: 'Artemis II crewed flight window end',
          startDefault: '2026-02-05',
          endDefault: '2026-02-05',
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
  render: labPaletteRender((palette) =>
    stack([
      block('Default range', dateRangePicker({ prefix: `${palette}-hover-default` })),
      block(
        'Min/max bounds',
        dateRangePicker({
          prefix: `${palette}-hover-bounds`,
          startLabel: 'TESS sector 1 start date',
          endLabel: 'TESS sector 1 end date',
          minDate: '2018-07-25',
          maxDate: '2018-08-22',
        }),
      ),
      block(
        'Pre-filled range',
        dateRangePicker({
          prefix: `${palette}-hover-prefilled`,
          startLabel: 'OSIRIS-REx sample return window start',
          endLabel: 'OSIRIS-REx sample return window end',
          minDate: '2023-01-01',
          maxDate: '2023-12-31',
          startDefault: '2023-09-24',
          endDefault: '2023-09-24',
        }),
      ),
      block(
        'Disabled',
        dateRangePicker({
          prefix: `${palette}-hover-disabled`,
          startLabel: 'Artemis II crewed flight window start',
          endLabel: 'Artemis II crewed flight window end',
          startDefault: '2026-02-05',
          endDefault: '2026-02-05',
          disabledState: 'disabled',
        }),
      ),
      block(
        'aria-disabled',
        dateRangePicker({
          prefix: `${palette}-hover-aria-disabled`,
          startLabel: 'Artemis II crewed flight window start',
          endLabel: 'Artemis II crewed flight window end',
          startDefault: '2026-02-05',
          endDefault: '2026-02-05',
          disabledState: 'aria-disabled',
        }),
      ),
    ]),
  ),
};
