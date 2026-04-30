/* global React, PostMeta, TagPill, Toc, CodeBlock, CodeLines, Callout */

function Article({ post, onBack }) {
  const tocItems = [
    { id: 'problem',     label: 'The problem',           level: 2 },
    { id: 'why',         label: 'Why nesting fails',     level: 3 },
    { id: 'stacks',      label: 'Enter deployment stacks', level: 2 },
    { id: 'pinning',     label: 'Pinning module versions', level: 3 },
    { id: 'reconcile',   label: 'Reconciling',           level: 3 },
    { id: 'lessons',     label: 'Lessons learned',       level: 2 },
  ];
  const [activeId, setActiveId] = React.useState('problem');
  React.useEffect(() => {
    function onScroll() {
      const ids = tocItems.map(t => t.id);
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 120) current = id;
      }
      setActiveId(current);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="uc-article" data-screen-label="Post">
      <div>
        <header>
          <button className="uc-btn uc-btn--ghost" style={{ padding: '4px 8px', marginLeft: -8, color: 'var(--uc-mute)', fontSize: 13 }} onClick={onBack}>← Back</button>
          <h1>{post.title}</h1>
          <PostMeta date={post.date} readTime={post.readTime} kind={post.kind} />
          <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
            {post.tags.map(t => <TagPill key={t}>{t}</TagPill>)}
          </div>
        </header>

        <div className="uc-prose" style={{ maxWidth: 'none' }}>
          <p><strong>I'll be honest with you</strong> — when we hit the 4 MB ARM template ceiling, my first instinct was to nest harder. We had <code>main.bicep</code> calling 18 modules, each calling 4–6 of their own. After three rounds of refactoring, I had to admit it: nesting wasn't going to save us.</p>

          <h2 id="problem">The problem</h2>
          <p>ARM has a <em>hard</em> 4 MB ceiling on the compiled JSON. Bicep can compile a surprisingly large source file into a surprisingly small JSON, but the moment you start unrolling <code>resourceId()</code>s, parameter passthroughs, and module outputs across many layers, you blow the limit.</p>

          <Callout kind="warn" title="Pro tip">
            You can pin Bicep public-registry modules with <code>br/public:network/virtual-network:0.5.2</code> — the version pin is non-negotiable in CI.
          </Callout>

          <h3 id="why">Why nesting fails</h3>
          <p>Each nested module gets its own copy of the parent's parameter spec. Past four levels you're mostly shipping JSON about JSON.</p>

          <h2 id="stacks">Enter deployment stacks</h2>
          <p>A deployment stack is a managed wrapper around a deployment that tracks the resources it owns. You can <strong>link</strong> stacks together by passing outputs across — and crucially, the link is at deploy time, not compile time. The 4 MB ceiling vanishes.</p>

          <CodeBlock filename="main.bicep">
            <CodeLines lines={[
              [{ t:'c', v:'// Pin to a specific module version & deploy as a stack' }],
              [{ t:'k', v:'module' }, ' ', { t:'f', v:'network' }, ' ', { t:'s', v:"'br/public:network/virtual-network:0.5.2'" }, ' = {'],
              ['  ', { t:'t', v:'name' }, ': ', { t:'s', v:"'hub-vnet-deploy'" }],
              ['  ', { t:'t', v:'params' }, ': {'],
              ['    ', { t:'t', v:'name' }, ':            ', { t:'s', v:"'hub-prod-we'" }],
              ['    ', { t:'t', v:'addressPrefixes' }, ': [ ', { t:'s', v:"'10.10.0.0/16'" }, ' ]'],
              ['    ', { t:'t', v:'subnets' }, ':         ', { t:'n', v:'subnetSpec' }],
              ['  }'],
              ['}'],
            ]} />
          </CodeBlock>

          <h3 id="pinning">Pinning module versions</h3>
          <p>Float <code>:latest</code> in dev, never in prod. Public-registry modules are versioned for a reason — non-determinism in infra deploys is how you get 3am pages.</p>

          <h3 id="reconcile">Reconciling stacks at subscription scope</h3>
          <p>Use the <code>az</code> CLI to apply at subscription scope. <code>--action-on-unmanage detach</code> means resources removed from the template stay in your subscription — safer for a first run.</p>

          <CodeBlock filename="deploy.sh">
            <CodeLines lines={[
              [{ t:'c', v:'# Reconcile a deployment stack at subscription scope' }],
              [{ t:'k', v:'az' }, ' stack sub create \\'],
              ['  --name              ', { t:'s', v:'prod-network' }, ' \\'],
              ['  --location          ', { t:'s', v:'westeurope' }, ' \\'],
              ['  --template-file     ', { t:'s', v:'main.bicep' }, ' \\'],
              ['  --parameters        ', { t:'s', v:'@prod.bicepparam' }, ' \\'],
              ['  --action-on-unmanage ', { t:'s', v:'detach' }, ' \\'],
              ['  --deny-settings-mode ', { t:'s', v:'denyDelete' }, ' \\'],
              ['  --yes'],
            ]} />
          </CodeBlock>

          <Callout kind="note">
            Deployment stacks are GA at subscription, RG, and management-group scope as of the <code>2024-03-01</code> API.
          </Callout>

          <h2 id="lessons">Lessons learned</h2>
          <ol>
            <li><strong>Split early.</strong> Don't wait for the 4 MB error.</li>
            <li><strong>Pin always.</strong> Public-registry modules drift; your pipelines shouldn't.</li>
            <li><strong>Use <code>detach</code> first.</strong> Get the stack right before you let it delete things.</li>
            <li><strong>Output what you link on.</strong> Stack-to-stack links are <em>only</em> as good as the outputs you expose.</li>
          </ol>

          <p>Happy coding.</p>
        </div>
      </div>

      <Toc items={tocItems} activeId={activeId} />
    </section>
  );
}

window.Article = Article;
