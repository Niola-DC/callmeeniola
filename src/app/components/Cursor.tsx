"use client";

import { useEffect, useRef } from "react";

const LABELS: Record<string, string> = {
  work: "View ↗",
  read: "Read ↗",
  hello: "Say hello",
  link: "",
  quote: "",
};

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!fine || reduce || !dot || !ring || !label) return;

    document.body.classList.add("cur-on");

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
    };

    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onOver = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-cursor]");
      if (!el) return;
      const s = el.getAttribute("data-cursor") || "";
      document.body.setAttribute("data-cur", s);
      label.textContent = LABELS[s] ?? "";
    };
    const onOut = (e: MouseEvent) => {
      const from = e.target as Element | null;
      const to = e.relatedTarget as Element | null;
      if (from?.closest?.("[data-cursor]") && !to?.closest?.("[data-cursor]")) {
        document.body.removeAttribute("data-cur");
        label.textContent = "";
      }
    };
    const onLeave = () => document.body.setAttribute("data-cur-hidden", "");
    const onEnter = () => document.body.removeAttribute("data-cur-hidden");

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      document.body.classList.remove("cur-on");
      document.body.removeAttribute("data-cur");
      document.body.removeAttribute("data-cur-hidden");
    };
  }, []);

  return (
    <>
      <div className="cur" aria-hidden="true" ref={dotRef} />
      <div className="cur-ring" aria-hidden="true" ref={ringRef}>
        <span className="cur-ring__label" ref={labelRef} />
      </div>
    </>
  );
}
