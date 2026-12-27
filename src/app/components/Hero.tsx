"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import Image from "next/image";
import { CodeXml, Folder, Smartphone, SquareTerminal, TrendingUp } from "lucide-react";
import { projects } from "../content";

type Mode = "engineer" | "portfolio";

const modes = [
  { id: "engineer", label: "Engineer", Icon: SquareTerminal },
  { id: "portfolio", label: "Portfolio", Icon: Folder },
] as const;

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** One giant word; each letter rolls in and out behind the baseline, one after another. */
function Word({ id, active }: { id: Mode; active: boolean }) {
  return (
    <div className={`hero__word hero__word--${id}${active ? " is-on" : ""}`}>
      {id.split("").map((letter, i) => (
        <span key={i} style={{ "--i": i } as CSSProperties}>
          {letter}
        </span>
      ))}
    </div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<Mode>("engineer");

  // --p: how far the hero has scrolled away (0 → 1); the CSS fades everything but the portrait with it
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const { top, height } = el.getBoundingClientRect();
      const p = prefersReducedMotion() ? 0 : Math.min(1, Math.max(0, -top / height));
      el.style.setProperty("--p", p.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // --mx / --my: pointer position (-1 → 1) for the slight parallax
  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion()) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    el.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  };

  return (
    <section
      className="hero"
      id="hero"
      aria-label="Introduction"
      ref={ref}
      onMouseMove={onMouseMove}
    >
      <h1 className="sr-only">Eniola Fanegan, software engineer</h1>

      <div className="hero__words" aria-hidden="true">
        <Word id="engineer" active={mode === "engineer"} />
        <Word id="portfolio" active={mode === "portfolio"} />
      </div>

      <Image
        className="hero__portrait"
        src="/images/eniola-cutout.webp"
        alt="Eniola Fanegan, smiling with arms crossed"
        width={1200}
        height={1799}
        priority
        sizes="(max-width: 900px) 128vw, 50vw"
      />

      <div className="hero__chip hero__chip--stack">
        <CodeXml size={18} aria-hidden="true" />
        React + React Native
      </div>
      <div className="hero__chip hero__chip--now">
        <Smartphone size={18} aria-hidden="true" />
        Now building mobile
      </div>
      <div className="hero__chip hero__chip--result">
        <TrendingUp size={18} aria-hidden="true" />
        +38% client enquiries
      </div>

      <div className="hero__intro">
        <div className="hero__fade">
          <div className="hero__say">
            <p aria-hidden={mode !== "engineer"}>
              I scope the rough idea.
              <br />
              <span>I ship it in code.</span>
            </p>
            <p aria-hidden={mode !== "portfolio"}>
              Four selected projects.
              <br />
              <span>62 hours of build time.</span>
            </p>
          </div>
          <p className="hero__status">Eniola Fanegan, Lagos. Available for work</p>
        </div>

        <div className="hero__switch" role="group" aria-label="Headline">
          {modes.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              data-cursor="link"
              aria-pressed={mode === id}
              onClick={() => setMode(id)}
            >
              <Icon size={17} aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="hero__stats hero__fade">
        <p>
          <strong>{projects.length}</strong> selected projects
        </p>
        <p>
          <strong>8h</strong> fastest build
        </p>
        <a href="#work" data-cursor="link">
          See the work
        </a>
      </div>
    </section>
  );
}
