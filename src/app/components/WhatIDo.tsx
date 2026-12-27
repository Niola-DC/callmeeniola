"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { ClipboardList, Compass, Hammer, Sprout } from "lucide-react";
import { services } from "../content";

const icons = { plan: ClipboardList, build: Hammer, advise: Compass, coach: Sprout };
const last = services.length - 1;
const isWide = () => window.matchMedia("(min-width: 1000px)").matches;

/**
 * What I do: the parts of a service flow into Eniola and come out as what the client
 * gets. From 1000px the stage pins and scrolling moves through the services; below
 * that, tapping an icon does.
 */
export default function WhatIDo() {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;

    const update = () => {
      raf = 0;
      if (!isWide()) return;
      const box = el.getBoundingClientRect();
      const room = box.height - (el.firstElementChild as HTMLElement).offsetHeight;
      const p = Math.min(1, Math.max(0, -box.top / room));
      el.style.setProperty("--p", p.toFixed(3)); // drives the ring and the progress lines
      setStep(Math.min(last, Math.floor(p * services.length)));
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

  const pick = (i: number) => {
    const el = ref.current;
    if (!el) return;
    if (!isWide()) {
      el.style.setProperty("--p", String(i / last));
      setStep(i);
      return;
    }
    const box = el.getBoundingClientRect();
    const room = box.height - (el.firstElementChild as HTMLElement).offsetHeight;
    // html sets smooth scrolling, and turns it off for reduced motion
    window.scrollTo({ top: window.scrollY + box.top + (room * (i + 0.45)) / services.length });
  };

  const on = (i: number) => (i === step ? " is-on" : i > step ? " is-next" : "");

  return (
    <section
      className="svc"
      id="do"
      aria-label="What I do"
      ref={ref}
      style={{ "--n": services.length } as CSSProperties}
    >
      <div className="svc__stage">
        <h2 className="svc__title">
          <span>What I do</span> Four ways to work with me.
        </h2>

        <div className="svc__flow">
          <div className="svc__panels">
            {services.map((s, i) => (
              <ul
                key={s.name}
                className={`svc__panel${on(i)}`}
                aria-label={`${s.name}: what's included`}
                style={{ "--row": `${rowHeight(s.items.length)}%` } as CSSProperties}
              >
                {s.items.map((item, k) => (
                  <li key={item.title} style={{ "--k": k } as CSSProperties}>
                    <div className="svc__item">
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            ))}
          </div>

          <div className="svc__wires" aria-hidden="true">
            {services.map((s, i) => (
              <svg
                key={s.name}
                className={on(i).trim()}
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                {s.items.map((item, k) => {
                  const y = 50 + (k - (s.items.length - 1) / 2) * rowHeight(s.items.length);
                  return (
                    <path
                      key={item.title}
                      d={`M0 ${y}C52 ${y} 48 50 100 50`}
                      vectorEffect="non-scaling-stroke"
                    />
                  );
                })}
              </svg>
            ))}
          </div>

          <div className="svc__me">
            <svg className="svc__ring" viewBox="0 0 200 200" aria-hidden="true">
              <circle cx="100" cy="100" r="87" strokeDasharray="0.1 9.01" />
              <circle cx="100" cy="100" r="96" strokeDasharray="0.1 10.95" opacity="0.5" />
            </svg>
            <div className="svc__face">
              <Image
                src="/images/eniola-cutout.webp"
                alt="Eniola Fanegan"
                width={1200}
                height={1799}
                sizes="(min-width: 1600px) 334px, 252px"
              />
            </div>
          </div>

          <div className="svc__arrow" aria-hidden="true" />

          <div className="svc__tiles" aria-hidden="true">
            {services.map((s, i) => {
              const Icon = icons[s.icon];
              return (
                <div key={s.name} className={`svc__tile svc__tile--${s.icon}${on(i)}`}>
                  <Icon strokeWidth={1.6} />
                </div>
              );
            })}
          </div>

          <div className="svc__outs">
            {services.map((s, i) => (
              <div key={s.name} className={`svc__out${on(i)}`}>
                <h3>{s.name}</h3>
                <p>{s.outcome}</p>
                <a href="#contact" data-cursor="link">
                  Talk to me about {s.name.toLowerCase()}
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="svc__tabs" role="group" aria-label="Services">
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <button
                key={s.name}
                type="button"
                data-cursor="link"
                aria-label={s.name}
                aria-current={i === step ? "true" : undefined}
                style={{ "--i": i } as CSSProperties}
                onClick={() => pick(i)}
              >
                <span className="svc__tabicon">
                  <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span className="svc__long">{s.name}</span>
                <span className="svc__short">{s.short}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Height of one card row, as a % of the diagram: fewer cards sit further apart. */
function rowHeight(count: number) {
  return Math.min(30, 20 + (5 - count) * 3.5);
}
