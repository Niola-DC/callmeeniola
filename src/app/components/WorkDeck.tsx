"use client";

import { useEffect, useRef, useState, type CSSProperties, type FocusEvent } from "react";
import Image from "next/image";
import { projects } from "../content";

/**
 * Selected work below 1000px: each card pins under the nav and the next one slides
 * over it. The pinning is pure CSS (position: sticky); the script only sets --d, how
 * many cards lie on top of a card, so covered cards sink back and deepen in colour.
 */
export default function WorkDeck() {
  const ref = useRef<HTMLDivElement>(null);
  const [brief, setBrief] = useState<string | null>(null);

  useEffect(() => {
    const deck = ref.current;
    if (!deck) return;
    const mobile = window.matchMedia("(max-width: 999.98px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;

    const update = () => {
      raf = 0;
      if (!mobile.matches) return;
      const cards = Array.from(deck.querySelectorAll<HTMLElement>(".deck__card"));
      const covered = cards.map((card, i) => {
        const next = cards[i + 1];
        if (!next || reduce.matches) return 0;
        const pin = parseFloat(getComputedStyle(card).top);
        const nextPin = parseFloat(getComputedStyle(next).top);
        const left = next.getBoundingClientRect().top - nextPin;
        return Math.min(1, Math.max(0, 1 - left / (card.offsetHeight + pin - nextPin)));
      });
      cards.forEach((card, i) => {
        const depth = covered.slice(i).reduce((a, b) => a + b, 0);
        card.style.setProperty("--d", depth.toFixed(3));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // keyboard focus can land on a card that is buried: scroll back until it is on top
  const onFocus = (e: FocusEvent<HTMLElement>) => {
    const deck = ref.current;
    const next = e.currentTarget.nextElementSibling;
    if (!deck || !e.target.matches(":focus-visible") || !next?.matches(".deck__card")) return;
    const hidden =
      next.getBoundingClientRect().top < e.target.getBoundingClientRect().bottom;
    if (!hidden) return;
    let y = deck.getBoundingClientRect().top + window.scrollY;
    for (const card of deck.querySelectorAll<HTMLElement>(".deck__card")) {
      if (card === e.currentTarget) break;
      y += card.offsetHeight + parseFloat(getComputedStyle(card).marginBottom);
    }
    window.scrollTo({ top: y - parseFloat(getComputedStyle(e.currentTarget).top) });
  };

  return (
    <div className="deck" ref={ref} style={{ "--n": projects.length } as CSSProperties}>
      {projects.map((p, i) => {
        const open = brief === p.n;
        return (
          <article
            key={p.n}
            className="deck__card"
            style={{ "--i": i } as CSSProperties}
            onFocus={onFocus}
          >
            <div className="deck__shot">
              <Image
                src={p.image}
                alt={`${p.name} — screenshot`}
                fill
                sizes="(max-width: 560px) 92vw, 512px"
              />
            </div>

            <div className="deck__text">
              <h3>{p.name}</h3>
              <p className="deck__meta">
                {p.role}, built in {p.hours}h
              </p>
              <p className="deck__result">
                {typeof p.result === "string" ? p.result : `${p.result.fig} ${p.result.text}`}
              </p>
            </div>

            <div
              className={`deck__brief${open ? " is-open" : ""}`}
              id={`brief-${p.n}`}
              aria-hidden={!open}
            >
              <h4>Problem</h4>
              <p>{p.problem}</p>
              <h4>Approach</h4>
              <p>{p.approach}</p>
              <p className="tech">
                {p.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </p>
            </div>

            <div className="deck__actions">
              <button
                type="button"
                data-cursor="link"
                aria-expanded={open}
                aria-controls={`brief-${p.n}`}
                aria-label={`${open ? "Close" : "Read"} the brief for ${p.name}`}
                onClick={() => setBrief(open ? null : p.n)}
              >
                {open ? "Close the brief" : "Read the brief"}
              </button>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="link"
                aria-label={`Visit site: ${p.name}`}
              >
                Visit site ↗
              </a>
            </div>
          </article>
        );
      })}
      <div className="deck__rest" aria-hidden="true" />
    </div>
  );
}
