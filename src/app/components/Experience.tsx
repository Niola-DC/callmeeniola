import { experience } from "../content";

export default function Experience() {
  return (
    <section className="section" id="experience" aria-label="Experience">
      <div className="wrap grid">
        <p className="runhead reveal">
          <span>§ 04</span>
          <b>Experience</b>
        </p>

        {experience.map((xp) => (
          <article className="xp reveal" key={xp.year + xp.org}>
            <div className="xp__year">{xp.year}</div>
            <div>
              <h3 className="xp__org">
                {xp.org} <span>· {xp.place}</span>
              </h3>
              <p className="xp__meta label">{xp.meta}</p>
              <p className="xp__summary">{xp.summary}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
