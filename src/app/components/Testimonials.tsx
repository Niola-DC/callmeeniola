import { testimonials } from "../content";

export default function Testimonials() {
  return (
    <section className="section" id="proof" aria-label="Testimonials" data-cursor="quote">
      <div className="wrap grid">
        <p className="runhead reveal">
          <span>§ 06</span>
          <b>Testimonials / Proof</b>
        </p>

        <div className="quotes">
          {testimonials.map((t) => (
            <figure className="quote reveal" key={t.by}>
              <blockquote>{t.quote}</blockquote>
              <figcaption className="label">{t.by}</figcaption>
            </figure>
          ))}
        </div>

        <p className="quotes-note label">Selected feedback from recent work.</p>
      </div>
    </section>
  );
}
