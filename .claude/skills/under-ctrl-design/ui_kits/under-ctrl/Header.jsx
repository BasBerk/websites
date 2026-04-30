/* global React, Icon, IconButton */

function Header({ section, onNavigate, theme, onToggleTheme, query, onQueryChange }) {
  const items = [
    { id: 'home', label: 'Home' },
    { id: 'posts', label: 'Posts' },
    { id: 'notes', label: 'Notes' },
    { id: 'about', label: 'About' },
  ];
  return (
    <header className="uc-header">
      <div className="uc-header__inner">
        <a className="uc-logo" onClick={() => onNavigate('home')} role="button">
          <img src="../../assets/logo.png" alt="" />
          <span className="uc-logo__name">Under <span className="ctrl">CTRL</span></span>
        </a>
        <nav className="uc-nav">
          {items.map(it => (
            <a
              key={it.id}
              role="button"
              className={section === it.id ? 'is-active' : ''}
              onClick={() => onNavigate(it.id)}
            >{it.label}</a>
          ))}
        </nav>
        <div className="uc-spacer" />
        <div className="uc-search">
          <Icon name="search" size={14} />
          <input
            placeholder="Search posts, notes…"
            value={query}
            onChange={e => onQueryChange(e.target.value)}
          />
        </div>
        <IconButton icon={theme === 'dark' ? 'sun' : 'moon'} label="Toggle theme" onClick={onToggleTheme} />
        <IconButton icon="rss" label="RSS" onClick={() => {}} />
        <IconButton icon="github" label="GitHub" onClick={() => {}} />
      </div>
    </header>
  );
}

window.Header = Header;
