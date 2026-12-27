"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "Home", id: "top", section: "hero" },
  { label: "Work", id: "work", section: "work" },
  { label: "About", id: "about", section: "about" },
  { label: "Experience", id: "experience", section: "experience" },
  { label: "Writing", id: "writing", section: "writing" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setScrolled(window.scrollY > 24);
      // the current section is the last linked one whose top has passed 40% of the viewport
      const line = window.innerHeight * 0.4;
      let current = "hero";
      for (const { section } of [...links, { section: "contact" }]) {
        const el = document.getElementById(section);
        if (el && el.getBoundingClientRect().top <= line) current = section;
      }
      setActive(current);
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

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`nav${scrolled ? " is-scrolled" : ""}`}>
      <a className="brand" href="#top" data-cursor="link" aria-label="Irem — home">
        irem
      </a>

      <nav className="nav__links" aria-label="Primary">
        {links.map((l) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            data-cursor="link"
            aria-current={active === l.section ? "location" : undefined}
          >
            {l.label}
          </a>
        ))}
      </nav>

      <a className="nav__talk" href="#contact" data-cursor="link">
        Let’s talk
      </a>

      <button
        className="nav__toggle"
        type="button"
        aria-expanded={open}
        aria-controls="nav-menu"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? "Close" : "Menu"}
      </button>

      <nav className="nav__menu" id="nav-menu" aria-label="Menu" hidden={!open}>
        {[...links, { label: "Let’s talk", id: "contact" }].map((l) => (
          <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
