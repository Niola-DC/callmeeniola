import { posts, socials } from "../content";

export default function Writing() {
  return (
    <section className="section" id="writing" aria-label="Building in public and writing">
      <div className="wrap grid">
        <p className="runhead reveal">
          <span>§ 05</span>
          <b>Building in Public / Writing</b>
        </p>

        <div className="posts reveal">
          {posts.map((post) => (
            <a
              className="post"
              key={post.href}
              href={post.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="read"
            >
              <span className="post__stamp">
                {post.channel}
                <b>{post.kind}</b>
              </span>
              <span>
                <span className="post__title">{post.title}</span>
                <span className="post__dek">{post.dek}</span>
              </span>
              <span className="post__go">{post.go}</span>
            </a>
          ))}
        </div>

        <p className="posts-note label">
          Selected posts — more on{" "}
          <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" data-cursor="link">
            LinkedIn
          </a>{" "}
          &amp;{" "}
          <a href={socials.x} target="_blank" rel="noopener noreferrer" data-cursor="link">
            X
          </a>
          .
        </p>
      </div>
    </section>
  );
}
