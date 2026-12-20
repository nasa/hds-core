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
 * section in token-sections.js, each under its own h2, so a section with
 * no matches disappears heading and all.
 *
 * Each row shows the first sentence of the token's $description, with the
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
        <label className="usa-label" htmlFor="hds-token-filter-input">
          Filter tokens
        </label>
        <div className="usa-hint" id="hds-token-filter-hint">
          Matches token names, values, and usage text.
        </div>
        <div className="hds-token-filter__row">
          <input
            className="usa-input"
            id="hds-token-filter-input"
            type="search"
            value={query}
            autoComplete="off"
            spellCheck="false"
            aria-describedby="hds-token-filter-hint hds-token-filter-count"
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setQuery('');
            }}
          />
          <p className="hds-token-filter__count" id="hds-token-filter-count" role="status">
            {terms.length ? `${shown} of ${total} tokens` : `${total} tokens`}
          </p>
        </div>
      </div>
      {visible.map((s) =>
        s.rows.length ? (
          <section key={s.category} aria-labelledby={sectionId(s.category)}>
            <h2 id={sectionId(s.category)}>{s.title}</h2>
            <TokenRows category={s.category} rows={s.rows} open={s.open} />
          </section>
        ) : null,
      )}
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
  const [copied, setCopied] = useState(null);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async (name) => {
    try {
      await navigator.clipboard.writeText(`var(${name})`);
    } catch {
      return; // Clipboard blocked (insecure origin, permissions): leave state alone.
    }
    setCopied(name);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="sb-unstyled hds-token-block">
      <table className="usa-table usa-table--borderless usa-table--compact hds-token-table">
        <caption className="usa-sr-only">{category} tokens</caption>
        <thead>
          <tr>
            <th scope="col">Token</th>
            <th scope="col">Value</th>
            <th scope="col">Preview</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((t) => (
            <tr key={t.name} id={t.name.slice(2)}>
              <td>
                <TokenName token={t} copied={copied === t.name} onCopy={copy} />
                <p className="hds-token-desc">{t.summary}</p>
                {t.details && (
                  <details className="hds-token-more" open={open?.has(t.name) || undefined}>
                    <summary>
                      More<span className="usa-sr-only"> about {t.name}</span>
                    </summary>
                    <p className="hds-token-desc">{t.details}</p>
                  </details>
                )}
              </td>
              <td>
                <code className="hds-token-value">{t.value}</code>
              </td>
              <td className="hds-token-table__preview">
                <Preview token={t} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <span className="usa-sr-only" role="status">
        {copied ? `Copied var(${copied})` : ''}
      </span>
    </div>
  );
}

function TokenName({ token, copied, onCopy }) {
  return (
    <span className="hds-token-name">
      <code>{token.name}</code>
      <button
        type="button"
        className="hds-btn-icon hds-btn-icon--utility hds-token-copy"
        aria-label={`Copy var(${token.name})`}
        onClick={() => onCopy(token.name)}
      >
        <svg className="usa-icon" aria-hidden="true" focusable="false">
          <use xlinkHref={copied ? 'assets/img/hds-sprite.svg#check' : 'assets/img/sprite.svg#content_copy'} />
        </svg>
      </button>
    </span>
  );
}

const SAMPLE = 'Artemis 2026';

// One visual per `preview` kind from sd.config.js. The drawing is
// decorative (the name and value cells carry the information), so it is
// hidden from assistive tech; text beside it, like contrast ratios, is not.
function Preview({ token }) {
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
      return box({ width: v });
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
      return <MotionDemo token={token} easing={token.name} durationMs={EASING_DEMO_MS} />;
    case 'duration':
      return <MotionDemo token={token} easing={token.easing} duration={token.name} />;
    default:
      return null;
  }
}

// Small values (1px, 2px) are invisible at 1×, so these previews are drawn
// at 3× and say so.
const ZOOM = 3;
function Zoom({ note, children }) {
  return (
    <figure className="hds-token-zoom">
      <div className="hds-token-zoom__stage" aria-hidden="true">
        <div className="hds-token-zoom__scale" style={{ transform: `scale(${ZOOM})` }}>
          {children}
        </div>
      </div>
      <figcaption>
        Shown at {ZOOM}×{note ? `, ${note}` : ''}
      </figcaption>
    </figure>
  );
}

const level = (r) => (r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'AA large text' : 'Below 3:1');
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
            {ratios[key]}:1 <span className="hds-token-contrast__level">{level(ratios[key])}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

// ─── Motion ──────────────────────────────────────────────────────────
// A static drawing (the curve, or a bar scaled to the duration) plus a
// play button. Nothing moves until the visitor presses play; then the dot
// loops until they press pause (WCAG 2.2.2 covers only motion that starts
// on its own, but a pause control is offered regardless). With prefers-reduced-motion, only the
// static drawing is shown, matching HDS's rule that all motion is removed.

const EASING_DEMO_MS = 1000; // Curves are compared at one duration.
const HOLD_MS = 800; // Pause at the end of each run, so each start is visible.
const LONGEST_MS = 2000; // Duration bars are drawn against this.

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

function MotionDemo({ token, easing, duration, durationMs }) {
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const track = useRef();
  const dot = useRef();
  const run = useRef();

  // Built on first play, then paused and resumed in place. Read the shipped
  // values from the custom properties, so the demo plays exactly what
  // hds.min.css defines.
  useEffect(() => {
    if (!playing || reduced) {
      run.current?.pause();
      return;
    }
    if (!run.current) {
      const css = getComputedStyle(dot.current);
      const curve = css.getPropertyValue(easing).trim();
      const ms = durationMs ?? toMs(css.getPropertyValue(duration).trim());
      const distance = track.current.clientWidth - dot.current.offsetWidth;
      const total = ms + HOLD_MS;
      run.current = dot.current.animate(
        [
          { transform: 'translateX(0)', easing: curve },
          { transform: `translateX(${distance}px)`, offset: ms / total },
          { transform: `translateX(${distance}px)` },
        ],
        { duration: total, iterations: Infinity },
      );
    } else {
      run.current.play();
    }
  }, [playing, reduced, easing, duration, durationMs]);

  useEffect(() => () => run.current?.cancel(), []);
  // Reduced motion switched on mid-play: drop the run, so the dot is back
  // at rest rather than frozen partway along the track.
  useEffect(() => {
    if (!reduced) return;
    run.current?.cancel();
    run.current = null;
    setPlaying(false);
  }, [reduced]);

  const ms = durationMs ?? toMs(token.value);
  return (
    <div className="hds-token-motion">
      <div className="hds-token-motion__figure" aria-hidden="true">
        {token.preview === 'easing' ? (
          <Curve value={token.value} />
        ) : (
          <div className="hds-token-motion__bar" style={{ width: `${Math.min(100, (ms / LONGEST_MS) * 100)}%` }} />
        )}
        {!reduced && (
          <div className="hds-token-motion__track" ref={track}>
            <div className="hds-token-motion__dot" ref={dot} />
          </div>
        )}
      </div>
      {!reduced && (
        <button
          type="button"
          className="hds-btn-icon hds-btn-icon--utility hds-token-play"
          aria-label={`${playing ? 'Pause' : 'Play'} ${token.name} demo`}
          onClick={() => setPlaying((p) => !p)}
        >
          <svg className="usa-icon" aria-hidden="true" focusable="false">
            <use xlinkHref={`assets/img/hds-sprite.svg#${playing ? 'pause' : 'play'}`} />
          </svg>
        </button>
      )}
    </div>
  );
}

// cubic-bezier(x1, y1, x2, y2) drawn in a unit square, y up.
function Curve({ value }) {
  const n = (value.match(/-?\d*\.?\d+/g) || []).map(Number);
  if (n.length !== 4) return null;
  const [x1, y1, x2, y2] = n;
  const S = 40;
  const pt = (x, y) => `${x * S} ${S - y * S}`;
  return (
    <svg className="hds-token-motion__curve" viewBox={`-4 -4 ${S + 8} ${S + 8}`}>
      <path className="hds-token-motion__axis" d={`M0 0V${S}H${S}`} />
      <path className="hds-token-motion__handle" d={`M${pt(0, 0)}L${pt(x1, y1)}M${pt(1, 1)}L${pt(x2, y2)}`} />
      <path className="hds-token-motion__line" d={`M${pt(0, 0)}C${pt(x1, y1)} ${pt(x2, y2)} ${pt(1, 1)}`} />
    </svg>
  );
}
