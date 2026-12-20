// ============================================================
// USWDS component setup for Storybook
// @nasa-hds/core
// ============================================================
// Storybook-only. Not shipped to consumers.
//
// `uswds.min.js` does two things on page load: it attaches delegated
// listeners to `document.body`, and runs each component's `init()` to
// build its extra markup (combo box lists, date picker calendars, file
// input drop zones). Stories render after page load, so the listeners
// reach them but `init()` never does. This runs only `init()`;
// re-attaching the listeners would fire every handler twice.
//
// A story opts in with `parameters: { uswds: ['comboBox'] }`. Names are
// the keys of the USWDS component index (`uswdsComponentNames`).
// ============================================================

import components from '@uswds/uswds/js';

/** Component keys accepted in `parameters.uswds`. */
export const uswdsComponentNames = Object.keys(components);

/**
 * Modal's `init()` moves each modal into a wrapper on `document.body`,
 * outside the story, so wrappers outlive the story that made them.
 * Remove them, and undo the page state an open modal leaves behind.
 */
function cleanUpStaleModals(root) {
  document.querySelectorAll('.usa-modal-wrapper').forEach((wrapper) => {
    if (!root.contains(wrapper)) wrapper.remove();
  });

  document.body.classList.remove('usa-js-modal--active', 'usa-js-no-click');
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

  if (names.includes('modal')) cleanUpStaleModals(scope);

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
