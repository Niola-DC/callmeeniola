import Image from "next/image";

export default function Hero() {
  return (
    <section className="section hero" id="hero" aria-label="Introduction">
      <div className="hero__strip hero__strip--top">
        <span>Eniola Fanegan</span>
        <span className="gold">Portfolio — Vol. 01</span>
        <span>Lagos · 2026</span>
      </div>

      <div className="hero__center">
        <p className="hero__kicker">Software Engineer —</p>
        <span className="hero__line">
          building digital products<span className="dot">.</span>
        </span>

        <div className="hero__portrait">
          <div className="hero__portrait__frame">
            <Image
              className="hero__portrait__img"
              src="/images/eniola.jpg"
              alt="Eniola Fanegan"
              width={460}
              height={460}
              priority
              sizes="(max-width: 900px) 220px, 460px"
            />
          </div>
        </div>
      </div>

      <div className="hero__strip hero__strip--bottom">
        <span>Available for work</span>
        <span>4 selected projects</span>
        <span className="gold">Scroll ↓</span>
      </div>
    </section>
  );
}
