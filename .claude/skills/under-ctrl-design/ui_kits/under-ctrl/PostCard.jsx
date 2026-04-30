/* global React, PostMeta, TagPill */

function PostCard({ post, onOpen }) {
  return (
    <article className="uc-postcard" onClick={() => onOpen(post)}>
      <PostMeta date={post.date} readTime={post.readTime} kind={post.kind} />
      <h3>{post.title}</h3>
      <p>{post.excerpt}</p>
      <div className="uc-postcard__tags">
        {post.tags.map(t => <TagPill key={t}>{t}</TagPill>)}
      </div>
    </article>
  );
}

function NoteRow({ note, onOpen }) {
  return (
    <div className="uc-noterow" onClick={() => onOpen(note)}>
      <span className="date">{note.date}</span>
      <span className="title">{note.title}</span>
      <span className="meta">{note.kind}</span>
    </div>
  );
}

Object.assign(window, { PostCard, NoteRow });
