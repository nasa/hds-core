/**
 * class-status.mjs
 *
 * Facts about shipped classes that neither the compiled CSS nor the public API
 * snapshot can express. The class inventory reads them so agents can tell an
 * HDS-only class from a USWDS one, and a deprecated name from its replacement.
 * scripts/lib/__tests__/class-status.test.js keeps them honest.
 *
 * See docs/COMPONENTS.md, "Class naming" and "Rename a class".
 */

/**
 * Renamed classes still shipped as aliases of their replacement. Delete an
 * entry when the old name is removed from the CSS.
 * @type {Record<string, {use: string, removedIn: string, note?: string}>}
 */
export const DEPRECATED = {
  'hds-btn--primary': {
    use: 'hds-btn-primary-arrow',
    removedIn: '1.0.0',
    note: 'for external links, use `.hds-btn-primary-arrow--external` instead of `.usa-link--external`',
  },
  'hds-btn--primary--xs': { use: 'hds-btn-primary-arrow--xs', removedIn: '1.0.0' },
  'hds-btn--primary--sm': { use: 'hds-btn-primary-arrow--sm', removedIn: '1.0.0' },
  'hds-btn--primary--lg': { use: 'hds-btn-primary-arrow--lg', removedIn: '1.0.0' },
  'hds-btn--primary--xl': { use: 'hds-btn-primary-arrow--xl', removedIn: '1.0.0' },
  'hds-btn--primary--2xl': { use: 'hds-btn-primary-arrow--2xl', removedIn: '1.0.0' },
  'hds-link--internal': { use: 'usa-link--internal', removedIn: '1.0.0' },
  'hds-pagination__simplified-btn': { use: 'usa-pagination__simplified-btn', removedIn: '1.0.0' },
  'hds-pagination__simplified-text': { use: 'usa-pagination__simplified-text', removedIn: '1.0.0' },
  'hds-icon': {
    use: 'usa-icon',
    removedIn: '1.0.0',
    note: 'containers size both the same way, and `.usa-icon` is also `1em` on its own, where `.hds-icon` had no size',
  },
  'hds-glyph': { use: 'usa-icon', removedIn: '1.0.0' },
};

/**
 * usa- classes HDS invented inside a USWDS component's namespace (rules 1 and
 * 5). USWDS documents none of them, and each one's Guidance page says so.
 */
export const HDS_ONLY = [
  'usa-form-group--disabled',
  'usa-link--internal',
  'usa-list--horizontal',
  'usa-list--top-level',
  'usa-pagination__simplified-btn',
  'usa-pagination__simplified-text',
];

/**
 * usa- classes HDS styles that USWDS defines in its JavaScript or templates
 * rather than in its CSS. A CSS lookup alone would misreport them as HDS-only.
 */
export const USWDS_RUNTIME = ['usa-in-page-nav__link', 'usa-pagination__link-text'];
