export default function About() {
  return (
    <section className="section" id="about" aria-label="About">
      <div className="wrap grid">
        <p className="runhead reveal">
          <span>§ 02</span>
          <b>About</b>
        </p>

        <p className="about-quote reveal">
          Eniola Fanegan is an independent software developer, builder, and{" "}
          <em>creative problem solver</em>.
        </p>

        <p className="about-body measure reveal">
          I craft intuitive digital experiences and help ideas come to life through clean
          code, thoughtful design, and tech that works. Most projects start rough and
          time-boxed — a brief, a deadline, a problem worth solving — and end as something
          real that people can use.
        </p>

        <div className="about-aside reveal">
          <span className="label label--gold">Approach</span>
          <p>
            Small scope. Hard deadlines. Ship, then refine. Every build above went live in
            under a working week.
          </p>
        </div>
      </div>
    </section>
  );
}
