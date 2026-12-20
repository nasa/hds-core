/**
 * Sections of the Design Tokens page, in display order. Each `category`
 * is a label from tokenCategory() in .config/sd.config.js. <TokenIndex>
 * renders them, and scripts/generate-llms.mjs expands <TokenIndex /> from
 * the same list, so the page and its Markdown export cannot drift.
 * A listed category with no tokens yet (motion, before it ships) is skipped.
 */
export const TOKEN_SECTIONS = [
  { category: 'Colors', title: 'Colors' },
  { category: 'Spacing', title: 'Spacing' },
  { category: 'Layout', title: 'Layout' },
  { category: 'Border Widths', title: 'Border widths' },
  { category: 'Border Radius', title: 'Border radius' },
  { category: 'Focus', title: 'Focus' },
  { category: 'Font Families', title: 'Font families' },
  { category: 'Font Sizes', title: 'Font sizes' },
  { category: 'Font Weights', title: 'Font weights' },
  { category: 'Line Heights', title: 'Line heights' },
  { category: 'Letter Spacing', title: 'Letter spacing' },
  { category: 'Motion Easing', title: 'Motion easing' },
  { category: 'Motion Duration', title: 'Motion duration' },
];

export const sectionId = (category) => `tokens-${category.toLowerCase().replace(/\s+/g, '-')}`;
