// ============================================================
// Combo Box — unstyled USWDS baseline (lab)
// @nasa-hds/core
//
// HDS styling: none. `components/_form.scss` themes the authored
// `.usa-select`, but init hides it and builds a `.usa-combo-box__input`
// that no HDS rule targets.
//
// USWDS docs:   https://designsystem.digital.gov/components/combo-box/
// USWDS styles: packages/usa-combo-box/src/styles/_usa-combo-box.scss
// USWDS JS:     packages/usa-combo-box/src/index.js (required)
//
// `init()` replaces almost all of the authored markup: it hides the
// select and adds the text input, clear and toggle buttons, listbox and
// status region. The `OpenList` story hand-writes that enhanced DOM with
// the list open and sets `data-enhanced`, so init skips it and the option
// states stay visible without a play function.
//
// Findings: docs/UNSTYLED-USWDS-INVENTORY.md → "Combo Box".
// Hidden from the sidebar and from Vitest; see stories/lab/README.md.
// ============================================================

import { block, labParams, labPaletteHoverParams, labPaletteParams, labPaletteRender, stack } from './labHelpers';

export default {
  title: 'Components/Combo Box',
  parameters: {
    ...labParams,
    // Opts into the USWDS DOM enhancement decorator in preview.js.
    uswds: ['comboBox'],
  },
};

// --- Option data (module scope: `text`, never `label`) ---

/** NASA centers and facilities — public agency locations. */
const centerOptions = [
  { value: 'ames', text: 'Ames Research Center' },
  { value: 'armstrong', text: 'Armstrong Flight Research Center' },
  { value: 'glenn', text: 'Glenn Research Center' },
  { value: 'goddard', text: 'Goddard Space Flight Center' },
  { value: 'headquarters', text: 'NASA Headquarters' },
  { value: 'jpl', text: 'Jet Propulsion Laboratory' },
  { value: 'johnson', text: 'Johnson Space Center' },
  { value: 'kennedy', text: 'Kennedy Space Center' },
  { value: 'langley', text: 'Langley Research Center' },
  { value: 'marshall', text: 'Marshall Space Flight Center' },
  { value: 'michoud', text: 'Michoud Assembly Facility' },
  { value: 'stennis', text: 'Stennis Space Center' },
  { value: 'wallops', text: 'Wallops Flight Facility' },
  { value: 'white-sands', text: 'White Sands Test Facility' },
];

/**
 * Solar system bodies — the "more than 15 options" case the USWDS
 * usability guidance names as the reason to reach for a combo box at
 * all, and the case where the 12.1em `max-height` scroll on
 * `.usa-combo-box__list` actually engages.
 */
const bodyOptions = [
  { value: 'mercury', text: 'Mercury' },
  { value: 'venus', text: 'Venus' },
  { value: 'earth', text: 'Earth' },
  { value: 'moon', text: 'Moon' },
  { value: 'mars', text: 'Mars' },
  { value: 'phobos', text: 'Phobos' },
  { value: 'deimos', text: 'Deimos' },
  { value: 'ceres', text: 'Ceres' },
  { value: 'vesta', text: 'Vesta' },
  { value: 'bennu', text: 'Bennu' },
  { value: 'ryugu', text: 'Ryugu' },
  { value: 'psyche', text: 'Psyche' },
  { value: 'jupiter', text: 'Jupiter' },
  { value: 'io', text: 'Io' },
  { value: 'europa', text: 'Europa' },
  { value: 'ganymede', text: 'Ganymede' },
  { value: 'callisto', text: 'Callisto' },
  { value: 'saturn', text: 'Saturn' },
  { value: 'titan', text: 'Titan' },
  { value: 'enceladus', text: 'Enceladus' },
  { value: 'mimas', text: 'Mimas' },
  { value: 'iapetus', text: 'Iapetus' },
  { value: 'uranus', text: 'Uranus' },
  { value: 'miranda', text: 'Miranda' },
  { value: 'titania', text: 'Titania' },
  { value: 'neptune', text: 'Neptune' },
  { value: 'triton', text: 'Triton' },
  { value: 'pluto', text: 'Pluto' },
  { value: 'charon', text: 'Charon' },
  { value: 'arrokoth', text: 'Arrokoth' },
  { value: 'eris', text: 'Eris' },
  { value: 'makemake', text: 'Makemake' },
  { value: 'haumea', text: 'Haumea' },
  { value: 'halley', text: '1P/Halley' },
  { value: '67p', text: '67P/Churyumov-Gerasimenko' },
];

// --- Helpers ---

const options = (items) => items.map((o) => `<option value="${o.value}">${o.text}</option>`).join('\n        ');

/**
 * A combo box in its pre-enhancement form — what an author writes and
 * what the USWDS docs page shows. `enhanceComboBox()` reads the
 * `<select>`, the `data-*` attributes on the root and the `label[for]`
 * pairing, then builds the input, buttons, listbox and status region.
 *
 * Every generated id derives from the authored `<select id>`
 * (`{id}--list`, `{id}--list--option-N`, `{id}-label`), so `prefix`
 * has to reach all the way down: the palette stories stack six copies
 * of this markup in one DOM, and `enhanceComboBox()` resolves the
 * label with a document-wide `querySelector`.
 *
 * @param {object} options
 * @param {string} options.prefix       Unique id prefix for this instance
 * @param {string} options.labelText    Field label
 * @param {Array} options.items         `{ value, text }` options
 * @param {string} options.firstOption  Text of the empty first option
 * @param {string} options.defaultValue `data-default-value` — pre-selects an option
 * @param {string} options.placeholder  `data-placeholder` — placeholder on the built input
 * @param {boolean} options.disabled    Native `disabled` on the select
 * @param {boolean} options.ariaDisabled `aria-disabled="true"` on the select
 */
const comboBox = ({
  prefix = 'cb',
  labelText = 'Field center',
  items = centerOptions,
  firstOption = 'Select a center',
  defaultValue = '',
  placeholder = '',
  disabled = false,
  ariaDisabled = false,
} = {}) => {
  const rootAttrs = [
    defaultValue ? `data-default-value="${defaultValue}"` : '',
    placeholder ? `data-placeholder="${placeholder}"` : '',
  ]
    .filter(Boolean)
    .join(' ');

  const selectAttrs = [disabled ? 'disabled' : '', ariaDisabled ? 'aria-disabled="true"' : '']
    .filter(Boolean)
    .join(' ');

  return `
  <label class="usa-label" for="${prefix}-select">${labelText}</label>
  <div class="usa-combo-box" ${rootAttrs}>
    <select class="usa-select" name="${prefix}-select" id="${prefix}-select" ${selectAttrs}>
      <option value>${firstOption}</option>
      ${options(items)}
    </select>
  </div>`;
};

/**
 * The open listbox, authored as the post-enhancement DOM.
 *
 * The listbox only exists while the component is open, and
 * `.usa-combo-box__list` is `position: absolute`, so nothing about the
 * option styling — the hardcoded white sheet, the `#d83933` selected
 * fill, the `#162e51` focused outline — is visible in a static
 * baseline otherwise. This builder writes what
 * `enhanceComboBox()` + `displayList()` produce (hidden `<select>`,
 * `role="combobox"` input, both buttons, separator, `role="listbox"`
 * `<ul>`, sr-only status) and sets `data-enhanced="true"` on the root
 * so the decorator's `init()` returns early instead of enhancing it a
 * second time. The delegated listeners on `document.body` still reach
 * it, so clicking an option or typing behaves normally.
 *
 * The wrapper's `min-height` is demo scaffolding: the absolutely
 * positioned list would otherwise sit on top of the next block.
 *
 * @param {object} options
 * @param {string} options.prefix        Unique id prefix for this instance
 * @param {string} options.labelText     Field label
 * @param {Array} options.items          `{ value, text }` options to render open
 * @param {string} options.selectedValue Value carrying `--selected` + `--focused`
 */
const openComboBox = ({
  prefix = 'cb-open',
  labelText = 'Field center',
  items = centerOptions.slice(0, 6),
  selectedValue = 'goddard',
} = {}) => {
  const listId = `${prefix}-select--list`;
  const selected = items.find((o) => o.value === selectedValue) || items[0];
  const activeId = `${listId}--option-${items.indexOf(selected)}`;

  const listOptions = items
    .map((o, i) => {
      const isSelected = o.value === selected.value;
      const classes = isSelected
        ? 'usa-combo-box__list-option usa-combo-box__list-option--selected usa-combo-box__list-option--focused'
        : 'usa-combo-box__list-option';
      return `<li
          aria-setsize="${items.length}"
          aria-posinset="${i + 1}"
          aria-selected="${isSelected}"
          id="${listId}--option-${i}"
          class="${classes}"
          tabindex="${isSelected ? '0' : '-1'}"
          role="option"
          data-value="${o.value}"
        >${o.text}</li>`;
    })
    .join('\n        ');

  return `
  <div style="min-height: 20rem;">
    <label class="usa-label" id="${prefix}-select-label" for="${prefix}-select">${labelText}</label>
    <div class="usa-combo-box usa-combo-box--pristine" data-enhanced="true">
      <select class="usa-select usa-sr-only usa-combo-box__select" name="${prefix}-select" aria-hidden="true" tabindex="-1">
        <option value>Select a center</option>
        ${options(items)}
      </select>
      <input
        id="${prefix}-select"
        aria-owns="${listId}"
        aria-controls="${listId}"
        aria-autocomplete="list"
        aria-expanded="true"
        aria-activedescendant="${activeId}"
        autocapitalize="off"
        autocomplete="off"
        class="usa-combo-box__input"
        type="text"
        role="combobox"
        value="${selected.text}"
      />
      <span class="usa-combo-box__clear-input__wrapper" tabindex="-1">
        <button type="button" class="usa-combo-box__clear-input" aria-label="Clear the select contents">&nbsp;</button>
      </span>
      <span class="usa-combo-box__input-button-separator">&nbsp;</span>
      <span class="usa-combo-box__toggle-list__wrapper" tabindex="-1">
        <button type="button" tabindex="-1" class="usa-combo-box__toggle-list" aria-label="Toggle the dropdown list">&nbsp;</button>
      </span>
      <ul tabindex="-1" id="${listId}" class="usa-combo-box__list" role="listbox" aria-labelledby="${prefix}-select-label">
        ${listOptions}
      </ul>
      <div class="usa-combo-box__status usa-sr-only" role="status">${items.length} results available.</div>
    </div>
  </div>`;
};

const comboBoxArgTypes = {
  labelText: { control: 'text', name: 'Label' },
  firstOption: { control: 'text', name: 'Empty option text' },
  placeholder: { control: 'text', name: 'Placeholder (data-placeholder)' },
};

// --- Variants ---

export const Default = {
  name: 'Default',
  tags: ['!dev', '!test'],
  args: {
    labelText: 'Field center',
    firstOption: 'Select a center',
    placeholder: '',
  },
  argTypes: comboBoxArgTypes,
  render: (args = {}) => comboBox({ prefix: 'default', ...args }),
};

export const DefaultValue = {
  name: 'Pre-selected value',
  tags: ['!dev', '!test'],
  args: {
    labelText: 'Field center',
    firstOption: 'Select a center',
    defaultValue: 'jpl',
  },
  argTypes: comboBoxArgTypes,
  render: (args = {}) => comboBox({ prefix: 'default-value', defaultValue: 'jpl', ...args }),
};

export const Placeholder = {
  name: 'Placeholder',
  tags: ['!dev', '!test'],
  render: () =>
    comboBox({
      prefix: 'placeholder',
      labelText: 'Field center',
      placeholder: 'Start typing a center name',
    }),
};

export const Disabled = {
  name: 'Disabled',
  tags: ['!dev', '!test'],
  render: () => comboBox({ prefix: 'disabled', labelText: 'Field center (disabled)', disabled: true }),
};

export const AriaDisabled = {
  name: 'Aria-disabled',
  tags: ['!dev', '!test'],
  render: () => comboBox({ prefix: 'aria-disabled', labelText: 'Field center (aria-disabled)', ariaDisabled: true }),
};

export const ManyOptions = {
  name: 'Many options',
  tags: ['!dev', '!test'],
  render: () =>
    comboBox({
      prefix: 'many',
      labelText: 'Target body',
      items: bodyOptions,
      firstOption: 'Select a body',
    }),
};

export const OpenList = {
  name: 'Open listbox',
  tags: ['!dev', '!test'],
  render: () => openComboBox({ prefix: 'open' }),
};

export const AllVariants = {
  name: 'All Variants',
  tags: ['!dev', '!test'],
  render: () =>
    stack([
      block('Default', comboBox({ prefix: 'combo-box-default' })),
      block('Pre-selected value', comboBox({ prefix: 'combo-box-value', defaultValue: 'jpl' })),
      block('Placeholder', comboBox({ prefix: 'combo-box-placeholder', placeholder: 'Start typing a center name' })),
      block('Disabled', comboBox({ prefix: 'combo-box-disabled', disabled: true })),
      block('Aria-disabled', comboBox({ prefix: 'combo-box-aria-disabled', ariaDisabled: true })),
      block(
        'Many options',
        comboBox({
          prefix: 'combo-box-many',
          labelText: 'Target body',
          items: bodyOptions,
          firstOption: 'Select a body',
        }),
      ),
      block('Open listbox', openComboBox({ prefix: 'combo-box-open' })),
    ]),
};

// --- Palette accessibility tests ---

const paletteStack = (prefix) =>
  stack([
    block('Default', comboBox({ prefix: `${prefix}-default` })),
    block('Pre-selected value', comboBox({ prefix: `${prefix}-value`, defaultValue: 'jpl' })),
    block('Placeholder', comboBox({ prefix: `${prefix}-placeholder`, placeholder: 'Start typing a center name' })),
    block('Disabled', comboBox({ prefix: `${prefix}-disabled`, disabled: true })),
    block('Aria-disabled', comboBox({ prefix: `${prefix}-aria-disabled`, ariaDisabled: true })),
    block(
      'Many options',
      comboBox({
        prefix: `${prefix}-many`,
        labelText: 'Target body',
        items: bodyOptions,
        firstOption: 'Select a body',
      }),
    ),
    block('Open listbox', openComboBox({ prefix: `${prefix}-open` })),
  ]);

export const PaletteA11y = {
  name: 'Palette a11y',
  tags: ['!dev', '!test'],
  parameters: labPaletteParams,
  render: labPaletteRender((palette) => paletteStack(palette)),
};

export const PaletteA11yHover = {
  name: 'Palette a11y [hover]',
  tags: ['!dev', '!test'],
  parameters: labPaletteHoverParams,
  render: labPaletteRender((palette) => paletteStack(`${palette}-hover`)),
};
