import gsap from "gsap";
import React, { useState } from "react";
import { useEffect } from "react";
import { NAV_LINKS } from "./App";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setOpen(false);
    const el = document.getElementById(id.toLowerCase());
    if (el) gsap.to(window, { scrollTo: el.offsetTop, duration: 1.2, ease: "power3.inOut" });
  };

  useEffect(() => {
    gsap.from(".nav__logo", { y: -30, opacity: 0, duration: 1, ease: "power4", delay: 0.1 });
    gsap.from(".nav__link", { y: -20, opacity: 0, stagger: 0.07, duration: 0.8, ease: "power4", delay: 0.2 });
  }, []);

  return (
    <nav className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="nav__logo" onClick={() => scrollTo("hero")}>PJ</div>
      <ul className={`nav__links ${open ? "nav__links--open" : ""}`}>
        {NAV_LINKS.map(l => (
          <li key={l}><button className="nav__link" onClick={() => scrollTo(l)}>{l}</button></li>
        ))}
        <li><a href="mailto:praveenptf@gmail.com" className="nav__cta">Hire Me</a></li>
      </ul>
      <button className={`nav__burger ${open ? "nav__burger--open" : ""}`} onClick={() => setOpen(!open)} aria-label="menu">
        <span /><span /><span />
      </button>
    </nav>
  );
}