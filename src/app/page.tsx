import Cursor from "./components/Cursor";
import Reveals from "./components/Reveals";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import SelectedWork from "./components/SelectedWork";
import About from "./components/About";
import WhatIDo from "./components/WhatIDo";
import Experience from "./components/Experience";
import Writing from "./components/Writing";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import SiteFooter from "./components/SiteFooter";

export default function Page() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Cursor />
      <Reveals />

      <Nav />

      <main id="main">
        <span id="top" />
        <Hero />
        <SelectedWork />
        <About />
        <WhatIDo />
        <Experience />
        <Writing />
        <Testimonials />
        <Contact />
      </main>

      <SiteFooter />
    </>
  );
}
