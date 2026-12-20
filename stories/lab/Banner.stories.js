// ============================================================
// Banner — unstyled USWDS baseline (lab)
// @nasa-hds/core
//
// HDS styling: none. The surface bridge in `base/_palettes.scss` pins it
// to the white palette (docs/ARCHITECTURE.md → "USWDS surface bridges"),
// so the six palette copies should look the same.
//
// USWDS docs:   https://designsystem.digital.gov/components/banner/
// USWDS styles: packages/usa-banner/src/styles/_usa-banner.scss
// USWDS JS:     packages/usa-banner/src/index.js and usa-accordion (required)
//
// `banner.init()` always starts closed: it reads a class name as an
// attribute (`getAttribute("usa-banner__header--expanded")`), which is
// always null. The expanded stories list `uswds: ['accordion']` alone,
// because accordion's init honors `aria-expanded`.
//
// The banner copy is USWDS's published text, which USWDS says not to
// customize.
//
// Findings: docs/UNSTYLED-USWDS-INVENTORY.md → "Banner".
// Hidden from the sidebar and from Vitest; see stories/lab/README.md.
// ============================================================

import { block, labParams, labPaletteHoverParams, labPaletteParams, labPaletteRender, stack } from './labHelpers';

export default {
  title: 'Components/Banner',
  parameters: {
    // Opts into the USWDS DOM enhancement decorator in preview.js.
    ...labParams,
    uswds: ['banner', 'accordion'],
  },
};

/**
 * Parameters for stories that author an already-expanded panel.
 *
 * `banner.init()` forces every trigger closed (see the header),
 * so these stories run `accordion.init()` alone, which reads the real
 * `aria-expanded`. The banner's own click handler is delegated from
 * `document.body` by the shipped bundle and still works either way.
 */
const expandedParams = { ...labParams, uswds: ['accordion'] };

// --- Helpers ---

/**
 * The padlock SVG from the USWDS markup, verbatim.
 *
 * The hardcoded `fill="#000000"` is upstream's; `_usa-banner.scss` sets
 * `.usa-banner__lock-image path { fill: currentColor }`, so the
 * attribute never wins. `aria-labelledby` points at the `<desc>`, which
 * is why both ids have to be unique per copy.
 *
 * @param {string} prefix Unique id prefix for this copy
 */
const lockSvg = (prefix) => `<span class="icon-lock"><svg
              xmlns="http://www.w3.org/2000/svg"
              width="52"
              height="64"
              viewBox="0 0 52 64"
              class="usa-banner__lock-image"
              role="img"
              aria-labelledby="${prefix}-lock-description"
              focusable="false"
            >
              <title id="${prefix}-lock-title">Lock</title>
              <desc id="${prefix}-lock-description">Locked padlock icon</desc>
              <path
                fill="#000000"
                fill-rule="evenodd"
                d="M26 0c10.493 0 19 8.507 19 19v9h3a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V32a4 4 0 0 1 4-4h3v-9C7 8.507 15.507 0 26 0zm0 8c-5.979 0-10.843 4.77-10.996 10.712L15 19v9h22v-9c0-6.075-4.925-11-11-11z"
              />
            </svg></span>`;

/**
 * A government banner in its authored (pre-`init()`) form.
 *
 * The trigger carries `aria-controls`, the panel carries the matching
 * `id`, and the lock SVG carries `aria-labelledby` — three id pairings
 * that would collide six times over in the stacked palette stories, so
 * every builder takes a `prefix`.
 *
 * `lang` is not in the published USWDS markup; it is added here so the
 * Spanish copies satisfy WCAG 3.1.2 (Language of Parts).
 *
 * @param {object} options
 * @param {string} options.prefix         Unique id prefix for this copy
 * @param {string} options.regionName     `aria-label` for the `<section>`
 * @param {string} options.headerText     Bar text, mirrored to screen readers
 * @param {string} options.actionText     Trigger text ("Here's how you know")
 * @param {string} options.domainHeading  First guidance column heading
 * @param {string} options.domainBody     First guidance column copy
 * @param {string} options.httpsHeading   Second guidance column heading
 * @param {string} options.httpsPretext   Copy before the inline padlock
 * @param {string} options.httpsPosttext  Copy after the inline padlock
 * @param {string} options.lang           `lang` attribute on the `<section>`
 * @param {boolean} options.expanded      Author the panel open
 */
const banner = ({
  prefix = 'banner',
  regionName = 'Official website of the United States government',
  headerText = 'An official website of the United States government',
  actionText = 'Here’s how you know',
  domainHeading = 'Official websites use .gov',
  domainBody = 'A <strong>.gov</strong> website belongs to an official government organization in the United States.',
  httpsHeading = 'Secure .gov websites use HTTPS',
  httpsPretext = 'A <strong>lock</strong> (',
  httpsPosttext = ') or <strong>https://</strong> means you’ve safely connected to the .gov website. Share sensitive information only on official, secure websites.',
  lang = '',
  expanded = false,
} = {}) => `
  <section class="usa-banner"${lang ? ` lang="${lang}"` : ''} aria-label="${regionName}">
    <div class="usa-accordion">
      <header class="usa-banner__header${expanded ? ' usa-banner__header--expanded' : ''}">
        <div class="usa-banner__inner">
          <div class="grid-col-auto">
            <img aria-hidden="true" class="usa-banner__header-flag" src="assets/img/us_flag_small.png" alt="" />
          </div>
          <div class="grid-col-fill tablet:grid-col-auto" aria-hidden="true">
            <p class="usa-banner__header-text">${headerText}</p>
            <p class="usa-banner__header-action">${actionText}</p>
          </div>
          <button
            type="button"
            class="usa-accordion__button usa-banner__button"
            aria-expanded="${expanded}"
            aria-controls="${prefix}-content"
          >
            <span class="usa-banner__button-text">${actionText}</span>
          </button>
        </div>
      </header>
      <div class="usa-banner__content usa-accordion__content" id="${prefix}-content">
        <div class="grid-row grid-gap-lg">
          <div class="usa-banner__guidance tablet:grid-col-6">
            <img
              class="usa-banner__icon usa-media-block__img"
              src="assets/img/icon-dot-gov.svg"
              role="img"
              alt=""
              aria-hidden="true"
            />
            <div class="usa-media-block__body">
              <p><strong>${domainHeading}</strong><br />${domainBody}</p>
            </div>
          </div>
          <div class="usa-banner__guidance tablet:grid-col-6">
            <img
              class="usa-banner__icon usa-media-block__img"
              src="assets/img/icon-https.svg"
              role="img"
              alt=""
              aria-hidden="true"
            />
            <div class="usa-media-block__body">
              <p><strong>${httpsHeading}</strong><br />${httpsPretext}${lockSvg(prefix)}${httpsPosttext}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
`;

// Copy sets, hoisted to module scope so no render function ever holds
// an object array (docs/DOCUMENTATION.md → "Parser safety for object
// arrays"). No key is named `label` — the `<section>` name is
// `regionName` for the same reason.

const spanishContent = {
  lang: 'es',
  regionName: 'Un sitio oficial del Gobierno de Estados Unidos',
  headerText: 'Un sitio oficial del Gobierno de Estados Unidos',
  actionText: 'Así es como usted puede verificarlo',
  domainHeading: 'Los sitios web oficiales usan .gov',
  domainBody: 'Un sitio web <strong>.gov</strong> pertenece a una organización oficial del Gobierno de Estados Unidos.',
  httpsHeading: 'Los sitios web seguros .gov usan HTTPS',
  httpsPretext: 'Un <strong>candado</strong> (',
  httpsPosttext:
    ') o <strong>https://</strong> significa que usted se conectó de forma segura a un sitio web .gov. Comparta información sensible sólo en sitios web oficiales y seguros.',
};

const contentArgTypes = {
  headerText: { control: 'text', name: 'Bar text' },
  actionText: { control: 'text', name: 'Trigger text' },
  regionName: { control: 'text', name: 'Section aria-label' },
  expanded: { control: 'boolean', name: 'Expanded' },
};

/** Every documented variant, once, with ids scoped to `prefix`. */
const allVariantBlocks = (prefix) => [
  block('Default — .gov, collapsed', banner({ prefix: `${prefix}-default` })),
  block('Default — .gov, expanded', banner({ prefix: `${prefix}-expanded`, expanded: true })),
  block('Spanish — .gov, collapsed', banner({ prefix: `${prefix}-es`, ...spanishContent })),
  block('Spanish — .gov, expanded', banner({ prefix: `${prefix}-es-expanded`, ...spanishContent, expanded: true })),
];

// --- Variants ---

export const Default = {
  name: 'Default (.gov)',
  tags: ['!dev', '!test'],
  args: {
    headerText: 'An official website of the United States government',
    actionText: 'Here’s how you know',
    regionName: 'Official website of the United States government',
    expanded: false,
  },
  argTypes: contentArgTypes,
  render: (args = {}) => banner({ ...args, prefix: 'lab-default' }),
};

export const Expanded = {
  name: 'Expanded (.gov)',
  tags: ['!dev', '!test'],
  parameters: expandedParams,
  args: {
    headerText: 'An official website of the United States government',
    actionText: 'Here’s how you know',
    regionName: 'Official website of the United States government',
    expanded: true,
  },
  argTypes: contentArgTypes,
  render: (args = {}) => banner({ ...args, prefix: 'lab-expanded', expanded: true }),
};

export const Spanish = {
  name: 'Spanish (.gov)',
  tags: ['!dev', '!test'],
  render: () => banner({ prefix: 'lab-es', ...spanishContent }),
};

export const SpanishExpanded = {
  name: 'Spanish (.gov), expanded',
  tags: ['!dev', '!test'],
  parameters: expandedParams,
  render: () => banner({ prefix: 'lab-es-expanded', ...spanishContent, expanded: true }),
};

export const AllVariants = {
  name: 'All Variants',
  tags: ['!dev', '!test'],
  // `accordion` alone, so the two expanded blocks stay open — see the
  // `banner.init()` note in the header comment.
  parameters: expandedParams,
  render: () => stack(allVariantBlocks('banner')),
};

// --- Palette accessibility tests ---
//
// `labPaletteRender` rather than `paletteRender`: every copy carries
// `id` / `aria-controls` / `aria-labelledby`, so the six palettes need
// six id namespaces. The banner is pinned to the white palette by the
// surface bridge in `base/_palettes.scss`, so these six should render
// near-identically — that sameness is the expected result, not a
// rendering failure.

export const PaletteA11y = {
  name: 'Palette a11y',
  tags: ['!dev', '!test'],
  parameters: { ...labPaletteParams, uswds: ['accordion'] },
  render: labPaletteRender((palette) => stack(allVariantBlocks(palette))),
};

export const PaletteA11yHover = {
  name: 'Palette a11y [hover]',
  tags: ['!dev', '!test'],
  parameters: { ...labPaletteHoverParams, uswds: ['accordion'] },
  render: labPaletteRender((palette) => stack(allVariantBlocks(`hover-${palette}`))),
};
