// ============================================================
// Language Selector — unstyled USWDS baseline (lab)
// @nasa-hds/core
//
// HDS styling: none on the selector. Its trigger is a `.usa-button`, so
// it gets the HDS button theme; the dropdown does not.
//
// USWDS docs:   https://designsystem.digital.gov/components/language-selector/
// USWDS styles: packages/usa-language-selector/src/styles/_usa-language-selector.scss
// USWDS JS:     packages/usa-language-selector/src/index.js (required for
//               the three-or-more dropdown)
//
// `init()` wires the toggle, a focus trap and Escape to close. The `Open`
// story sets the open-state attributes directly because lab stories have
// no play functions, so closing, Escape and the focus trap are not shown.
//
// Findings: docs/UNSTYLED-USWDS-INVENTORY.md → "Language Selector".
// Hidden from the sidebar and from Vitest; see stories/lab/README.md.
// ============================================================

import { block, labParams, labPaletteHoverParams, labPaletteParams, labPaletteRender, stack } from './labHelpers';

export default {
  title: 'Components/Language Selector',
  parameters: {
    ...labParams,
    uswds: ['languageSelector'],
  },
};

// --- Helpers ---

// NASA publishes in English and Spanish. French and Chinese only fill
// out the three-or-more dropdown.
const languageOptions = [
  { text: 'English', textEn: '', lang: 'en' },
  { text: 'Español', textEn: '(Spanish)', lang: 'es' },
  { text: 'Français', textEn: '(French)', lang: 'fr' },
  { text: '中文', textEn: '(Chinese)', lang: 'zh' },
];

/**
 * Two languages: a single toggle button, as in USWDS's markup.
 *
 * @param {object} options
 * @param {string} options.text Visible label
 * @param {string} options.lang `lang`/`xml:lang` of the label text
 */
const twoLanguageToggle = ({ text = 'Español', lang = 'es' } = {}) => `
  <div class="usa-language-container">
    <button type="button" class="usa-button" role="button">
      <span lang="${lang}" xml:lang="${lang}">${text}</span>
    </button>
  </div>`;

/**
 * Three or more languages: a dropdown.
 *
 * @param {object} options
 * @param {string} options.prefix    Unique id prefix
 * @param {string} options.label     Trigger label
 * @param {boolean} options.small    Apply `.usa-language--small`
 * @param {boolean} options.unstyled Apply `.usa-button--unstyled` to the trigger
 * @param {boolean} options.open     Author the open-state attributes directly
 * @param {Array}   options.languages `{ text, textEn, lang }` entries
 * @param {string}  options.more     Trailing "more languages" link text
 */
const languageDropdown = ({
  prefix = 'lang',
  label = 'Languages',
  small = false,
  unstyled = false,
  open = false,
  languages = languageOptions,
  more = 'Selected content in additional languages',
} = {}) => {
  const panelId = `${prefix}-language-options`;
  const containerClass = `usa-language-container${small ? ' usa-language--small' : ''}`;
  const triggerClass = `usa-button${unstyled ? ' usa-button--unstyled' : ''} usa-language__link`;

  const options = languages
    .map(
      (item) => `
        <li class="usa-language__submenu-item">
          <a href="#">
            <span lang="${item.lang}" xml:lang="${item.lang}">
              <strong>${item.text}</strong>${item.textEn ? ` ${item.textEn}` : ''}
            </span>
          </a>
        </li>`,
    )
    .join('');

  return `
    <div class="${containerClass}">
      <ul class="usa-language__primary usa-accordion">
        <li class="usa-language__primary-item">
          <button
            type="button"
            class="${triggerClass}"
            aria-expanded="${open ? 'true' : 'false'}"
            aria-controls="${panelId}"
          >
            ${label}
          </button>
          <ul id="${panelId}" class="usa-language__submenu"${open ? '' : ' hidden'}>
            ${options}
            <li class="usa-language__submenu-item">
              <a href="#">${more}</a>
            </li>
          </ul>
        </li>
      </ul>
    </div>`;
};

const twoLanguageArgTypes = {
  text: { control: 'text', name: 'Label' },
  lang: { control: 'text', name: 'lang attribute' },
};

// --- Variants ---

export const TwoLanguages = {
  name: 'Two languages',
  tags: ['!dev', '!test'],
  args: {
    text: 'Español',
    lang: 'es',
  },
  argTypes: twoLanguageArgTypes,
  render: (args = {}) => twoLanguageToggle(args),
};

export const ThreeOrMore = {
  name: 'Three or more (closed)',
  tags: ['!dev', '!test'],
  render: (args = {}) => languageDropdown({ ...args, prefix: 'three' }),
};

export const Small = {
  name: 'Small (header size)',
  tags: ['!dev', '!test'],
  render: (args = {}) => languageDropdown({ ...args, prefix: 'small', small: true }),
};

export const Unstyled = {
  name: 'Unstyled',
  tags: ['!dev', '!test'],
  render: (args = {}) => languageDropdown({ ...args, prefix: 'unstyled', unstyled: true }),
};

export const Open = {
  name: 'Open (authored, no interaction)',
  tags: ['!dev', '!test'],
  render: (args = {}) => languageDropdown({ ...args, prefix: 'open', open: true }),
};

export const AllVariants = {
  name: 'All Variants',
  tags: ['!dev', '!test'],
  render: () =>
    stack([
      block('Two languages', twoLanguageToggle()),
      block('Three or more (closed)', languageDropdown({ prefix: 'language-selector-three' })),
      block('Small (header size)', languageDropdown({ prefix: 'language-selector-small', small: true })),
      block('Unstyled', languageDropdown({ prefix: 'language-selector-unstyled', unstyled: true })),
      block('Open (authored, no interaction)', languageDropdown({ prefix: 'language-selector-open', open: true })),
    ]),
};

// --- Palette accessibility tests ---

export const PaletteA11y = {
  name: 'Palette a11y',
  tags: ['!dev', '!test'],
  parameters: labPaletteParams,
  render: labPaletteRender((palette) =>
    stack([
      block('Two languages', twoLanguageToggle()),
      block('Three or more (closed)', languageDropdown({ prefix: `${palette}-three` })),
      block('Small (header size)', languageDropdown({ prefix: `${palette}-small`, small: true })),
      block('Unstyled', languageDropdown({ prefix: `${palette}-unstyled`, unstyled: true })),
      block('Open (authored, no interaction)', languageDropdown({ prefix: `${palette}-open`, open: true })),
    ]),
  ),
};

export const PaletteA11yHover = {
  name: 'Palette a11y [hover]',
  tags: ['!dev', '!test'],
  parameters: labPaletteHoverParams,
  render: labPaletteRender((palette) =>
    stack([
      block('Two languages', twoLanguageToggle()),
      block('Three or more (closed)', languageDropdown({ prefix: `${palette}-three-hover` })),
      block('Small (header size)', languageDropdown({ prefix: `${palette}-small-hover`, small: true })),
      block('Unstyled', languageDropdown({ prefix: `${palette}-unstyled-hover`, unstyled: true })),
      block('Open (authored, no interaction)', languageDropdown({ prefix: `${palette}-open-hover`, open: true })),
    ]),
  ),
};
