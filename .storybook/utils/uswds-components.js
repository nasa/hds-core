// ============================================================
// USWDS component setup for Storybook
// @nasa-hds/core
// ============================================================
// Storybook-only. Not shipped to consumers.
//
// Storybook runs one copy of the USWDS JavaScript: this module's import
// of `@uswds/uswds/js`. Do not also load `uswds.min.js` in
// preview-head.html. That bundle is a second, separate copy, and the
// two don't share state: a handler from one copy reads values that only
// the other copy's `init()` set. The header's Menu button then reads
// `navigation.focusTrap` from the wrong copy and throws on null.
//
// A real page loads USWDS once, and on DOMContentLoaded each component's
// `on(document.body)` runs `init()` and attaches delegated listeners.
// `startUswds()` does the same, from preview.js. Stories render after
// that, so the listeners reach them but `init()` never does, and
// `initUswdsComponents()` runs only `init()` for the components a story
// lists. Re-attaching the listeners would fire every handler twice.
//
// A story opts in with `parameters: { uswds: ['comboBox'] }`. Names are
// the keys of the USWDS component index (`uswdsComponentNames`).
// ============================================================

import components from '@uswds/uswds/js';

/** Component keys accepted in `parameters.uswds`. */
export const uswdsComponentNames = Object.keys(components);

/**
 * Start USWDS once for the page, as its own `start.js` does: run
 * `on(document.body)` for every component, then set the flag that
 * `uswds-init.min.js` waits for before it removes `usa-js-loading`.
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
 * Modal's `init()` moves each modal into a wrapper on `document.body`,
 * outside the story, and leaves a placeholder where the modal was. When
 * Storybook replaces a story, the placeholder goes but the wrapper
 * stays. Remove those wrappers, and if none of the remaining modals is
 * open, undo the page state an open modal leaves behind: the body
 * classes and padding, the `aria-hidden` on the rest of the page, and
 * the focus trap's keydown listener on `document.body`.
 *
 * Runs on every story render, not only modal stories, because the next
 * story usually has no modal.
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
