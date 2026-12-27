"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { projects, type Project } from "../content";
import WorkDeck from "./WorkDeck";

function ResultValue({ result }: { result: Project["result"] }) {
  if (typeof result === "string") return <>{result}</>;
  return (
    <>
      <span className="fig">{result.fig}</span>
      {result.text}
    </>
  );
}

export default function SelectedWork() {
  const [active, setActive] = useState(0);
  const shotRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ticking = false;

    const sync = () => {
      ticking = false;
      const mid = window.innerHeight / 2;
      let bestI = 0;
      let bestD = Infinity;
      shotRefs.current.forEach((s, i) => {
        if (!s) return;
        const r = s.getBoundingClientRect();
        const d = Math.abs((r.top + r.bottom) / 2 - mid);
        if (d < bestD) {
          bestD = d;
          bestI = i;
        }
      });
      setActive(bestI);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(sync);
      }
    };

    // only drive from scroll on the large-screen pinned layout
    const mq = window.matchMedia("(min-width: 1000px)");
    const attach = () => {
      if (mq.matches && !reduce) {
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        sync();
      }
    };
    const detach = () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
    attach();
    mq.addEventListener("change", () => {
      detach();
      attach();
    });
    return detach;
  }, []);

  const goTo = useCallback((i: number) => {
    setActive(i);
    shotRefs.current[i]?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
      block: "center",
    });
  }, []);

  return (
    <section className="section work" id="work" aria-label="Selected work">
      <div className="wrap grid work__head">
        <p className="runhead reveal">
          <span>§ 01</span>
          <b>Selected Work</b>
        </p>
      </div>

      <div className="wrap">
        {/* below 1000px: stacking cards. From 1000px: the pinned layout. CSS shows one of the two. */}
        <WorkDeck />

        <div className="work__stage">
          {/* LEFT — pinned, cross-fading text */}
          <div className="work__panel">
            <ol className="wmarks" aria-label="Project navigator">
              {projects.map((p, i) => (
                <li key={p.n}>
                  <button
                    type="button"
                    className={`wmark${active === i ? " is-active" : ""}`}
                    aria-label={`Show project ${p.n} — ${p.name}`}
                    onClick={() => goTo(i)}
                  >
                    {p.n}
                  </button>
                </li>
              ))}
            </ol>

            <div className="work__stack">
              {projects.map((p, i) => (
                <article
                  key={p.n}
                  className={`wtext${active === i ? " is-active" : ""}`}
                  data-i={i}
                >
                  <span className="wtext__num" aria-hidden="true">
                    {p.n}
                  </span>
                  <span className="spread__index">{p.index}</span>
                  <h3 className="spread__title">
                    {p.name}
                    <small>{p.meta}</small>
                  </h3>
                  <div className="brief">
                    <div className="brief__row">
                      <span className="brief__k">Problem</span>
                      <span className="brief__v">{p.problem}</span>
                    </div>
                    <div className="brief__row">
                      <span className="brief__k">Approach</span>
                      <span className="brief__v">{p.approach}</span>
                    </div>
                    <div className="brief__row">
                      <span className="brief__k">Result</span>
                      <span className="brief__v">
                        <ResultValue result={p.result} />
                      </span>
                    </div>
                  </div>
                  <p className="tech">
                    {p.tech.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </p>
                  <a
                    className="work-visit"
                    data-cursor="link"
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit site ↗
                  </a>
                </article>
              ))}
            </div>
          </div>

          {/* RIGHT — scrolling previews */}
          <div className="work__scroller">
            {projects.map((p, i) => (
              <figure
                key={p.n}
                className="wshot"
                data-i={i}
                ref={(el) => {
                  shotRefs.current[i] = el;
                }}
              >
                <a
                  className="plate"
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="work"
                  aria-label={`Visit ${p.name}`}
                >
                  <Image
                    className="plate__img"
                    src={p.image}
                    alt={`${p.name} — screenshot`}
                    fill
                    sizes="(max-width: 1000px) 100vw, 46vw"
                  />
                </a>
                <figcaption>{p.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
