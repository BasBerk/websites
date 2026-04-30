/* global React, Header, Footer, ReadingBar, PostCard, NoteRow, Article, FilterChips */
const { useState, useEffect } = React;

const POSTS = [
  {
    id: 'p1',
    kind: 'Post',
    date: 'Apr 12 2026',
    readTime: '6 min read',
    title: 'Linking Azure Deployment Stacks: overcoming ARM size limits',
    excerpt: 'ARM has a hard 4 MB ceiling. Deployment stacks let you split — and link — without losing dependency tracking. Here\u2019s the pattern, the gotchas, and a working main.bicep.',
    tags: ['Bicep', 'ARM', 'Azure'],
  },
  {
    id: 'p2',
    kind: 'Post',
    date: 'Mar 04 2026',
    readTime: '9 min read',
    title: 'Pinning the Bicep public registry: a CI checklist',
    excerpt: 'Floating br/public modules in production is a footgun. A short, opinionated checklist for module pinning, drift detection, and renovate config.',
    tags: ['Bicep', 'Platform'],
  },
  {
    id: 'p3',
    kind: 'Post',
    date: 'Feb 19 2026',
    readTime: '12 min read',
    title: 'Building a self-service AKS namespace, the boring way',
    excerpt: 'No fancy controllers. Just GitHub Actions, Bicep modules, RBAC, and a 60-line policy file. Here is how we cut namespace request time from 3 days to 12 minutes.',
    tags: ['AKS', 'Platform', 'Azure DevOps'],
  },
];

const NOTES = [
  { id: 'n1', kind: 'Note',     date: 'Apr 22', title: 'Use Swagger JSON for GitHub Copilot' },
  { id: 'n2', kind: 'Note',     date: 'Apr 14', title: 'SSH key authentication for Git, the right way' },
  { id: 'n3', kind: 'Note',     date: 'Mar 30', title: 'A 4-line Bicep snippet I copy into every project' },
  { id: 'n4', kind: 'TIL',      date: 'Mar 12', title: 'az login --use-device-code for headless WSL' },
  { id: 'n5', kind: 'Note',     date: 'Feb 02', title: 'Renaming a managed-identity without breaking RBAC' },
];

function Hero() {
  return (
    <section className="uc-hero" data-screen-label="Hero">
      <div className="uc-eyebrow">Under CTRL · A blog about platform engineering on Azure</div>
      <h1>Notes from the cloud, mostly about Bicep, AKS, and the platforms we ship.</h1>
      <p>Real work, real scars. Long-form posts for deep dives, short notes for the productivity hacks I keep forgetting.</p>
    </section>
  );
}

function Home({ onOpen }) {
  const [filter, setFilter] = useState('all');
  const items = [...POSTS, ...NOTES.map(n => ({ ...n, excerpt: '', tags: [], readTime: '2 min read' }))];
  const filtered = items.filter(i =>
    filter === 'all' ? true :
    filter === 'posts' ? i.kind === 'Post' :
    /* notes */ i.kind === 'Note' || i.kind === 'TIL'
  );

  return (
    <main className="uc-main" data-screen-label="Home">
      <Hero />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
        <div className="uc-eyebrow" style={{ marginBottom: 0 }}>Latest</div>
        <FilterChips
          options={[
            { value: 'all',   label: 'All',   count: items.length },
            { value: 'posts', label: 'Posts', count: POSTS.length },
            { value: 'notes', label: 'Notes', count: NOTES.length },
          ]}
          value={filter}
          onChange={setFilter}
        />
      </div>
      <div className="uc-feed">
        {filtered.map(it =>
          it.kind === 'Post'
            ? <PostCard key={it.id} post={it} onOpen={onOpen} />
            : <NoteRow key={it.id} note={it} onOpen={onOpen} />
        )}
      </div>
    </main>
  );
}

function NotesIndex({ onOpen }) {
  return (
    <main className="uc-main" data-screen-label="Notes">
      <div className="uc-eyebrow">Notes</div>
      <h1 style={{ fontSize: 36, fontWeight: 700, letterSpacing: '-0.02em', margin: '6px 0 24px' }}>Short, scrappy, scannable.</h1>
      <p style={{ fontFamily: 'var(--uc-font-body)', fontSize: 17, color: 'var(--uc-mute)', maxWidth: '60ch', margin: '0 0 32px' }}>
        TILs, productivity hacks, and the things I'd want a junior me to find in 12 minutes instead of 3 days.
      </p>
      <div>
        {NOTES.map(n => <NoteRow key={n.id} note={n} onOpen={onOpen} />)}
      </div>
    </main>
  );
}

function About() {
  return (
    <main className="uc-main" data-screen-label="About">
      <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: 32, alignItems: 'start' }}>
        <img src="../../assets/bas.jpeg" alt="Bas" style={{ width: 120, height: 120, borderRadius: '50%', border: '1px solid var(--uc-rule)' }} />
        <div className="uc-prose" style={{ maxWidth: '60ch' }}>
          <h1 style={{ marginTop: 0 }}>Hello — I'm Bas Berkhout.</h1>
          <p>Senior cloud engineer, co-founder of <a href="#">IPMHub.io</a>. I work mostly on Azure platforms — Bicep, AKS, deployment stacks, the boring plumbing that makes shipping software sane.</p>
          <p>This site is where I write down the lessons that took me longest to learn, so the next person hits them faster.</p>
        </div>
      </div>
    </main>
  );
}

function App() {
  const [section, setSection] = useState('home');
  const [openPost, setOpenPost] = useState(null);
  const [theme, setTheme] = useState('light');
  const [query, setQuery] = useState('');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.dataset.mode = theme;
  }, [theme]);

  function navigate(target) {
    setOpenPost(null);
    setSection(target);
    window.scrollTo({ top: 0 });
  }

  function open(post) {
    if (post.kind === 'Post') {
      setOpenPost(post);
      window.scrollTo({ top: 0 });
    } else {
      // open the canonical "Linking deployment stacks" post — fake link-thru
      setOpenPost(POSTS[0]);
      window.scrollTo({ top: 0 });
    }
  }

  let content;
  if (openPost) {
    content = <Article post={openPost} onBack={() => setOpenPost(null)} />;
  } else if (section === 'notes') {
    content = <NotesIndex onOpen={open} />;
  } else if (section === 'about') {
    content = <About />;
  } else {
    content = <Home onOpen={open} />;
  }

  return (
    <>
      <ReadingBar />
      <Header
        section={openPost ? 'posts' : section}
        onNavigate={navigate}
        theme={theme}
        onToggleTheme={() => setTheme(t => t === 'dark' ? 'light' : 'dark')}
        query={query}
        onQueryChange={setQuery}
      />
      {openPost ? <main className="uc-main">{content}</main> : content}
      <Footer />
    </>
  );
}

window.App = App;

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
