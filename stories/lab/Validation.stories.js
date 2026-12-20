// ============================================================
// Validation — unstyled USWDS baseline (lab)
// @nasa-hds/core
//
// HDS styling: none on the checklist. The surrounding
// `.usa-alert--validation` is HDS-themed (`components/_alert.scss`).
//
// USWDS docs:   https://designsystem.digital.gov/components/validation/
// USWDS styles: packages/usa-checklist/src/styles/_usa-checklist.scss
//               (usa-validation ships no styles)
// USWDS JS:     packages/usa-validation/src/index.js (required)
//
// `init()` creates the screen-reader status span and wires
// `aria-describedby` and `aria-controls`. Without it, typing still checks
// items (the listener is delegated) but throws a TypeError, because the
// status span it writes to was never created.
//
// Findings: docs/UNSTYLED-USWDS-INVENTORY.md → "Validation".
// Hidden from the sidebar and from Vitest; see stories/lab/README.md.
// ============================================================

import { block, labParams, labPaletteHoverParams, labPaletteParams, labPaletteRender, stack } from './labHelpers';

export default {
  title: 'Components/Validation',
  parameters: {
    ...labParams,
    // Opts into the USWDS DOM enhancement decorator in preview.js.
    uswds: ['validator'],
  },
};

// --- Helpers ---

/** One requirement row. `checked` simulates a post-typing state for display. */
const requirement = ({
  text = 'Use at least one uppercase character',
  validator = 'uppercase',
  checked = false,
} = {}) =>
  `<li class="usa-checklist__item${checked ? ' usa-checklist__item--checked' : ''}" data-validator="${validator}">${text}</li>`;

/**
 * The validation form: an API-key request field (a project short code
 * the requester invents, not a secret) checked live against a
 * checklist. `checkedList` marks which requirements render as already
 * met, for the display-only variants below — `init()` still overwrites
 * every item's `aria-label` to "status incomplete" on first run
 * regardless, which is itself part of the
 * baseline, not a bug in this story.
 *
 * @param {object} options
 * @param {string} options.prefix       Unique id/aria-controls root
 * @param {string} options.legend       Fieldset legend text
 * @param {string} options.value        Pre-filled input value (display only)
 * @param {Array<{checked: boolean}>} options.checkedList Per-requirement checked state
 */
const validationForm = ({
  prefix = 'validate',
  legend = 'Request an API key',
  value = '',
  checkedList = [false, false, false],
} = {}) => {
  const checklistId = `${prefix}-code`;
  const inputId = `${prefix}-project-code`;
  return `
  <form class="usa-form">
    <fieldset class="usa-fieldset">
      <legend class="usa-legend usa-legend--large">${legend}</legend>
      <div class="usa-alert usa-alert--info usa-alert--validation">
        <div class="usa-alert__body">
          <h4 class="usa-alert__heading">Project code requirements</h4>
          <ul class="usa-checklist" id="${checklistId}">
            ${requirement({ text: 'Use at least one uppercase letter', validator: 'uppercase', checked: checkedList[0] })}
            ${requirement({ text: 'Use at least one number', validator: 'numerical', checked: checkedList[1] })}
            ${requirement({ text: 'Use 6 to 12 characters', validator: 'length', checked: checkedList[2] })}
          </ul>
        </div>
      </div>
      <label class="usa-label" for="${inputId}">Project short code</label>
      <span class="usa-hint" id="${inputId}-hint">Used to label your API key in the NASA Open Data Portal dashboard.</span>
      <input
        class="usa-input"
        id="${inputId}"
        name="project-code"
        type="text"
        value="${value}"
        aria-describedby="${inputId}-hint"
        data-validate-uppercase="[A-Z]"
        data-validate-numerical="\\d"
        data-validate-length="^.{6,12}$"
        data-validation-element="${checklistId}"
      />
      <input class="usa-button" type="submit" value="Request key" />
    </fieldset>
  </form>`;
};

// --- Variants ---

export const Default = {
  name: 'Default (unmet)',
  tags: ['!dev', '!test'],
  render: () =>
    validationForm({
      prefix: 'default',
      value: '',
      checkedList: [false, false, false],
    }),
};

export const AllRequirementsMet = {
  name: 'All requirements met',
  tags: ['!dev', '!test'],
  render: () =>
    validationForm({
      prefix: 'all-met',
      legend: 'Request an API key',
      value: 'Europa9',
      checkedList: [true, true, true],
    }),
};

export const SomeMet = {
  name: 'Some requirements met',
  tags: ['!dev', '!test'],
  render: () =>
    validationForm({
      prefix: 'some-met',
      legend: 'Request an API key',
      value: 'europa',
      checkedList: [false, false, true],
    }),
};

export const AllVariants = {
  name: 'All Variants',
  tags: ['!dev', '!test'],
  render: () =>
    stack([
      block('Default (unmet)', validationForm({ prefix: 'validation-default', checkedList: [false, false, false] })),
      block(
        'All requirements met',
        validationForm({ prefix: 'validation-allmet', value: 'Europa9', checkedList: [true, true, true] }),
      ),
      block(
        'Some requirements met',
        validationForm({ prefix: 'validation-somemet', value: 'europa', checkedList: [false, false, true] }),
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
      block('Default (unmet)', validationForm({ prefix: `${palette}-default`, checkedList: [false, false, false] })),
      block(
        'All requirements met',
        validationForm({ prefix: `${palette}-allmet`, value: 'Europa9', checkedList: [true, true, true] }),
      ),
      block(
        'Some requirements met',
        validationForm({ prefix: `${palette}-somemet`, value: 'europa', checkedList: [false, false, true] }),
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
      block(
        'Default (unmet)',
        validationForm({ prefix: `${palette}-hover-default`, checkedList: [false, false, false] }),
      ),
      block(
        'All requirements met',
        validationForm({ prefix: `${palette}-hover-allmet`, value: 'Europa9', checkedList: [true, true, true] }),
      ),
      block(
        'Some requirements met',
        validationForm({ prefix: `${palette}-hover-somemet`, value: 'europa', checkedList: [false, false, true] }),
      ),
    ]),
  ),
};
