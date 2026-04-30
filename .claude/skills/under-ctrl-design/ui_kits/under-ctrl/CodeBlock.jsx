/* global React, Icon */
const { useState } = React;

function CodeBlock({ filename, lang = 'bash', children }) {
  const [copied, setCopied] = useState(false);
  function copy() {
    const text = (children?.props?.children ?? '').toString().replace(/\u00a0/g, ' ');
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  }
  return (
    <div className="uc-codeblock">
      <div className="uc-codeblock__strip">
        <span className="uc-codeblock__filename">
          <Icon name="terminal" size={12} />
          {filename || lang}
        </span>
        <button className="uc-codeblock__copy" onClick={copy}>
          <Icon name={copied ? 'check' : 'copy'} size={13} />
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      {children}
    </div>
  );
}

/* Pre-tokenized renderer — pass `tokens` instead of children to skip a real
   highlighter. Each token = { t: 'k|s|n|f|c|t', v: '…' } or a plain string. */
function CodeLines({ lines }) {
  return (
    <pre>
      {lines.map((line, i) => (
        <span key={i}>
          {line.map((tok, j) =>
            typeof tok === 'string'
              ? tok
              : <span key={j} className={`tk-${tok.t}`}>{tok.v}</span>
          )}
          {i < lines.length - 1 ? '\n' : ''}
        </span>
      ))}
    </pre>
  );
}

Object.assign(window, { CodeBlock, CodeLines });
