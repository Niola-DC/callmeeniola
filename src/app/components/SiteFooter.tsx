import { socials } from "../content";

export default function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot__in">
          <a className="brand" href="#top" data-cursor="link">
            irem
          </a>
          <div className="foot__links label">
            <a href={socials.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={socials.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={socials.x} target="_blank" rel="noopener noreferrer">
              X
            </a>
            <a href={`mailto:${socials.email}`}>Email</a>
          </div>
        </div>
        <div className="foot__fine label">
          <span>© 2026 Eniola Fanegan — Lagos, Nigeria</span>
          <span>Set in Fraunces, Archivo &amp; Space Mono</span>
        </div>
      </div>
    </footer>
  );
}
