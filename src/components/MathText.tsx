import React from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

function renderLatex(expr: string, displayMode: boolean): string {
  try {
    return katex.renderToString(expr, {
      displayMode,
      throwOnError: false,
      strict: false,
    });
  } catch {
    return expr;
  }
}

/**
 * Renders inline LaTeX ($...$) and plain text inside a string (used both at top level and inside **bold** spans).
 */
function renderInlineMath(segment: string, keyPrefix: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /(\$[^$\n]+?\$)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = regex.exec(segment)) !== null) {
    if (match.index > lastIndex) {
      parts.push(
        <React.Fragment key={`${keyPrefix}-t-${idx}`}>
          {segment.slice(lastIndex, match.index)}
        </React.Fragment>
      );
    }
    const expr = match[0].slice(1, -1).trim();
    parts.push(
      <span
        key={`${keyPrefix}-m-${idx}`}
        dangerouslySetInnerHTML={{ __html: renderLatex(expr, false) }}
      />
    );
    lastIndex = regex.lastIndex;
    idx += 1;
  }

  if (lastIndex < segment.length) {
    parts.push(
      <React.Fragment key={`${keyPrefix}-end`}>
        {segment.slice(lastIndex)}
      </React.Fragment>
    );
  }

  return parts;
}

/**
 * Safely renders mixed Indonesian prose, **bold** emphasis (including nested $...$ LaTeX!),
 * inline LaTeX ($...$), and display LaTeX ($$...$$) via KaTeX.
 */
export const MathText: React.FC<MathTextProps> = ({ text, className = '' }) => {
  const tokens: Array<{ type: 'text' | 'bold' | 'display'; value: string }> = [];
  const regex = /(\$\$[\s\S]+?\$\$|\*\*[^*]+?\*\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: 'text', value: text.slice(lastIndex, match.index) });
    }
    const raw = match[0];
    if (raw.startsWith('$$') && raw.endsWith('$$')) {
      tokens.push({ type: 'display', value: raw.slice(2, -2).trim() });
    } else if (raw.startsWith('**') && raw.endsWith('**')) {
      tokens.push({ type: 'bold', value: raw.slice(2, -2) });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    tokens.push({ type: 'text', value: text.slice(lastIndex) });
  }

  return (
    <span className={className}>
      {tokens.map((token, idx) => {
        if (token.type === 'display') {
          return (
            <span
              key={`d-${idx}`}
              className="block my-2 overflow-x-auto thin-scroll py-0.5"
              dangerouslySetInnerHTML={{ __html: renderLatex(token.value, true) }}
            />
          );
        }
        if (token.type === 'bold') {
          return (
            <strong key={`b-${idx}`} className="font-semibold text-slate-900">
              {renderInlineMath(token.value, `b-${idx}`)}
            </strong>
          );
        }
        return (
          <React.Fragment key={`p-${idx}`}>
            {renderInlineMath(token.value, `p-${idx}`)}
          </React.Fragment>
        );
      })}
    </span>
  );
};
