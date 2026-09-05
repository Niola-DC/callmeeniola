import { socials } from "../content";

export default function Contact() {
  return (
    <section className="section contact" id="contact" aria-label="Contact">
      <div className="wrap">
        <h2 className="contact__title reveal" data-cursor="hello">
          Let&apos;s build
          <br />
          something<span className="solid">.</span>
        </h2>

        <a className="contact__mail" href={`mailto:${socials.email}`} data-cursor="hello">
          {socials.email}
        </a>
        <p className="contact__note label">
          Available for freelance &amp; contract work — 2026 · Lagos
        </p>

        <div className="contact__socials label">
          <a href={socials.github} target="_blank" rel="noopener noreferrer" data-cursor="link">
            GitHub ↗
          </a>
          <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" data-cursor="link">
            LinkedIn ↗
          </a>
          <a href={socials.x} target="_blank" rel="noopener noreferrer" data-cursor="link">
            X ↗
          </a>
          <a href={`mailto:${socials.email}`} data-cursor="link">
            Email ↗
          </a>
        </div>
      </div>
    </section>
  );
}
