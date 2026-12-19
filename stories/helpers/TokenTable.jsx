import React, { useEffect, useRef, useState } from 'react';

import tokens from './design-tokens.json';
import './TokenTable.css';

/**
 * Doc block for design tokens, generated from tokens.json.
 *
 *   import { TokenTable } from '../helpers/TokenTable';
 *   <TokenTable category="Spacing" />
 *   <TokenTable category="Colors" view="cards" names={['--hds-color-nasa-red']} />
 *
 * Data comes from design-tokens.json, which `npm run build:tokens` writes
 * from tokens.json (see .config/sd.config.js). `category` is a label from
 * tokenCategory() there. `names` picks tokens in the order given; without
 * it, every token in the category is shown in output order.
 *
 * Previews use each token's own custom property, so they show what
 * hds.min.css ships. scripts/generate-llms.mjs turns each block into a
 * Markdown table for the llms and Agent Skill export, so keep the props
 * as literal strings and a literal array.
 */
export function TokenTable({ category, names, view = 'table' }) {
  const rows = selectTokens(category, names);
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

  const status = (
    <span className="usa-sr-only" role="status">
      {copied ? `Copied var(${copied})` : ''}
    </span>
  );

  if (view === 'cards') {
    return (
      <div className="sb-unstyled hds-token-block">
        <ul className="hds-token-cards" aria-label={`${category} tokens`}>
          {rows.map((t) => (
            <li key={t.name} className="hds-token-card">
              <Preview token={t} />
              <div className="hds-token-card__body">
                <TokenName token={t} copied={copied === t.name} onCopy={copy} />
                <code className="hds-token-value">{t.value}</code>
                <p className="hds-token-desc">{t.description}</p>
              </div>
            </li>
          ))}
        </ul>
        {status}
      </div>
    );
  }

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
            <tr key={t.name}>
              <td>
                <TokenName token={t} copied={copied === t.name} onCopy={copy} />
                <p className="hds-token-desc">{t.description}</p>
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
      {status}
    </div>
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
          <use xlinkHref={`assets/img/sprite.svg#${copied ? 'check' : 'content_copy'}`} />
        </svg>
      </button>
    </span>
  );
}

const SAMPLE = 'Artemis 2026';

// One visual per `preview` kind from sd.config.js. Decorative: the name and
// value cells carry the information, so previews are hidden from assistive tech.
function Preview({ token }) {
  const v = `var(${token.name})`;
  const box = (style, children) => (
    <div className={`hds-token-preview hds-token-preview--${token.preview}`} style={style} aria-hidden="true">
      {children}
    </div>
  );
  switch (token.preview) {
    case 'color':
      return box({ backgroundColor: v });
    case 'length':
      return box({ width: v });
    case 'border-width':
      return box({ borderTopWidth: v });
    case 'border-radius':
      return box({ borderRadius: v });
    case 'focus-width':
      return box({ outlineWidth: v });
    case 'focus-style':
      return box({ outlineStyle: v });
    case 'focus-offset':
      return box({ outlineOffset: v });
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
    default:
      return null;
  }
}
