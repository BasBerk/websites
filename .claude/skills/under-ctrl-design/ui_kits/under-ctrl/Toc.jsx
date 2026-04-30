/* global React */
const { useEffect, useState } = React;

function Toc({ items, activeId }) {
  return (
    <aside className="uc-toc">
      <div className="uc-toc__title">On this page</div>
      <ul>
        {items.map(it => (
          <li key={it.id} className={`l${it.level}`}>
            <a
              href={`#${it.id}`}
              className={activeId === it.id ? 'is-active' : ''}
              onClick={(e) => { e.preventDefault(); document.getElementById(it.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}
            >{it.label}</a>
          </li>
        ))}
      </ul>
    </aside>
  );
}

function ReadingBar() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    function onScroll() {
      const h = document.documentElement;
      const denom = (h.scrollHeight - h.clientHeight) || 1;
      setPct(Math.min(100, Math.max(0, (h.scrollTop / denom) * 100)));
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return <div className="reading-bar"><div style={{ width: `${pct}%` }} /></div>;
}

Object.assign(window, { Toc, ReadingBar });
