/* global React */
const { useEffect } = React;

/* ---------- Lucide icon helper ----------
   Lucide is loaded as a UMD bundle. We render a Lucide icon via a
   1-time effect that creates the SVG inside a <span>. No JSX-icon
   library, no per-icon component file.
*/
function Icon({ name, size = 18, strokeWidth = 1.5, className = '', style = {} }) {
  const ref = React.useRef(null);
  useEffect(() => {
    if (!ref.current || !window.lucide) return;
    ref.current.innerHTML = '';
    const svg = window.lucide.createElement(window.lucide.icons[toCamel(name)] || window.lucide.icons.HelpCircle);
    svg.setAttribute('width', size);
    svg.setAttribute('height', size);
    svg.setAttribute('stroke-width', strokeWidth);
    ref.current.appendChild(svg);
  }, [name, size, strokeWidth]);
  return <span ref={ref} className={`uc-icon ${className}`} style={{ display: 'inline-flex', ...style }} />;
}

function toCamel(s) {
  return s.split('-').map((p, i) => i === 0 ? p[0].toUpperCase() + p.slice(1) : p[0].toUpperCase() + p.slice(1)).join('');
}

/* ---------- IconButton ---------- */
function IconButton({ icon, label, onClick, active }) {
  return (
    <button className={`uc-iconbtn ${active ? 'is-active' : ''}`} onClick={onClick} aria-label={label} title={label}>
      <Icon name={icon} size={18} />
    </button>
  );
}

/* ---------- TagPill ---------- */
function TagPill({ children, onClick }) {
  return <button className="uc-tagpill" onClick={onClick}>{children}</button>;
}

/* ---------- PostMeta ---------- */
function PostMeta({ date, readTime, kind }) {
  return (
    <div className="uc-postmeta">
      <span><Icon name="calendar" size={14} style={{ marginRight: 6, verticalAlign: -2 }} />{date}</span>
      <span className="dot">·</span>
      <span><Icon name="clock" size={14} style={{ marginRight: 6, verticalAlign: -2 }} />{readTime}</span>
      {kind && (<><span className="dot">·</span><span>{kind}</span></>)}
    </div>
  );
}

/* ---------- FilterChips ---------- */
function FilterChips({ options, value, onChange }) {
  return (
    <div className="uc-filterchips" role="tablist">
      {options.map(opt => (
        <button
          key={opt.value}
          className={`uc-filterchip ${value === opt.value ? 'is-active' : ''}`}
          onClick={() => onChange(opt.value)}
        >{opt.label}{opt.count != null && <span style={{ opacity: .6, marginLeft: 6, fontVariantNumeric: 'tabular-nums' }}>{opt.count}</span>}</button>
      ))}
    </div>
  );
}

Object.assign(window, { Icon, IconButton, TagPill, PostMeta, FilterChips });
