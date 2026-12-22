// ============================================================
// USWDS component setup for Storybook
// @nasa-hds/core
// ============================================================
// Storybook-only. Not shipped to consumers.
//
// Storybook's only copy of the USWDS JavaScript. `startUswds()`, called
// from preview.js, does what USWDS's own start script does on a real
// page: each component's `on(document.body)` runs `init()` and attaches
// delegated listeners. Don't also load `uswds.min.js`. It would be a
// second copy with its own state, and a handler from one copy would read
// values only the other's `init()` set, such as the header menu's focus
// trap.
//
// Stories render later, so the listeners reach them but `init()` doesn't.
// `initUswdsComponents()` runs only `init()`, for the components a story
// lists in `parameters.uswds`; running `on()` again would attach every
// handler twice.
// ============================================================

import components from '@uswds/uswds/js';

/** Component keys accepted in `parameters.uswds`. */
export const uswdsComponentNames = Object.keys(components);

/**
 * Start USWDS once for the page. Also sets the flag `uswds-init.min.js`
 * waits for before it removes `usa-js-loading`.
 */
export function startUswds() {
  if (window.uswdsPresent) return;
  window.uswdsPresent = true;

  const start = () => {
    Object.values(components).forEach((component) => component.on(document.body));
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
}

/**
 * Modal's `init()` moves each modal into a wrapper on `document.body` and
 * leaves a placeholder where it was. When Storybook replaces a story the
 * placeholder goes but the wrapper stays, so remove wrappers that have
 * lost their placeholder. If no modal is still open, also undo what an
 * open one leaves behind: body classes and padding, `aria-hidden` on the
 * rest of the page, and the focus trap.
 *
 * Runs on every story render, since the story after a modal usually has none.
 */
export function cleanUpStaleModals() {
  document.querySelectorAll('.usa-modal-wrapper').forEach((wrapper) => {
    const placeholder = document.querySelector(`[data-placeholder-for="${CSS.escape(wrapper.id)}"]`);
    if (!placeholder) wrapper.remove();
  });

  if (document.querySelector('.usa-modal-wrapper.is-visible')) return;

  components.modal.focusTrap?.update(false);

  const { body } = document;
  if (body.classList.contains('usa-js-modal--active')) {
    body.classList.remove('usa-js-modal--active');
    body.style.removeProperty('padding-right');
  }
  body.classList.remove('usa-js-no-click');

  document.querySelectorAll('[data-modal-hidden]').forEach((el) => {
    el.removeAttribute('data-modal-hidden');
    el.removeAttribute('aria-hidden');
  });
}

/**
 * Run `init()` for the named components inside `root`.
 *
 * Scope it to one story's canvas. Some inits rewrite markup without
 * checking whether they already ran, so a second pass over the same
 * DOM nests it (a tooltip wrapped twice). Unknown names warn rather
 * than throw, so a typo doesn't blank the story.
 *
 * @param {string[]} names Component keys, e.g. `['comboBox', 'modal']`
 * @param {HTMLElement} [root=document.body]
 */
export default function initUswdsComponents(names, root) {
  const scope = root || document.body;

  names
    .filter((name) => !components[name])
    .forEach((name) => {
      console.warn(
        `initUswdsComponents: unknown USWDS component "${name}". ` +
          `Expected one of: ${uswdsComponentNames.join(', ')}.`,
      );
    });

  // Use USWDS's own order, as a real page does: `dateRangePicker`
  // throws unless `datePicker` has already run.
  uswdsComponentNames.forEach((name) => {
    if (!names.includes(name)) return;
    const component = components[name];

    // Some components (button, skipnav, password) have no init.
    if (typeof component.init !== 'function') return;

    try {
      component.init(scope);
    } catch (error) {
      console.warn(`initUswdsComponents: "${name}" failed to initialize.`, error);
    }
  });
}
