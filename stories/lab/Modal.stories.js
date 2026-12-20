// ============================================================
// Modal — unstyled USWDS baseline (lab)
// @nasa-hds/core
//
// HDS styling: none.
//
// USWDS docs:   https://designsystem.digital.gov/components/modal/
// USWDS styles: packages/usa-modal/src/styles/_usa-modal.scss
// USWDS JS:     packages/usa-modal/src/index.js (required)
//
// `init()` moves each modal into a wrapper appended to `document.body`,
// outside the story canvas, and the open dialog exists only after a real
// click. Lab stories have no play functions, so these stories show the
// trigger buttons; the dialog itself is not in the canvas or a snapshot.
// `.storybook/utils/uswds-components.js` removes stale wrappers between
// renders.
//
// Findings: docs/UNSTYLED-USWDS-INVENTORY.md → "Modal".
// Hidden from the sidebar and from Vitest; see stories/lab/README.md.
// ============================================================

import { block, labParams, labPaletteHoverParams, labPaletteParams, labPaletteRender, stack } from './labHelpers';

export default {
  title: 'Components/Modal',
  parameters: {
    ...labParams,
    // Opts into the USWDS DOM enhancement decorator in preview.js.
    // See the header comment: this is what relocates `.usa-modal`
    // out of the canvas, not what shows it.
    uswds: ['modal'],
  },
};

// --- Helpers ---

const closeIcon = () =>
  `<svg class="usa-icon" aria-hidden="true" focusable="false" role="img"><use href="assets/img/sprite.svg#close"></use></svg>`;

/**
 * A modal trigger plus its authored (pre-relocation) `.usa-modal`
 * markup. `init()` moves the `.usa-modal` element to `document.body`
 * on render, so nothing after the trigger button is visible in the
 * canvas — see the header comment. The markup is still written in
 * full because `id` / `aria-labelledby` / `aria-describedby` /
 * `aria-controls` wiring has to be correct for the relocated dialog to
 * be the right one, even though that dialog cannot be inspected here.
 *
 * @param {object} options
 * @param {string} options.prefix      Unique id root — required so six
 *   stacked palette copies don't collide and wire every trigger to the
 *   first modal in the document (see stories/lab/labHelpers.js).
 * @param {string} options.triggerText Trigger button label
 * @param {string} options.heading     Modal heading text
 * @param {string} options.description Modal description paragraph
 * @param {string} options.modalClass  Extra `.usa-modal` modifier classes
 * @param {boolean} options.forceAction Adds `data-force-action` and
 *   drops the `usa-modal__close` icon button, per USWDS docs guidance
 *   for forced-action modals.
 * @param {string} options.confirmText Primary footer button label
 * @param {string} options.cancelText  Secondary (unstyled) footer button label
 */
const modal = ({
  prefix = 'modal',
  triggerText = 'Open modal',
  heading = 'End the current spacewalk?',
  description = 'Telemetry shows suit consumables below the planned margin. This cannot be undone once confirmed.',
  modalClass = '',
  forceAction = false,
  confirmText = 'End spacewalk',
  cancelText = 'Continue spacewalk',
} = {}) => {
  const modalId = `${prefix}-modal`;
  const headingId = `${prefix}-heading`;
  const descId = `${prefix}-desc`;

  return `
  <div>
    <button type="button" class="usa-button" aria-controls="${modalId}" data-open-modal>${triggerText}</button>
    <div
      class="usa-modal ${modalClass}"
      id="${modalId}"
      aria-labelledby="${headingId}"
      aria-describedby="${descId}"
      ${forceAction ? 'data-force-action' : ''}
    >
      <div class="usa-modal__content">
        <div class="usa-modal__main">
          <h2 class="usa-modal__heading" id="${headingId}">${heading}</h2>
          <div class="usa-prose">
            <p id="${descId}">${description}</p>
          </div>
          <div class="usa-modal__footer">
            <ul class="usa-button-group">
              <li class="usa-button-group__item">
                <button type="button" class="usa-button" data-close-modal>${confirmText}</button>
              </li>
              <li class="usa-button-group__item">
                <button type="button" class="usa-button usa-button--unstyled padding-105 text-center" data-close-modal>${cancelText}</button>
              </li>
            </ul>
          </div>
        </div>
        ${
          forceAction
            ? ''
            : `<button type="button" class="usa-button usa-modal__close" aria-label="Close this window" data-close-modal>${closeIcon()}</button>`
        }
      </div>
    </div>
  </div>`;
};

const triggerArgTypes = {
  triggerText: { control: 'text', name: 'Trigger label' },
  heading: { control: 'text', name: 'Modal heading' },
  description: { control: 'text', name: 'Modal description' },
};

// --- Variants ---

export const Default = {
  name: 'Default',
  tags: ['!dev', '!test'],
  args: {
    triggerText: 'Open default modal',
    heading: 'End the current spacewalk?',
    description: 'Telemetry shows suit consumables below the planned margin. This cannot be undone once confirmed.',
  },
  argTypes: triggerArgTypes,
  render: (args = {}) => modal({ ...args, prefix: 'default' }),
};

export const Large = {
  name: 'Large (usa-modal--lg)',
  tags: ['!dev', '!test'],
  args: {
    triggerText: 'Open large modal',
    heading: 'Review the full mission timeline',
    description:
      'This timeline covers every phase of the Artemis II flight, from launch through splashdown. Review each milestone before confirming the schedule.',
  },
  argTypes: triggerArgTypes,
  render: (args = {}) => modal({ ...args, prefix: 'large', modalClass: 'usa-modal--lg' }),
};

export const ForcedAction = {
  name: 'Forced action (data-force-action)',
  tags: ['!dev', '!test'],
  render: () =>
    modal({
      prefix: 'forced',
      triggerText: 'Open forced-action modal',
      heading: 'Your session will end soon',
      description:
        "You've been inactive for too long. Choose to stay signed in or sign out. Otherwise you'll be signed out automatically in 5 minutes.",
      forceAction: true,
      confirmText: 'Yes, stay signed in',
      cancelText: 'Sign out',
    }),
};

export const AllVariants = {
  name: 'All Variants',
  tags: ['!dev', '!test'],
  render: () =>
    stack([
      block('Default', modal({ prefix: 'modal-default' })),
      block('Large (usa-modal--lg)', modal({ prefix: 'modal-large', modalClass: 'usa-modal--lg' })),
      block(
        'Forced action (data-force-action)',
        modal({
          prefix: 'modal-forced',
          triggerText: 'Open forced-action modal',
          heading: 'Your session will end soon',
          description:
            "You've been inactive for too long. Choose to stay signed in or sign out. Otherwise you'll be signed out automatically in 5 minutes.",
          forceAction: true,
          confirmText: 'Yes, stay signed in',
          cancelText: 'Sign out',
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
      block('Default', modal({ prefix: `${palette}-default` })),
      block('Large (usa-modal--lg)', modal({ prefix: `${palette}-large`, modalClass: 'usa-modal--lg' })),
      block(
        'Forced action (data-force-action)',
        modal({
          prefix: `${palette}-forced`,
          triggerText: 'Open forced-action modal',
          forceAction: true,
          confirmText: 'Yes, stay signed in',
          cancelText: 'Sign out',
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
      block('Default', modal({ prefix: `${palette}-hover-default` })),
      block('Large (usa-modal--lg)', modal({ prefix: `${palette}-hover-large`, modalClass: 'usa-modal--lg' })),
      block(
        'Forced action (data-force-action)',
        modal({
          prefix: `${palette}-hover-forced`,
          triggerText: 'Open forced-action modal',
          forceAction: true,
          confirmText: 'Yes, stay signed in',
          cancelText: 'Sign out',
        }),
      ),
    ]),
  ),
};
