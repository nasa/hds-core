// ============================================================
// Summary Box — unstyled USWDS baseline (lab)
// @nasa-hds/core
//
// HDS styling: none. `base/_component-properties.scss` defines
// `--hds-summary-border-radius` and `--hds-summary-border-width`, but
// nothing applies them to `.usa-summary-box`.
//
// USWDS docs:   https://designsystem.digital.gov/components/summary-box/
// USWDS styles: packages/usa-summary-box/src/styles/_usa-summary-box.scss
// USWDS JS:     none
//
// Findings: docs/UNSTYLED-USWDS-INVENTORY.md → "Summary Box".
// Hidden from the sidebar and from Vitest; see stories/lab/README.md.
// ============================================================

import { block, labParams, labPaletteHoverParams, labPaletteParams, labPaletteRender, stack } from './labHelpers';

export default {
  title: 'Components/Summary Box',
  parameters: labParams,
};

// --- Helpers ---

/**
 * List items for the "list of links" variant. Plain strings (not
 * objects with a `label` key) per docs/DOCUMENTATION.md → "Parser
 * safety for object arrays" — hoisted to module scope either way.
 */
const europaClipperFacts = [
  `Launched in October 2024 aboard a Falcon Heavy from Kennedy Space Center.`,
  `Uses gravity assists at Mars (2025) and Earth (2026) to reach Jupiter in 2030.`,
  `Track the spacecraft in real time with NASA's <a class="usa-summary-box__link" href="#">Eyes on the Solar System</a>.`,
  `Browse raw instrument readings in the <a class="usa-summary-box__link" href="#">Planetary Data System</a> Europa Clipper collection.`,
  `Read mission updates on the <a class="usa-summary-box__link" href="#">Europa Clipper mission blog</a>.`,
];

const artemisBody = `Artemis II will send four astronauts around the Moon and back, testing Orion's life-support and navigation systems with a crew aboard for the first time.`;

/**
 * @param {object} options
 * @param {string} options.prefix  Unique id prefix — see "Unique IDs" in
 *   the lab story spec. Every copy needs its own `heading`/`aria-labelledby`
 *   pair so stacked palette copies don't collide.
 * @param {string} options.heading Summary box heading text
 * @param {string[]|null} options.items Renders a `.usa-list` of these
 *   (already-marked-up) list items when given
 * @param {string} options.body   Plain paragraph copy, used when `items`
 *   is not given
 */
const summaryBox = ({ prefix = 'summary', heading = 'Europa Clipper — key facts', items = null, body = '' } = {}) => {
  const headingId = `${prefix}-heading`;
  const content = items
    ? `<ul class="usa-list">${items.map((item) => `<li>${item}</li>`).join('')}</ul>`
    : `<p>${body}</p>`;

  return `
    <div class="usa-summary-box" role="region" aria-labelledby="${headingId}">
      <div class="usa-summary-box__body">
        <h4 class="usa-summary-box__heading" id="${headingId}">${heading}</h4>
        <div class="usa-summary-box__text">
          ${content}
        </div>
      </div>
    </div>`;
};

/**
 * Summary box embedded mid-article inside `.usa-prose`, matching the
 * USWDS docs' own guidance for the component ("surface critical details
 * from a longer article"). This is the placement where `.usa-prose`
 * overrides the link color; see the inventory entry.
 */
const inProse = ({ prefix = 'prose' } = {}) => `
  <div class="usa-prose">
    <p>
      Perseverance has spent more than three years exploring Jezero Crater,
      drilling rock cores that will eventually return to Earth aboard a
      future sample-return mission.
    </p>
    ${summaryBox({
      prefix,
      heading: 'Perseverance rover — public data',
      items: [
        `Browse raw camera images in the <a class="usa-summary-box__link" href="#">Mars 2020 raw images archive</a>.`,
        `Review surface weather logs from the <a class="usa-summary-box__link" href="#">Mars Environmental Dynamics Analyzer</a> instrument.`,
      ],
    })}
    <p>
      Each cached sample is documented in the mission's public log so that
      its collection site can be matched to orbital imagery years later.
    </p>
  </div>`;

const headingArgTypes = {
  heading: { control: 'text', name: 'Heading' },
};

// --- Variants ---

export const Default = {
  name: 'Default (list of links)',
  tags: ['!dev', '!test'],
  args: {
    heading: 'Europa Clipper — key facts',
  },
  argTypes: headingArgTypes,
  render: (args = {}) =>
    summaryBox({
      prefix: 'default',
      heading: args.heading,
      items: europaClipperFacts,
    }),
};

export const HeadingAndText = {
  name: 'Heading and text only',
  tags: ['!dev', '!test'],
  args: {
    heading: 'Artemis II — quick facts',
    body: artemisBody,
  },
  argTypes: {
    ...headingArgTypes,
    body: { control: 'text', name: 'Body copy' },
  },
  render: (args = {}) =>
    summaryBox({
      prefix: 'heading-and-text',
      heading: args.heading,
      body: args.body,
    }),
};

export const WithinProse = {
  name: 'Within .usa-prose',
  tags: ['!dev', '!test'],
  render: () => inProse({ prefix: 'within-prose' }),
};

export const AllVariants = {
  name: 'All Variants',
  tags: ['!dev', '!test'],
  render: (args = {}) =>
    stack([
      block(
        'List of links',
        summaryBox({
          prefix: 'summary-box-list',
          heading: args.heading || 'Europa Clipper — key facts',
          items: europaClipperFacts,
        }),
      ),
      block(
        'Heading and text only',
        summaryBox({
          prefix: 'summary-box-text',
          heading: 'Artemis II — quick facts',
          body: artemisBody,
        }),
      ),
      block('Within .usa-prose', inProse({ prefix: 'summary-box-prose' })),
    ]),
};

// --- Palette accessibility tests ---

export const PaletteA11y = {
  name: 'Palette a11y',
  tags: ['!dev', '!test'],
  parameters: labPaletteParams,
  render: labPaletteRender((palette) =>
    stack([
      block(
        'List of links',
        summaryBox({
          prefix: `${palette}-list`,
          heading: 'Europa Clipper — key facts',
          items: europaClipperFacts,
        }),
      ),
      block(
        'Heading and text only',
        summaryBox({
          prefix: `${palette}-text`,
          heading: 'Artemis II — quick facts',
          body: artemisBody,
        }),
      ),
      block('Within .usa-prose', inProse({ prefix: `${palette}-prose` })),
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
        'List of links',
        summaryBox({
          prefix: `${palette}-hover-list`,
          heading: 'Europa Clipper — key facts',
          items: europaClipperFacts,
        }),
      ),
      block(
        'Heading and text only',
        summaryBox({
          prefix: `${palette}-hover-text`,
          heading: 'Artemis II — quick facts',
          body: artemisBody,
        }),
      ),
      block('Within .usa-prose', inProse({ prefix: `${palette}-hover-prose` })),
    ]),
  ),
};
