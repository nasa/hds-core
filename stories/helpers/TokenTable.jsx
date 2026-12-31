import React, { useEffect, useRef, useState } from 'react';

import tokens from './design-tokens.json';
import { TOKEN_SECTIONS, sectionId } from './token-sections';
import './TokenTable.css';

/**
 * Doc blocks for design tokens, generated from tokens.json.
 *
 *   import { TokenTable, TokenIndex } from '../helpers/TokenTable';
 *   <TokenTable category="Spacing" />
 *   <TokenTable category="Colors" names={['--hds-color-nasa-red']} />
 *   <TokenIndex />
 *
 * Data comes from design-tokens.json, which `npm run build:tokens` writes
 * from tokens.json (see .config/sd.config.js). `category` is a label from
 * tokenCategory() there. `names` picks tokens in the order given; without
 * it, every token in the category is shown in output order.
 *
 * <TokenIndex> is the whole reference with one filter box on top: every
 * section in token-sections.js, each under its own h2. A section with no
 * matches is hidden, along with its "On this page" link.
 *
 * Colors and easing curves render as cards, everything else as a table. Both are styled
 * to match Storybook's docs pages, not HDS: they are documentation chrome,
 * and only the previews show HDS.
 *
 * Each token shows the first sentence of the token's $description, with the
 * rest behind "More". Previews use each token's own custom property, so
 * they show what hds.min.css ships. scripts/generate-llms.mjs turns each
 * block into Markdown for the llms and Agent Skill export, so keep props
 * as literal strings and a literal array.
 */
export function TokenTable({ category, names }) {
  return <TokenRows category={category} rows={selectTokens(category, names)} />;
}

export function TokenIndex() {
  const [query, setQuery] = useState('');
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const sections = TOKEN_SECTIONS.map((s) => ({ ...s, all: tokens.filter((t) => t.category === s.category) })).filter(
    (s) => s.all.length,
  );
  const unlisted = [...new Set(tokens.map((t) => t.category))].filter(
    (c) => !TOKEN_SECTIONS.some((s) => s.category === c),
  );
  if (unlisted.length) {
    throw new Error(`TokenIndex: add ${unlisted.join(', ')} to stories/helpers/token-sections.js.`);
  }

  const has = (text, term) => text.toLowerCase().includes(term);
  const visible = sections.map((s) => {
    const rows = [];
    const open = new Set();
    for (const t of s.all) {
      const fields = [t.name, t.value, t.summary, s.title];
      const hit = terms.every((term) => fields.some((f) => has(f, term)) || has(t.details, term));
      if (!hit) continue;
      rows.push(t);
      // A term found only in the hidden detail opens it, so the match is visible.
      if (terms.some((term) => !fields.some((f) => has(f, term)))) open.add(t.name);
    }
    return { ...s, rows, open };
  });
  const total = sections.reduce((n, s) => n + s.all.length, 0);
  const shown = visible.reduce((n, s) => n + s.rows.length, 0);

  return (
    <>
      <div className="sb-unstyled hds-token-filter" role="search">
        <div className="hds-token-filter__field">
          <Icon name="search" />
          <input
            id="hds-token-filter-input"
            type="search"
            value={query}
            autoComplete="off"
            spellCheck="false"
            placeholder="Filter by name, value, or usage"
            aria-label="Filter tokens by name, value, or usage"
            aria-describedby="hds-token-filter-count"
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setQuery('');
            }}
          />
        </div>
        <p className="hds-token-filter__count" id="hds-token-filter-count" role="status">
          {terms.length ? `${shown} of ${total} tokens` : `${total} tokens`}
        </p>
      </div>
      {/* Storybook builds "On this page" once, from the headings present at
          load. Sections are therefore hidden rather than unmounted, and the
          links to hidden ones are hidden with them. */}
      <style>
        {visible
          .filter((s) => !s.rows.length)
          .map((s) => `.toc-list-item:has(> a[href="#${sectionId(s.category)}"]) { display: none; }`)
          .join('\n')}
      </style>
      {visible.map((s) => (
        <section key={s.category} aria-labelledby={sectionId(s.category)} hidden={!s.rows.length}>
          <h2 id={sectionId(s.category)}>{s.title}</h2>
          <TokenRows category={s.category} rows={s.rows} open={s.open} />
        </section>
      ))}
      {shown === 0 && (
        <p className="sb-unstyled hds-token-empty">
          No tokens match “{query.trim()}”. Try part of a name, such as <code>blue</code> or <code>spacing</code>.
        </p>
      )}
    </>
  );
}

function selectTokens(category, names) {
  const inCategory = tokens.filter((t) => t.category === category);
  if (!inCategory.length) {
    throw new Error(
      `TokenTable: no tokens in category "${category}". Use a label from tokenCategory() in .config/sd.config.js.`,
    );
  }
  if (!names) return inCategory;
  return names.map((name) => {
    const token = inCategory.find((t) => t.name === name);
    if (!token) throw new Error(`TokenTable: ${name} is not a "${category}" token.`);
    return token;
  });
}

function TokenRows({ category, rows, open }) {
  // The last copy attempt: { name, ok }, cleared after a moment.
  const [copied, setCopied] = useState(null);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  // Counts "Play all" presses; each change starts every motion demo at once.
  const [playAll, setPlayAll] = useState(0);
  const reduced = useReducedMotion();
  const { preview } = rows[0] ?? {};
  const isMotion = preview === 'easing' || preview === 'duration';

  const copy = async (name) => {
    let ok = true;
    try {
      await navigator.clipboard.writeText(`var(${name})`);
    } catch {
      ok = false; // Clipboard blocked: insecure origin or permissions.
    }
    setCopied({ name, ok });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(null), ok ? 2000 : 5000);
  };

  const parts = (t) => ({
    name: <TokenName token={t} copied={copied?.name === t.name ? copied : null} onCopy={copy} />,
    usage: <Usage token={t} open={open?.has(t.name)} />,
    preview: <Preview token={t} playAll={playAll} reduced={reduced} />,
  });

  return (
    <div className="sb-unstyled hds-token-block">
      {isMotion && reduced && (
        <p className="hds-token-toolbar">Demos are off because your system is set to reduce motion.</p>
      )}
      {isMotion && !reduced && rows.length > 1 && (
        <div className="hds-token-toolbar">
          <button type="button" className="hds-token-play-all" onClick={() => setPlayAll((n) => n + 1)}>
            <Icon sprite="hds-sprite" name="play" />
            Play all<span className="usa-sr-only"> {category} demos</span>
          </button>
        </div>
      )}
      {CARD_PREVIEWS.includes(preview) ? (
        <TokenCards rows={rows} parts={parts} wide={preview === 'easing'} />
      ) : (
        <TokenGrid category={category} rows={rows} parts={parts} />
      )}
      <span className="usa-sr-only" role="status">
        {copied && (copied.ok ? `Copied var(${copied.name})` : COPY_FAILED)}
      </span>
    </div>
  );
}

const CARD_PREVIEWS = ['color', 'easing'];
function TokenCards({ rows, parts, wide }) {
  return (
    // role: Safari drops list semantics when list-style is none.
    <ul className={`hds-token-cards${wide ? ' hds-token-cards--wide' : ''}`} role="list">
      {rows.map((t) => {
        const { name, usage, preview } = parts(t);
        return (
          <li className="hds-token-card" key={t.name} id={t.name.slice(2)}>
            {name}
            <div className="hds-token-value">{t.value}</div>
            {preview}
            {usage}
          </li>
        );
      })}
    </ul>
  );
}

// The explicit roles keep table semantics when the narrow layout changes
// the elements' display.
function TokenGrid({ category, rows, parts }) {
  return (
    <table className="hds-token-table" role="table">
      <caption className="usa-sr-only">{category} tokens</caption>
      <thead role="rowgroup">
        <tr role="row">
          <th scope="col" role="columnheader">
            Token
          </th>
          <th scope="col" role="columnheader">
            Value
          </th>
          <th scope="col" role="columnheader">
            Preview
          </th>
        </tr>
      </thead>
      <tbody role="rowgroup">
        {rows.map((t) => {
          const { name, usage, preview } = parts(t);
          return (
            <tr key={t.name} id={t.name.slice(2)} role="row">
              <td role="cell">
                {name}
                {usage}
              </td>
              <td className="hds-token-value" role="cell">
                {t.value}
              </td>
              <td className="hds-token-table__preview" role="cell">
                {preview}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

function Icon({ name, sprite = 'sprite' }) {
  return (
    <svg className="usa-icon" aria-hidden="true" focusable="false">
      <use xlinkHref={`assets/img/${sprite}.svg#${name}`} />
    </svg>
  );
}

function Usage({ token, open }) {
  return (
    <>
      <p className="hds-token-desc">{token.summary}</p>
      {token.details && (
        <details className="hds-token-more" open={open || undefined}>
          <summary>
            More<span className="usa-sr-only"> about {token.name}</span>
          </summary>
          <p className="hds-token-desc">{token.details}</p>
        </details>
      )}
    </>
  );
}

const COPY_FAILED = 'Copy blocked by the browser. Select the name instead.';

function TokenName({ token, copied, onCopy }) {
  return (
    <>
      <div className="hds-token-name">
        <code>{token.name}</code>
        <button
          type="button"
          className="hds-token-button"
          aria-label={`Copy var(${token.name})`}
          title={`Copy var(${token.name})`}
          onClick={() => onCopy(token.name)}
        >
          {copied?.ok ? <Icon sprite="hds-sprite" name="check" /> : <Icon name="content_copy" />}
        </button>
      </div>
      {copied && !copied.ok && (
        <p className="hds-token-error" aria-hidden="true">
          {COPY_FAILED}
        </p>
      )}
    </>
  );
}

// Undated, so it never goes stale; has capitals and figures to compare.
const SAMPLE = 'Apollo 11 Moon landing';
const MAX_LENGTH = 240; // px. Longer bars do not fit the preview column.

// One visual per `preview` kind from sd.config.js. The drawing is
// decorative (the name and value cells carry the information), so it is
// hidden from assistive tech; text beside it, like contrast ratios, is not.
function Preview({ token, playAll, reduced }) {
  const v = `var(${token.name})`;
  const box = (style, children) => (
    <div className={`hds-token-preview hds-token-preview--${token.preview}`} style={style} aria-hidden="true">
      {children}
    </div>
  );
  switch (token.preview) {
    case 'color':
      return (
        <>
          {box({ backgroundColor: v })}
          <Contrast ratios={token.contrast} />
        </>
      );
    case 'length':
      return parseFloat(token.value) > MAX_LENGTH ? (
        <figure className="hds-token-figure">
          {box({ width: '100%' })}
          <figcaption>Wider than shown</figcaption>
        </figure>
      ) : (
        box({ width: v })
      );
    case 'border-width':
      return box({ borderTopWidth: v });
    case 'border-radius':
      return <Zoom>{box({ borderRadius: v })}</Zoom>;
    case 'focus-style':
      return box({ outlineStyle: v });
    case 'focus-width':
      return <Zoom>{box({ outlineWidth: v })}</Zoom>;
    case 'focus-offset':
      return <Zoom note="gap shaded">{box({ outlineOffset: v, '--gap': v })}</Zoom>;
    case 'font-family':
      return box({ fontFamily: v }, SAMPLE);
    case 'font-size':
      return box({ fontSize: v }, 'Aa');
    case 'font-weight':
      return box({ fontWeight: v }, SAMPLE);
    case 'line-height':
      return box({ lineHeight: v }, 'Orion carries the crew to lunar orbit and back.');
    case 'letter-spacing':
      return box({ letterSpacing: v }, SAMPLE);
    case 'easing':
      return (
        <>
          <Curve value={token.value} />
          <MotionDemo token={token} easing={token.name} durationMs={EASING_DEMO_MS} {...{ playAll, reduced }} />
        </>
      );
    case 'duration':
      return (
        <>
          <MotionDemo token={token} easing={token.easing} duration={token.name} {...{ playAll, reduced }} />
          <p className="hds-token-pair">
            Pair with <code>{token.easing}</code>
          </p>
        </>
      );
    default:
      return null;
  }
}

// Small values (1px, 2px) are invisible at 1×, so these previews are drawn
// at 3× and say so. CSS `zoom`, unlike a scale transform, takes up the
// space it draws in, so outlines are not clipped.
const ZOOM = 3;
function Zoom({ note, children }) {
  return (
    <figure className="hds-token-figure">
      <div style={{ zoom: ZOOM }}>{children}</div>
      <figcaption>
        Shown at {ZOOM}×{note ? `, ${note}` : ''}
      </figcaption>
    </figure>
  );
}

const level = (r) => (r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'AA large' : 'Fails');
const SURFACES = [
  ['white', 'On white'],
  ['black', 'On black'],
];
function Contrast({ ratios }) {
  return (
    <dl className="hds-token-contrast">
      {SURFACES.map(([key, text]) => (
        <div key={key}>
          <dt>{text}</dt>
          <dd>
            {ratios[key]} {level(ratios[key])}
          </dd>
        </div>
      ))}
    </dl>
  );
}

// ─── Motion ──────────────────────────────────────────────────────────
// A dot crosses a track once per press, then returns to the start. Nothing
// moves on its own and nothing loops, matching HDS motion guidance. Every
// track in a block is the same length, so "Play all" is a fair race. With
// prefers-reduced-motion the demos are not rendered at all.

const EASING_DEMO_MS = 1000; // Curves are compared at one duration.
const HOLD_MS = 600; // Rest at the end before the dot returns.

const toMs = (value) => {
  const n = parseFloat(value);
  return /ms\s*$/.test(value) ? n : n * 1000;
};

const REDUCED = '(prefers-reduced-motion: reduce)';
function useReducedMotion() {
  const [reduced, setReduced] = useState(() => window.matchMedia?.(REDUCED).matches ?? false);
  useEffect(() => {
    const mql = window.matchMedia?.(REDUCED);
    if (!mql) return undefined;
    const update = () => setReduced(mql.matches);
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  }, []);
  return reduced;
}

function MotionDemo({ token, easing, duration, durationMs, playAll, reduced }) {
  const track = useRef();
  const dot = useRef();
  const run = useRef();

  // Reads the shipped values from the custom properties, so the demo plays
  // exactly what hds.min.css defines.
  const play = () => {
    const css = getComputedStyle(dot.current);
    const curve = css.getPropertyValue(easing).trim();
    const ms = durationMs ?? toMs(css.getPropertyValue(duration));
    const end = `translateX(${track.current.clientWidth - dot.current.offsetWidth}px)`;
    const total = ms + HOLD_MS;
    run.current?.cancel();
    run.current = dot.current.animate(
      [{ transform: 'translateX(0)', easing: curve }, { transform: end, offset: ms / total }, { transform: end }],
      { duration: total },
    );
  };

  // Only a new "Play all" press starts a run, not a remount after filtering.
  const seen = useRef(playAll);
  useEffect(() => {
    if (playAll === seen.current) return;
    seen.current = playAll;
    if (!reduced) play();
  });
  useEffect(() => () => run.current?.cancel(), []);

  if (reduced) return null;
  return (
    <div className="hds-token-motion">
      <button type="button" className="hds-token-button" aria-label={`Play ${token.name} demo`} onClick={play}>
        <Icon sprite="hds-sprite" name="play" />
      </button>
      <div className="hds-token-motion__track" ref={track} aria-hidden="true">
        <div className="hds-token-motion__dot" ref={dot} />
      </div>
    </div>
  );
}

// cubic-bezier(x1, y1, x2, y2) as a graph of progress over time, y up,
// with its two control handles.
function Curve({ value }) {
  const n = (value.match(/-?\d*\.?\d+/g) || []).map(Number);
  if (n.length !== 4) return null;
  const [x1, y1, x2, y2] = n;
  const [W, H] = [240, 120];
  const at = (x, y) => [x * W, H - y * H];
  const pt = (x, y) => at(x, y).join(' ');
  const quarters = [0.25, 0.5, 0.75, 1];
  const grid = quarters.map((q) => `M${pt(q, 0)}V0M${pt(0, q)}H${W}`).join('');
  return (
    <div className="hds-token-curve" aria-hidden="true">
      <span className="hds-token-curve__y">Progress</span>
      <svg viewBox={`-5 -5 ${W + 10} ${H + 10}`}>
        <path className="hds-token-curve__grid" d={grid} />
        <path className="hds-token-curve__axis" d={`M0 0V${H}H${W}`} />
        <path className="hds-token-curve__handle" d={`M${pt(0, 0)}L${pt(x1, y1)}M${pt(1, 1)}L${pt(x2, y2)}`} />
        <path className="hds-token-curve__line" d={`M${pt(0, 0)}C${pt(x1, y1)} ${pt(x2, y2)} ${pt(1, 1)}`} />
        {[at(x1, y1), at(x2, y2)].map(([cx, cy], i) => (
          <circle key={i} className="hds-token-curve__point" cx={cx} cy={cy} r="3.5" />
        ))}
      </svg>
      <span className="hds-token-curve__x">Time</span>
    </div>
  );
}
