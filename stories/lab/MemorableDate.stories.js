// ============================================================
// Memorable Date — unstyled USWDS baseline (lab)
// @nasa-hds/core
//
// HDS styling: none on `.usa-memorable-date`. Its label, hints, select
// and inputs are all themed by `components/_form.scss`, so it already
// reads mostly as HDS; only the field widths and gaps are USWDS's.
//
// USWDS docs:   https://designsystem.digital.gov/components/memorable-date/
// USWDS styles: packages/usa-memorable-date/src/styles/_usa-memorable-date.scss
// USWDS JS:     none
//
// The markup uses USWDS's per-field `usa-hint usa-sr-only` hints, matching
// the pattern in `stories/guides/USWDSForm.stories.js`.
//
// Findings: docs/UNSTYLED-USWDS-INVENTORY.md → "Memorable Date".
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
  title: 'Components/Memorable Date',
  parameters: labParams,
};

// --- Helpers ---

const months = [
  ['1', 'January'],
  ['2', 'February'],
  ['3', 'March'],
  ['4', 'April'],
  ['5', 'May'],
  ['6', 'June'],
  ['7', 'July'],
  ['8', 'August'],
  ['9', 'September'],
  ['10', 'October'],
  ['11', 'November'],
  ['12', 'December'],
];

const monthOptions = (selected = '') =>
  months
    .map(([value, text]) => `<option value="${value}"${value === selected ? ' selected' : ''}>${text}</option>`)
    .join('\n          ');

/**
 * Month select plus day and year text inputs. `hints`
 * toggles the per-field `usa-hint usa-sr-only` markup,
 * off by default so the plain field-only
 * layout is visible on its own.
 *
 * Every id is namespaced by `prefix` so six stacked palette copies
 * (each a full `id`/`for`/`aria-describedby` triple, three times
 * over) never collide.
 *
 * @param {object} options
 * @param {string} options.prefix Unique id prefix
 * @param {string} options.legend Fieldset legend text
 * @param {boolean} options.hints Render the per-field hint spans
 * @param {string} options.month  Selected month value, '1'-'12'
 * @param {string} options.day    Day value
 * @param {string} options.year   Year value
 * @param {string} options.disabledState '', 'disabled' or 'aria-disabled', on all three fields
 */
const memorableDate = ({
  prefix = 'md',
  legend = 'Launch date',
  hints = false,
  month = '7',
  day = '16',
  year = '1969',
  disabledState = '',
} = {}) => {
  const dis = disabledAttr(disabledState);
  const groupHintId = `${prefix}-hint`;
  const monthId = `${prefix}-month`;
  const dayId = `${prefix}-day`;
  const yearId = `${prefix}-year`;
  const monthHintId = `${monthId}-hint`;
  const dayHintId = `${dayId}-hint`;
  const yearHintId = `${yearId}-hint`;

  return `
  <fieldset class="usa-fieldset">
    <legend class="usa-legend">${legend}</legend>
    ${
      hints
        ? `<span class="usa-hint" aria-hidden="true" id="${groupHintId}">
      Select a month. Enter 1 or 2 digits for the day and 4 digits for the year.
    </span>`
        : ''
    }
    <div class="usa-memorable-date">
      <div class="usa-form-group usa-form-group--month usa-form-group--select">
        <label class="usa-label" for="${monthId}">Month</label>
        ${hints ? `<span class="usa-hint usa-sr-only" id="${monthHintId}">Select a month from the dropdown.</span>` : ''}
        <select class="usa-select" id="${monthId}" name="${monthId}"${hints ? ` aria-describedby="${monthHintId}"` : ''}${dis}>
          <option value>- Select -</option>
          ${monthOptions(month)}
        </select>
      </div>
      <div class="usa-form-group usa-form-group--day">
        <label class="usa-label" for="${dayId}">Day</label>
        ${hints ? `<span class="usa-hint usa-sr-only" id="${dayHintId}">Enter 1 or 2 digits for the day.</span>` : ''}
        <input
          class="usa-input"
          ${hints ? `aria-describedby="${dayHintId}"` : ''}
          id="${dayId}"
          name="${dayId}"
          maxlength="2"
          pattern="[0-9]*"
          inputmode="numeric"
          value="${day}"${dis}
        />
      </div>
      <div class="usa-form-group usa-form-group--year">
        <label class="usa-label" for="${yearId}">Year</label>
        ${hints ? `<span class="usa-hint usa-sr-only" id="${yearHintId}">Enter 4 digits for the year.</span>` : ''}
        <input
          class="usa-input"
          ${hints ? `aria-describedby="${yearHintId}"` : ''}
          id="${yearId}"
          name="${yearId}"
          minlength="4"
          maxlength="4"
          pattern="[0-9]*"
          inputmode="numeric"
          value="${year}"${dis}
        />
      </div>
    </div>
  </fieldset>`;
};

/**
 * The error pattern from `stories/guides/USWDSForm.stories.js`
 * (lines ~875-929): only the field that failed validation carries
 * `usa-input--error` / `aria-invalid`, with `aria-describedby`
 * pointing at both the group hint and the error message. Day and
 * year stay plain, because only month is invalid in that example.
 *
 * @param {object} options
 * @param {string} options.prefix  Unique id prefix
 * @param {string} options.legend  Fieldset legend text
 * @param {string} options.message Error message text
 * @param {string} options.day     Day value
 * @param {string} options.year    Year value
 */
const memorableDateError = ({
  prefix = 'md-error',
  legend = 'Launch date',
  message = 'Launch date must include a valid month',
  day = '16',
  year = '1969',
} = {}) => {
  const hintId = `${prefix}-hint`;
  const messageId = `${prefix}-message`;
  const monthId = `${prefix}-month`;
  const dayId = `${prefix}-day`;
  const yearId = `${prefix}-year`;

  return `
  <fieldset class="usa-fieldset">
    <legend class="usa-legend">${legend}</legend>
    <span class="usa-hint" id="${hintId}">For example: July 16 1969</span>
    <span class="usa-error-message" id="${messageId}">${message}</span>
    <div class="usa-memorable-date">
      <div class="usa-form-group usa-form-group--month usa-form-group--select usa-form-group--error">
        <label class="usa-label usa-label--error" for="${monthId}">Month</label>
        <select
          class="usa-select usa-input--error"
          id="${monthId}"
          name="${monthId}"
          aria-invalid="true"
          aria-describedby="${hintId} ${messageId}"
        >
          <option value>- Select -</option>
          ${monthOptions()}
        </select>
      </div>
      <div class="usa-form-group usa-form-group--day">
        <label class="usa-label" for="${dayId}">Day</label>
        <input class="usa-input" id="${dayId}" name="${dayId}" maxlength="2" pattern="[0-9]*" inputmode="numeric" value="${day}" />
      </div>
      <div class="usa-form-group usa-form-group--year">
        <label class="usa-label" for="${yearId}">Year</label>
        <input
          class="usa-input"
          id="${yearId}"
          name="${yearId}"
          minlength="4"
          maxlength="4"
          pattern="[0-9]*"
          inputmode="numeric"
          value="${year}"
        />
      </div>
    </div>
  </fieldset>`;
};

const contentArgTypes = {
  legend: { control: 'text', name: 'Legend' },
  month: {
    control: 'select',
    options: months.map(([value]) => value),
    name: 'Month',
  },
  day: { control: 'text', name: 'Day' },
  year: { control: 'text', name: 'Year' },
};

// --- Variants ---

export const Default = {
  name: 'Default',
  tags: ['!dev', '!test'],
  args: {
    legend: 'Launch date',
    month: '7',
    day: '16',
    year: '1969',
  },
  argTypes: contentArgTypes,
  render: (args = {}) => memorableDate({ ...args, prefix: 'default' }),
};

export const WithHint = {
  name: 'With hint text',
  tags: ['!dev', '!test'],
  render: () => memorableDate({ prefix: 'hint', hints: true }),
};

export const ErrorState = {
  name: 'Error state',
  tags: ['!dev', '!test'],
  render: () => memorableDateError({ prefix: 'error' }),
};

/** Every variant, shared by All Variants and the palette tests. */
const allVariants = (prefix) =>
  stack([
    block('Default', memorableDate({ prefix: `${prefix}-default` })),
    block('With hint text', memorableDate({ prefix: `${prefix}-hint`, hints: true })),
    block('Error state', memorableDateError({ prefix: `${prefix}-error` })),
    block('Disabled', memorableDate({ prefix: `${prefix}-disabled`, disabledState: 'disabled' })),
    block('aria-disabled', memorableDate({ prefix: `${prefix}-aria-disabled`, disabledState: 'aria-disabled' })),
  ]);

export const AllVariants = {
  name: 'All Variants',
  tags: ['!dev', '!test'],
  render: () => allVariants('memorable-date'),
};

// --- Palette accessibility tests ---
//
// `labPaletteRender` gives each palette copy its own ids; see
// stories/lab/labHelpers.js.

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
  render: labPaletteRender((palette) => allVariants(palette)),
};
