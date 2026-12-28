"use client";

import { useEffect, useRef } from "react";
import { socials } from "../content";

/**
 * The closing section slides over the one before it, which holds still, shrinks and
 * dims. Everything follows the scroll, so it plays in reverse on the way back up.
 */
export default function Contact() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    const under = el?.previousElementSibling as HTMLElement | null;
    if (!el || !under) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const raw = Math.min(1, Math.max(0, 1 - el.getBoundingClientRect().top / window.innerHeight));
      const p = raw > 0.998 ? 1 : raw;
      el.style.setProperty("--in", p.toFixed(4));
      under.style.setProperty("--out", p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    // held by its bottom edge, so it is always read to the end before being covered
    const measure = () => {
      under.style.setProperty("--stick", `${window.innerHeight - under.offsetHeight}px`);
      under.style.setProperty("--from", `${under.offsetHeight - window.innerHeight / 2}px`);
      onScroll();
    };

    under.classList.add("is-under");
    measure();
    const size = new ResizeObserver(measure);
    size.observe(under);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      size.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      under.classList.remove("is-under");
    };
  }, []);

  return (
    <section className="section contact" id="contact" aria-label="Contact" ref={ref}>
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
