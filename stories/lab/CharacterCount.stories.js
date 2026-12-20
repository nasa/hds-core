// ============================================================
// Character Count — unstyled USWDS baseline (lab)
// @nasa-hds/core
//
// HDS styling: none on the counter. The field inside it is a themed
// `.usa-input` / `.usa-textarea` (`components/_form.scss`), so the field
// and its counter come from two different systems.
//
// USWDS docs:   https://designsystem.digital.gov/components/character-count/
// USWDS styles: packages/usa-character-count/src/styles/_usa-character-count.scss
// USWDS JS:     packages/usa-character-count/src/index.js (required)
//
// `init()` hides the authored message, moves `maxlength` to
// `data-maxlength`, and appends the visible and screen-reader status
// elements. Without it there is no counter.
//
// Findings: docs/UNSTYLED-USWDS-INVENTORY.md → "Character Count".
// Hidden from the sidebar and from Vitest; see stories/lab/README.md.
// ============================================================

import { block, labParams, labPaletteHoverParams, labPaletteParams, labPaletteRender, stack } from './labHelpers';

export default {
  title: 'Components/Character Count',
  parameters: {
    ...labParams,
    // Opts into the USWDS DOM enhancement decorator in preview.js.
    uswds: ['characterCount'],
  },
};

// --- Helpers ---

/**
 * A character count field in its pre-enhancement form — what an author
 * writes. `init()` hides the `__message` span, moves `maxlength` to
 * `data-maxlength` on the root, and appends the two status elements.
 *
 * `prefix` keeps `id` / `for` / `aria-describedby` unique: the palette
 * stories stack six copies of this markup in one DOM.
 *
 * @param {object} options
 * @param {string} options.prefix     Unique id prefix for this instance
 * @param {string} options.labelText  Field label
 * @param {string} options.hint       Help text above the field
 * @param {number} options.maxlength  Character limit
 * @param {boolean} options.multiline Render a textarea instead of an input
 * @param {number} options.rows       Textarea rows
 */
const characterCount = ({
  prefix = 'cc',
  labelText = 'Mission acronym',
  hint = 'For example, TESS, MAVEN, or OSIRIS-REx.',
  maxlength = 25,
  multiline = false,
  rows = 5,
} = {}) => {
  const field = multiline
    ? `<textarea
        class="usa-textarea usa-character-count__field"
        id="${prefix}-field"
        name="${prefix}-field"
        rows="${rows}"
        maxlength="${maxlength}"
        aria-describedby="${prefix}-info ${prefix}-hint"
      ></textarea>`
    : `<input
        class="usa-input usa-character-count__field"
        id="${prefix}-field"
        name="${prefix}-field"
        maxlength="${maxlength}"
        aria-describedby="${prefix}-info ${prefix}-hint"
      />`;

  return `
  <div class="usa-character-count">
    <div class="usa-form-group">
      <label class="usa-label" for="${prefix}-field">${labelText}</label>
      <span class="usa-hint" id="${prefix}-hint">${hint}</span>
      ${field}
    </div>
    <span class="usa-character-count__message" id="${prefix}-info">
      You can enter up to ${maxlength} characters
    </span>
  </div>`;
};

/**
 * The over-limit state, authored as the DOM `updateCountMessage()`
 * produces it.
 *
 * `enhanceCharacterCount()` only ever writes the default
 * "N characters allowed" message — it never reads an existing value — so
 * a pre-filled field would render as if it were empty until the first
 * keystroke. This builder therefore writes the post-enhancement DOM
 * itself (`data-maxlength` on the root, no `maxlength` on the field,
 * both status elements present, `--error` classes toggled on) and marks
 * the field `data-enhanced="true"` so the decorator's `init()` leaves it
 * alone. The delegated `input` listener on `document.body` still reaches
 * it, so typing recomputes the count normally.
 *
 * @param {object} options
 * @param {string} options.prefix    Unique id prefix for this instance
 * @param {string} options.labelText Field label
 * @param {string} options.hint      Help text above the field
 * @param {number} options.maxlength Character limit
 * @param {string} options.value     Field contents, longer than the limit
 */
const overLimitCount = ({
  prefix = 'cc-over',
  labelText = 'Observation notes',
  hint = 'Describe the target and the observing conditions.',
  maxlength = 100,
  value = 'Perseverance sampled the Jezero Crater delta front at Wildcat Ridge, where fine-grained mudstone preserves the best organic-matter signal of the campaign so far.',
} = {}) => {
  const over = Math.abs(value.length - maxlength);
  const status = `${over} character${over === 1 ? '' : 's'} over limit`;

  return `
  <div class="usa-character-count" data-maxlength="${maxlength}">
    <div class="usa-form-group usa-form-group--error">
      <label class="usa-label usa-label--error" for="${prefix}-field">${labelText}</label>
      <span class="usa-hint" id="${prefix}-hint">${hint}</span>
      <textarea
        class="usa-textarea usa-character-count__field usa-input--error"
        id="${prefix}-field"
        name="${prefix}-field"
        rows="5"
        data-enhanced="true"
        data-character-count-over-limit="true"
        aria-describedby="${prefix}-info ${prefix}-hint"
      >${value}</textarea>
    </div>
    <span class="usa-character-count__message usa-sr-only" id="${prefix}-info">
      You can enter up to ${maxlength} characters
    </span>
    <div class="usa-character-count__status usa-hint usa-character-count__status--invalid" aria-hidden="true">
      ${status}
    </div>
    <div class="usa-character-count__sr-status usa-sr-only" aria-live="assertive">
      Character limit exceeded. ${status}
    </div>
  </div>`;
};

const fieldArgTypes = {
  labelText: { control: 'text', name: 'Label' },
  hint: { control: 'text', name: 'Help text' },
  maxlength: { control: 'number', name: 'Character limit' },
};

// --- Variants ---

export const TextInput = {
  name: 'Text input',
  tags: ['!dev', '!test'],
  args: {
    labelText: 'Mission acronym',
    hint: 'For example, TESS, MAVEN, or OSIRIS-REx.',
    maxlength: 25,
  },
  argTypes: fieldArgTypes,
  render: (args = {}) => characterCount({ prefix: 'input', ...args }),
};

export const Textarea = {
  name: 'Textarea',
  tags: ['!dev', '!test'],
  args: {
    labelText: 'Observation notes',
    hint: 'Describe the target and the observing conditions.',
    maxlength: 200,
  },
  argTypes: fieldArgTypes,
  render: (args = {}) => characterCount({ prefix: 'textarea', multiline: true, ...args }),
};

export const OverLimit = {
  name: 'Over limit',
  tags: ['!dev', '!test'],
  render: () => overLimitCount({ prefix: 'over' }),
};

export const AllVariants = {
  name: 'All Variants',
  tags: ['!dev', '!test'],
  render: () =>
    stack([
      block('Text input', characterCount({ prefix: 'all-input' })),
      block(
        'Textarea',
        characterCount({
          prefix: 'all-textarea',
          labelText: 'Observation notes',
          hint: 'Describe the target and the observing conditions.',
          maxlength: 200,
          multiline: true,
        }),
      ),
      block('Over limit', overLimitCount({ prefix: 'all-over' })),
    ]),
};

// --- Palette accessibility tests ---

export const PaletteA11y = {
  name: 'Palette a11y',
  tags: ['!dev', '!test'],
  parameters: labPaletteParams,
  render: labPaletteRender((palette) =>
    stack([
      block('Text input', characterCount({ prefix: `${palette}-input` })),
      block(
        'Textarea',
        characterCount({
          prefix: `${palette}-textarea`,
          labelText: 'Observation notes',
          hint: 'Describe the target and the observing conditions.',
          maxlength: 200,
          multiline: true,
        }),
      ),
      block('Over limit', overLimitCount({ prefix: `${palette}-over` })),
    ]),
  ),
};

export const PaletteA11yHover = {
  name: 'Palette a11y [hover]',
  tags: ['!dev', '!test'],
  parameters: labPaletteHoverParams,
  render: labPaletteRender((palette) =>
    stack([
      block('Text input', characterCount({ prefix: `${palette}-hover-input` })),
      block(
        'Textarea',
        characterCount({
          prefix: `${palette}-hover-textarea`,
          labelText: 'Observation notes',
          hint: 'Describe the target and the observing conditions.',
          maxlength: 200,
          multiline: true,
        }),
      ),
      block('Over limit', overLimitCount({ prefix: `${palette}-hover-over` })),
    ]),
  ),
};
