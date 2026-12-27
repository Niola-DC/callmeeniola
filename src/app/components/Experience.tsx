"use client";

import { useEffect, useRef, useState } from "react";
import { Blocks, CodeXml, CreditCard, Pause, Play, Smartphone } from "lucide-react";
import { experience } from "../content";

const icons = { mobile: Smartphone, payments: CreditCard, learning: Blocks, code: CodeXml };
const PINS = 20;
const count = experience.length;
/** The pin each role arrives with, clockwise from the top. */
const arrivesAt = (i: number) => Math.round(((i + 0.5) / count) * PINS - 0.5);

const LAP = 36000; // ms for one lap of the phone track
const STAY = 4500; // ms each role stays on the phone card

const isWide = () => window.matchMedia("(min-width: 1000px)").matches;
const isCalm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Experience as a dial. From 1000px the stage pins: scrolling lights the pins clockwise,
 * and each role arrives with its pin and takes the middle. Below that, the roles travel
 * round a track and a card shows the active one.
 */
export default function Experience() {
  const ref = useRef<HTMLElement>(null);
  const orbit = useRef<HTMLDivElement>(null);
  const turn = useRef(0.02);
  const [active, setActive] = useState(0);
  const [lit, setLit] = useState(arrivesAt(0) + 1);
  const [held, setHeld] = useState(false);

  // desktop: scroll drives the dial
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const first = arrivesAt(0) + 1;
    let raf = 0;
    let newest = 0;

    const update = () => {
      raf = 0;
      if (!isWide()) return;
      if (isCalm()) {
        setLit(PINS);
        return;
      }
      const box = el.getBoundingClientRect();
      const room = box.height - (el.firstElementChild as HTMLElement).offsetHeight;
      const p = Math.min(1, Math.max(0, -box.top / room));
      const now = Math.round(first + Math.min(1, p / 0.7) * (PINS - first));
      el.style.setProperty("--turn", Math.max(0, (p - 0.7) / 0.3).toFixed(3));
      setLit(now);
      const latest = experience.reduce((a, _, i) => (arrivesAt(i) < now ? i : a), 0);
      if (latest !== newest) {
        newest = latest;
        setActive(latest);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // phone: roles travel round the track, only while it is on screen
  useEffect(() => {
    const box = orbit.current;
    if (!box) return;
    const [outer, inner] = Array.from(box.querySelectorAll("path[data-track]")) as SVGPathElement[];
    const roles = Array.from(box.querySelectorAll<HTMLElement>(".dial__sat"));
    const dots = Array.from(box.querySelectorAll<HTMLElement>(".dial__dot"));

    const put = (node: HTMLElement, path: SVGPathElement, at: number) => {
      const scale = box.offsetWidth / 350;
      const point = path.getPointAtLength((((at % 1) + 1) % 1) * path.getTotalLength());
      node.style.transform = `translate(${(point.x * scale).toFixed(1)}px, ${(point.y * scale).toFixed(1)}px)`;
    };
    const place = () => {
      if (!box.offsetWidth) return;
      roles.forEach((n, i) => put(n, outer, turn.current + i / roles.length));
      dots.forEach((n, i) => put(n, inner, 0.22 - turn.current * 1.4 + i / dots.length));
    };

    place();
    window.addEventListener("resize", place);
    const stop = () => window.removeEventListener("resize", place);
    if (held || isCalm()) return stop;

    let raf = 0;
    let last = 0;
    let stayed = 0;
    const tick = (t: number) => {
      raf = requestAnimationFrame(tick);
      const dt = last ? Math.min(250, t - last) : 0;
      last = t;
      turn.current += dt / LAP;
      stayed += dt;
      place();
      if (stayed > STAY) {
        stayed = 0;
        setActive((i) => (i + 1) % count);
      }
    };
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      last = 0;
      if (entry.isIntersecting) raf = requestAnimationFrame(tick);
    });
    seen.observe(box);
    return () => {
      stop();
      seen.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [held]);

  return (
    <section className="dial" id="experience" aria-label="Experience" ref={ref}>
      <div className="dial__stage">
        <h2 className="dial__title">
          <span>Where I&apos;ve worked,</span> and what I did there.
        </h2>

        <div className="dial__field">
          <svg className="dial__face" viewBox="0 0 440 440" aria-hidden="true">
            <g className="dial__rays">
              {Array.from({ length: PINS }, (_, k) => (
                <path key={k} d="M220 42V84" transform={`rotate(${(k * 360) / PINS} 220 220)`} />
              ))}
            </g>
            {Array.from({ length: PINS }, (_, k) => (
              <g key={k} className={`dial__pin${k < lit ? " is-on" : ""}`}>
                <g transform={`rotate(${(k * 360) / PINS} 220 220)`}>
                  <path d="M220 12V32" />
                  <circle cx="220" cy="12" r="5.5" />
                </g>
                <circle
                  className="dial__tick"
                  cx="220"
                  cy="12"
                  r="1.8"
                  transform={`rotate(${((k + 0.5) * 360) / PINS} 220 220)`}
                />
              </g>
            ))}
          </svg>

          <div className="dial__mid">
            {experience.map((xp, i) => (
              <div key={xp.org} className={`dial__say${i === active ? " is-on" : ""}`}>
                <strong>{xp.year}</strong>
                <p>{xp.summary}</p>
              </div>
            ))}
          </div>

          {experience.map((xp, i) => {
            const Icon = icons[xp.icon];
            return (
              <button
                key={xp.org}
                type="button"
                className={`dial__role dial__role--${i}${arrivesAt(i) < lit ? " is-on" : ""}`}
                data-cursor="link"
                aria-current={i === active ? "true" : undefined}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <span className={`dial__tile dial__tile--${xp.icon}`}>
                  <Icon size={36} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span>
                  <span className="dial__org">{xp.org}</span>
                  <span className="dial__job">{xp.role}</span>
                  <span className="dial__when">
                    {xp.dates}, {xp.place}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="dial__orbit" ref={orbit}>
          <svg viewBox="0 0 350 300" aria-hidden="true">
            <path
              data-track
              d="M175 28H232A90 90 0 0 1 322 118V182A90 90 0 0 1 232 272H118A90 90 0 0 1 28 182V118A90 90 0 0 1 118 28Z"
            />
            <path
              data-track
              d="M175 84H206A54 54 0 0 1 260 138V162A54 54 0 0 1 206 216H144A54 54 0 0 1 90 162V138A54 54 0 0 1 144 84Z"
            />
          </svg>
          {experience.map((xp, i) => {
            const Icon = icons[xp.icon];
            return (
              <button
                key={xp.org}
                type="button"
                className={`dial__sat dial__ink--${xp.icon}`}
                aria-label={`${xp.org}, ${xp.year}`}
                aria-current={i === active ? "true" : undefined}
                onClick={() => {
                  setActive(i);
                  setHeld(true);
                }}
              >
                <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
              </button>
            );
          })}
          <span className="dial__dot" />
          <span className="dial__dot" />
          <div className="dial__hub">
            {experience[active].year}
            <button
              type="button"
              className="dial__hold"
              aria-label={held ? "Start the movement" : "Pause the movement"}
              onClick={() => setHeld(!held)}
            >
              {held ? (
                <Play size={18} strokeWidth={1.6} aria-hidden="true" />
              ) : (
                <Pause size={18} strokeWidth={1.6} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div className="dial__cards">
          {experience.map((xp, i) => {
            const Icon = icons[xp.icon];
            return (
              <article key={xp.org} className={`dial__card${i === active ? " is-on" : ""}`}>
                <span className={`dial__cardicon dial__ink--${xp.icon}`}>
                  <Icon size={26} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="dial__org">{xp.org}</h3>
                  <p className="dial__job">{xp.role}</p>
                  <p className="dial__when">
                    {xp.dates}, {xp.place}
                  </p>
                  <p className="dial__text">{xp.summary}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
