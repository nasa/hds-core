# Select: findings and plan

Working document. It can be carried out in one thread or split into issues (§8). Once the work is done, the lasting conclusions belong in the `components/_form.scss` header and `stories/components/Select.mdx`, and this file can be deleted.

- **First analysis:** 2026-10-03, against `main` at `9ccf235`. All nine Figma nodes were viewed, and fixes were prototyped against the compiled CSS.
- **This revision:** 2026-12-20, against `main` at `b1c48d6` (v0.11.0, USWDS 3.14.0). It re-checks every platform feature the plan relies on and adds §4: the routes that could replace the USWDS combo box JavaScript.
- **Revision method:**
  - **Support data:** MDN `@mdn/browser-compat-data` 8.1.14 (dated 2026-12-17) and the `web-features` Baseline data. Primary sources: WebKit's Safari 27.0 and 27.2 posts, Chrome Platform Status, blink-dev intents, and Open UI explainers.
  - **Live prototypes:** no-JavaScript prototypes run in Chrome for Testing 158, both with and without `--enable-experimental-web-platform-features`.
  - **USWDS:** `develop` re-read on 2026-12-20.

## 1. Where things stand

Nothing from the October plan has started, and no issues have been filed. `_form.scss` still says "Chevron icon: deferred", and `Select.mdx` still calls the combo box "deferred to a future phase".

Re-measured on a fresh build of `main`:

- **G1, a WCAG 1.4.11 failure, ships in v0.11.0.** The USWDS `unfold_more` chevron is a black image, so it disappears on the dark, black and blue palettes, where the field background is black.
- **G4 still reproduces.** On midtone, dark and black, the hover border is the same colour as the resting border.
- **G10 still applies.** No forced-colors rule touches `.usa-select`. The forced-colors fixes since October (#259, #364) covered checkboxes, radios, arrows and blockquote only.

### What changed since October

| October claim | Now | Notes |
| --- | --- | --- |
| Anchor positioning is Baseline (January 2026) | ⚠️ Narrower | The core properties the plan uses (`anchor-name`, `anchor-size()`, `position-try-fallbacks`) work in Chrome 125, Safari 26 and Firefox 147. The full feature reached Baseline only on 2026-12-08 (Chrome 157, Firefox 162, Safari 27). Stick to the core properties. |
| `base-select` covers `<select multiple>` in Chromium 145 | ⚠️ Half true | The in-page list (`multiple` or `size` > 1) shipped in Chrome 145. The multiple _dropdown_ (`multiple size=1`) has not: its Intent to Ship (December 2026) has two conditional approvals and no milestone. Safari has neither. |
| Safari 27 shipped customizable select | ✅ Still true | Released 2026-09-17. Safari 27.2 (2026-10-26) changed the default `::picker-icon` glyph and the button's UA styles, and added a WebKit-only `::field-content`. |
| Firefox is behind a flag | ✅ Still true | Firefox 149+ needs `dom.select.customizable_select.enabled` and `layout.css.appearance-base.enabled`. Firefox for Android has no support. No release has turned it on. |
| UA defaults for customizable select are settled | ❌ New finding | Chromium's "Updated UA styles for customizable select" (CSSWG issue 14256) and Safari 27.2 both changed the defaults after shipping. HDS must set every visible property itself, and snapshots may move when browsers update. |
| No native way to filter a select | ⚠️ Changing | Open UI's Filterable Select and Chromium's Customizable combobox both filter with no author JavaScript. Both work behind a flag in Chrome 158 (verified, §4). Neither has a ship date. |
| "About 72% global usage" for `base-select` | Removed | Not re-verified. The support table in §3 is the authority. |

## 2. What USWDS does with selects

Re-checked against USWDS `develop` on 2026-12-20. Nothing has changed since October.

- `packages/usa-select` is CSS only: `appearance: none`, an `unfold_more` background image at `right units(1)`, and `padding-right: units(4)`. USWDS has no use of `base-select`, `::picker`, popover or anchor positioning anywhere. HDS would be ahead of upstream, so the enhancement must not depend on USWDS following.
- The only USWDS script that touches a `<select>` is `usa-combo-box` (`usa-time-picker` is a combo box). It hides the select and builds an `<input>` plus a `<ul role="listbox">` in its place. It is single-select only: there is no `multiple` handling, and USWDS has never shipped a multi-select ([#151](https://github.com/uswds/uswds/issues/151), open since 2015).
- HDS already redistributes the combo box with these open USWDS bugs:
  - Visual bugs, which a restyle can fix: [#3978](https://github.com/uswds/uswds/issues/3978) (no error styling) and [#6424](https://github.com/uswds/uswds/issues/6424) (wrong clear-button focus outline).
  - Behaviour bugs, which live in USWDS JavaScript: [#5905](https://github.com/uswds/uswds/issues/5905) (verbose screen-reader announcements), [#5787](https://github.com/uswds/uswds/issues/5787) (iOS keyboard not dismissed after choosing) and [#6193](https://github.com/uswds/uswds/issues/6193) (list rebuilt on every open).
  - Earlier select issues: [#6245](https://github.com/uswds/uswds/issues/6245) (option panel differs between Windows and macOS, which `base-select` removes) and [#6605](https://github.com/uswds/uswds/issues/6605) (padding overlaps containers).

## 3. Platform support, December 2026

Source: browser-compat-data 8.1.14 and web-features, unless noted. "Flag" means the feature exists but is off by default.

### Used by the plan

| Feature | Chrome / Edge | Safari (macOS, iOS) | Firefox | Baseline | Used in |
| --- | --- | --- | --- | --- | --- |
| `appearance: base-select`, single dropdown | 135 | 27 | 149 flag; Android no | No | §5.2, §5.3 |
| `::picker(select)` | 135 | 27 | No | No | §5.2, §5.3 |
| `::picker-icon`, `::checkmark` | 133 | 27 | No | No | §5.2 |
| `:open` | 133 | 26.5 | 136 | All three engines | §5.2, §5.3 |
| `<selectedcontent>` | 135 | 27 | No | No | Not used: markup stays unchanged |
| `::field-content` | No | 27.2 | No | Experimental | Do not use |
| `base-select` on in-page list (`multiple`, `size` > 1) | 145 | No | No | No | §5.4, option B |
| `base-select` on multiple dropdown (`multiple size=1`) | Intent to Ship, no milestone | No | 149 flag | No | §5.4, option B |
| Anchor positioning, core properties | 125 | 26 | 147 | Full feature: 2026-12-08 | §5.4 panel |
| Popover attribute | 114 | 17 (iOS 18.3) | 125 | 2025-01-27 | §5.4 panel |
| Invoker commands (`commandfor`) | 135 | 26.2 | 144 | 2025-12-12 | Optional; `popovertarget` is enough |
| `field-sizing: content` | 123 | 26.2 | 152 | 2026-06-16 | §5.3 fallback |
| `:has()` | 105 | 15.4 | 121 | Widely available | §5.1 placeholder colour |
| `@starting-style`, `transition-behavior` | 117 | 17.4–17.5 | 129 (partial) | 2024-08 | §5.2 open fade |
| `:user-invalid` | 119 | 16.5 | 88 | Widely available | Optional, §4 |

A browser that does not recognise `base-select` ignores the declaration and renders today's styled native select. The fallback is the current control, not a broken one.

### Candidates for replacing combo box JavaScript (§4)

| Feature | Chrome / Edge | Safari | Firefox | Status |
| --- | --- | --- | --- | --- |
| Open UI [Filterable Select](https://open-ui.org/components/filterable-select.explainer/) (`<input filter>`, `option:filtered`, `:active-option`) | Flag only (verified in 158) | No | No | Proposal. W3C TAG review opened 2026-08-12. Needs an HTML parser change ("Allow input in select"), also only proposed. |
| Chromium [Customizable combobox](https://open-ui.org/components/combobox.explainer/) (`<input list>` + `<datalist>` with `appearance: base`) | Flag only (verified in 158) | No | No | Intent to Prototype, October 2025. No milestone. |
| `<datalist>` (native, unstyled) | Yes | Yes | Desktop only | Not Baseline. On Firefox for Android the list never appears ([bug 1535985](https://bugzil.la/1535985)). |
| `HTMLSelectElement.showPicker()` | 121 | Flag (macOS), no (iOS) | 122 | Needs script anyway. |
| Interest invokers (`interestfor`) | 142+ | No | No | Not relevant: hover and focus previews only. |

### Still unverified: needs real devices before shipping §5.2

- Whether iOS 27 Safari and Chrome for Android draw the author-styled picker or keep the native sheet under `base-select`. The WebKit release posts do not say, and browser-compat-data only lists `safari_ios: 27`.
- VoiceOver, NVDA and JAWS announcements. No published screen-reader test results exist yet. In Chrome 158 the accessibility tree keeps native semantics: `combobox` with `option` children, and the `selected` state.
- Firefox with both prefs turned on.

## 4. Can platform features replace the combo box JavaScript?

The three USWDS behaviour bugs (#5905, #5787, #6193) all come from the combo box script, which replaces the native `<select>` with an `<input>` and a hand-built listbox. HDS does not author JavaScript, so it cannot fix them, but it can steer authors away from them. The routes tested on 2026-12-20, with no author script in any of them:

| Route | Works today? | Result in Chrome 158 | Verdict |
| --- | --- | --- | --- |
| **A. Plain select + `base-select` + type-to-jump** | Yes: Chrome, Edge, Safari 27. Other browsers get the native select. | Typing "k" jumped to Kennedy. The tree is native `combobox` and `option`. | **Recommended now** for lists people know by name (centers, states, missions), well past the 7-option threshold. There is no text field, so iOS has no keyboard to leave open (#5787), and nothing is rebuilt or re-announced (#6193, #5905). |
| **B. Filterable Select** (`<input filter=id>` + `<select size=4>`) | Flag only | "g" left Armstrong, Goddard and Glenn (matches anywhere in the label). A keyboard choice set `value` while focus stayed in the input. | **Watch.** It is the real replacement for searchable single-select. Possible later: `@supports selector(option:filtered)` hides the filter input where it is unsupported, leaving a plain list. Untested. |
| **C. Customizable combobox** (`<input list>` + `<datalist>`, `appearance: base`) | Flag only | "arm" left Armstrong, and Enter filled the input. | **Watch.** Allows free text, so it suits search fields, not a constrained choice. |
| **D. Native `<datalist>`** | All desktop browsers | Filters natively but can't be styled. | **Not recommended.** It allows free text, can't be themed, and shows no list on Firefox for Android. |
| **E. USWDS combo box** (status quo) | Yes, with its script | n/a | **Keep** for very long lists (about 50+) where filtering really matters, until B ships. A restyle (§5.5) fixes the visual bugs. Document the behaviour bugs on the Guidance page and report them upstream. |

For multiple choice, no route needs script:

- **Popover panel of `.usa-checkbox` items** (§5.4, option A) uses only features that are now Baseline. It is the only multiselect that works the same in every engine.
- **`<select multiple>` with `base-select`** (option B) is Chromium-only for the in-page list. The dropdown form is still waiting on its Intent to Ship. Revisit once Safari ships either.

Smaller wins with no script:

- **`:user-invalid`** (widely available) could show the select error state for `required` fields after the user interacts. HDS errors are server-rendered with `.usa-input--error`, so this is an optional addition, not a replacement.
- **Recommended guidance change:** narrow the combo box recommendation in `Select.mdx` to "only when people need to filter a very long list", and point everything else at route A.

## 5. Findings and specs by surface

Every value an implementer needs is written out here, so no step requires access to the HDS Figma file. Figma node IDs are listed at the end for maintainers.

### 5.1 Select field: every browser (fixes the WCAG 1.4.11 failure)

Prototyped in October on all six palettes with `base-select` turned off.

- **Chevron:** the existing `hds-icons/arrow-chevron-down.svg`, a 10px glyph centred in a 20px box, 16px from the right edge. `padding-right: 46px` (16 + 20 + 10 gap) replaces today's 48px.
- **Why not the accordion, link or error pattern:** those components colour an icon with `mask-image` plus `background-color: var(--hds-palette-*)` on a pseudo-element. A classic `appearance: none` select renders no pseudo-elements, so its only paint surface is its own `background-image`. An SVG used as an image cannot read CSS variables, so its colour has to be baked in.
- **Fallback colour, two options (a maintainer decision, §8):**
  - **Per palette:** a private `--_hds-select-icon` property whose _value is the image_ (`url("data:…fill='%232E2E32'…")`), set once in `_scheme-light` (Carbon 80) and `_scheme-dark` (Carbon 20) in `base/_palettes.scss`. This matches `--hds-palette-control-text`. The public API extractor records only `--hds-*` declarations, so `--_` is not a public commitment. The disabled state needs one more image pair (Carbon 40 and Carbon 60).
  - **Single colour:** one Carbon 50 `#77777A` chevron. It is 4.5:1 on white and 4.7:1 on black, so it passes 3:1 on every palette. Simpler, but lighter than the design.
  - Chevrons drawn with gradients were tried and rejected: they don't match the icon.
- **Forced colors:** restore `padding-right: 16px` (G10).
- **Placeholder:** `.usa-select:has(option[value='']:checked)` colours the "- Select -" prompt `--hds-palette-disabled`. The label stays outside the field, as `Select.mdx` requires.

### 5.2 Select field: enhancement with `base-select`

Wrapped in `@supports (appearance: base-select)`, with markup unchanged (no `<button>` or `<selectedcontent>` children). Because UA defaults are still moving (§1), set every property below explicitly.

- **Closed field:** `::picker-icon` _is_ a pseudo-element, so it uses the accordion pattern: `mask-image` of `arrow-chevron-down.svg` with `background-color: var(--hds-palette-control-text)`. It rotates 180° on `:open`. No baked colours are needed.
- **Panel (`::picker(select)`):**
  - **Surface:** palette background, no border or radius, `padding: 16px 0`, shadow `0 0 20px rgb(0 0 0 / 10%)`.
  - **Position and size:** opens 4px below the field. `inline-size: anchor-size(inline)`, `max-block-size: min(334px, 50dvh)`, and it scrolls. The UA's built-in position fallback flips it above the field when there's no room below.
- **Options:** Inter 14px/19px, letter-spacing −0.25px, `min-block-size: 32px`, `padding-inline: 24px`, vertically centred. Long options wrap rather than clip.
- **Selected option:** NASA Blue text on light palettes and NASA Blue Tint on dark ones (Blue on black is only 4.1:1). Add `::checkmark` with the HDS `check.svg` glyph, the one `.usa-checkbox` already uses (`$hds-checkbox-icon`). It gives the selection the non-colour indicator WCAG 1.4.1 needs.
- **Hover and keyboard focus (proposal, not in the design):** a Carbon 05 (light) or Carbon 90 (dark) row fill, plus the HDS dashed inset ring on `option:focus-visible` through the `hds-focus-ring` mixin. Options render the `::before` and `::after` pseudo-elements the mixin draws with.
- **Keyboard:** Enter, the arrow keys, Esc and type-to-jump all work natively.
- **Dark palettes:** the picker inherits `--hds-palette-*` from the select, so it themes for free. The panel edge on dark is tabled (§6).
- **Forced colors:** masked icons paint with `background-color`, which forced colors overrides. Without `background-color: CanvasText; forced-color-adjust: none` the chevron and checkmark vanish. The panel loses its shadow, so it needs a `1px solid CanvasText` border.
- **Motion:** a short opacity fade on open with `@starting-style` and `transition-behavior: allow-discrete`. If the motion-token work (`claude/hds-motion-tokens-wtybkz`) lands first, use its tokens rather than a literal duration. Leave reduced motion to `base/_reduced-motion.scss`; don't add a `prefers-reduced-motion` query in `_form.scss`.

### 5.3 Utility select (the NASA TV time-zone control)

It picks one value from a list, so it is a `<select class="usa-select--utility">` with a visually hidden label. It needs no JavaScript and no `role=button` trigger.

- **Closed, every browser:**
  - **Type:** Inter Bold, uppercase, 12px (`size('body', '3xs')`). The design says 11px, but HDS rounds 11px up to 12px everywhere: blockquote, list and the content-rules eyebrow. That precedent means no new token.
  - **Colour and icon:** Carbon 60 text with the `circle-down` icon, Carbon 90 on hover.
  - **Focus:** a 1px dashed `--hds-palette-focus` border.
  - **Sizing:** without `base-select` the field sizes to its widest option. `field-sizing: content` (Baseline since June 2026) fixes that; verify it in the real build.
- **Open, with `base-select`:** a 260px panel with items at `padding: 8px 24px`, wrapping. The selected item is blue, and the icon swaps to `circle-up` on `:open`.
- **Without `base-select`:** the operating system's list, like every other select today.

### 5.4 Multiselect

Net-new, so it takes the `hds-` prefix.

- **Option A, recommended:** `.hds-multiselect`, a trigger `<button popovertarget>` and a `[popover]` panel holding a `fieldset` of existing `.usa-checkbox` items. The panel sits under the trigger with anchor positioning and `position-try-fallbacks: flip-block`.
  - **Behaviour:** light dismiss, Esc and focus return to the trigger all work with no script. Browsers expose the expanded state on `popovertarget` invokers, so no `aria-expanded` is needed; confirm with a screen reader.
  - **Pattern:** this is the disclosure pattern, not a listbox. It needs its own Guidance page and an accessibility review. "Apply" versus live-update behaviour belongs to the adopter.
- **Option B, not yet:** `<select multiple>` with `base-select`. It keeps the `.usa-select` class (USWDS already styles `[multiple]`). It is Chromium-only today (§3), and its fallback is the native multi-select that `Select.mdx` tells authors to avoid.
- **Open design questions:**
  - The design also shows a filterable multiselect (an Author search whose results are checkboxes). That needs script, or Filterable Select once it ships.
  - The design's Date Range filter colours unselected options blue and the current one black, the opposite of the Select panel. Pick one convention.

### 5.5 Combo box restyle (inline search)

This is a normal USWDS restyle on top of the panel surface (§6). It fixes the visual bugs #3978 and #6424 but not the behaviour bugs (§2, §4). The hidden lab baseline story on `claude/uswds-unstyled-stories-gyxohk` is the starting point.

**Spec gap:** the October analysis did not write out the search panel's measurements (dividers, separator, clear button). Extract them into this section before handing the work to someone without Figma access.

## 6. The shared panel surface

Nav, the date picker, the combo box and the multiselect share Select's _visual surface_, not its mechanism: background, shadow, padding, item metrics, and selected and hover treatment. Define it once as an internal Sass mixin (for example `hds-panel-surface`) plus shadow tokens, while building §5.2. Nav consumes it later.

**Shadows:**

| Token proposal | Value | Where | Status |
| --- | --- | --- | --- |
| Overlay elevation | `0 0 20px rgb(0 0 0 / 10%)` | Select, search and popover panels | Decided. The design's popover components use the same value. |
| Floating icon | `0 2px 8px rgb(0 0 0 / 10%)` | `.hds-btn-icon--interactive`, already shipped without a token | Decided. Keep it as a separate token. |
| (none) | `0 0 10px` | Multiselect panel in the design | Treat as design drift. Use overlay elevation. |

**Dark palettes are tabled.** A black shadow is invisible on black. The only dark panels in the design are the nav menu dropdowns: black fill, no stroke, no shadow, and Carbon 80 dividers. The October prototype used a 1px Carbon 60 edge as a placeholder. New tokens go through `docs/DESIGN_TOKENS.md`. Once #370 merges, they also appear in `TokenTable`.

## 7. Form-system questions (not Select work)

G4, G5, G6 and G9 come from `_form.scss` rules shared by `.usa-input`, `.usa-textarea` and every unthemed USWDS form control.

- **G4, hover is a no-op:** arguably a bug. The SCSS comment states an intent the tokens do not deliver.
- **G5, G6, G9, differences from the older design:** label gap 8px, value line-height 16.9px, hint 14.4px, and the dark border. Per `AGENTS.md` the implementation is the source of truth for shipped components, so these need a design decision before anyone changes them.

## 8. Plan: issues, in dependency order

The last column answers one question: could an outside contributor do this from the issue text and this document alone, with no access to the HDS Figma file?

| # | Issue | Size | Depends on | Decision first? | Outside contributor? |
| --- | --- | --- | --- | --- | --- |
| 1 | **Select chevron (§5.1):** HDS chevron at a 16px inset, fallback colour, forced-colors padding, placeholder colour | S | — | Per-palette or single Carbon 50 colour | **Yes**, once the colour is decided. Fixes a shipped WCAG failure. |
| 2 | **Select `base-select` enhancement (§5.2):** forced colors, motion, open-state stories, manual device and screen-reader pass | M | 1 | Option hover and focus, checkmark, dark panel edge (all proposals) | **Yes for the CSS and stories.** The device and screen-reader pass needs a maintainer with iOS, Android, VoiceOver, NVDA and JAWS. |
| 3 | **Panel surface mixin and shadow tokens (§6)**, landing inside #2 | S | — | Dark panel edge (tabled) | **Yes.** Values are in §6, and the process is in `DESIGN_TOKENS.md`. |
| 4 | **`.usa-select--utility` (§5.3)** | S | 1, 2, 3 | — | **Yes, with a reference image.** The specs are complete, but without the design a contributor can't see the target. A maintainer should attach an exported reference, if publishing it is allowed. |
| 5 | **`Select.mdx` and `_form.scss` corrections:** the stale "deferred" and "requires JavaScript" wording, the chevron defect, and the route A guidance from §4 | XS | Ships with 1 or 2 | — | **Yes.** |
| 6 | **`select` in the `base/_focus.scss` baseline ring (G11):** remove or annotate it, then re-check under `base-select` | XS | 2 | — | **Yes.** |
| 7 | **Form-system pass (§7)** | M | Design input | Yes, form-wide | **No.** Needs design decisions first. |
| 8 | **Multiselect (§5.4)** | M | 3 | Option A or B; filterable variant; Date Range colour convention | **No, for now.** Needs markup and design decisions first. |
| 9 | **Combo box restyle (§5.5)** | M–L | 3 | — | **Not yet.** The search panel specs must be extracted first. |
| 10 | **Watch: Filterable Select and Customizable combobox (§4)**, revisiting when either has an Intent to Ship or a second engine | — | — | — | Tracking only. |

**Suggested order:**

- **Ship first:** 1, 5 and 6 together. 1 fixes a shipped WCAG failure, and all three are fully specified.
- **In parallel:** 2 and 3 can start now. Ship them once the proposals they raise are settled in Storybook.
- **Status:** Select can stay `status:experimental` through 2, and nothing here waits on navigation.

## 9. Testing notes for issues 1 to 4

- **Chromatic:** add dark-palette snapshots of the closed select, so a missing chevron shows as a diff. Axe does not check background-image contrast. Expect `base-select` snapshots to move when browsers change UA defaults (§1).
- **Open state:** a play function that opens the picker snapshots the panel in Chromium. Safari 27 and the Firefox fallback need a manual pass.
- **Forced colors:** Playwright `emulateMedia({ forcedColors: 'active' })` covers the icon and the panel edge.
- **Regression:** issues 1 to 4 leave the unthemed form controls that share `%block-input-styles` alone. Only issue 7 moves them.

## Sources

- MDN browser-compat-data 8.1.14 (2026-12-17) and the web-features package, queried directly
- [WebKit — Safari 27.0 features](https://webkit.org/blog/18325/webkit-features-for-safari-27-0/) and [Safari 27.2 features](https://webkit.org/blog/18515/webkit-features-for-safari-27-2/)
- [MDN — Experimental features in Firefox](https://developer.mozilla.org/en-US/docs/Mozilla/Firefox/Experimental_features)
- [blink-dev — Intent to Ship: Customizable select multiple dropdown](http://www.mail-archive.com/blink-dev@chromium.org/msg18184.html)
- [blink-dev — Intent to Prototype: Customizable combobox](http://www.mail-archive.com/blink-dev@chromium.org/msg14916.html)
- Chrome Platform Status entries: Customizable combobox (5067156794507264), Customizable select listbox (6222145025867776), Customizable select multiple dropdown (5070067395067904), Updated UA styles for customizable select (6270612585709568), Allow input in select in HTML parser (4828291285516288)
- [Open UI — Filterable Select explainer](https://open-ui.org/components/filterable-select.explainer/) and [W3C TAG review #1264](https://github.com/w3ctag/design-reviews/issues/1264)
- [Open UI — Combobox explainer](https://open-ui.org/components/combobox.explainer/)
- [Mozilla bug 1535985](https://bugzil.la/1535985) (datalist on Firefox for Android)
- USWDS issues linked in §2; USWDS `develop` read on 2026-12-20

Figma nodes, for maintainers (file `OgBf9j69tvB1GMFvaqdON1`):

| Node           | Contents                                  |
| -------------- | ----------------------------------------- |
| `2295-182682`  | Select Field                              |
| `12402-179757` | Expanded field and panel                  |
| `2339-124514`  | Menu: select                              |
| `2339-122290`  | Menu: multiselect                         |
| `2339-125646`  | Menu: search                              |
| `2483-101451`  | Filters and sorts: filterable multiselect |
| `11866-10756`  | Utility button                            |
| `6736-193435`  | NASA TV, open                             |
| `6713-188568`  | NASA TV, closed                           |
| `1142-0`       | Accessibility                             |
