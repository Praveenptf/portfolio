import gsap from "gsap";
import { useEffect } from "react";
import { NAV_LINKS } from "./App";

export function Footer() {
  const scrollTop = () => gsap.to(window, { scrollTo: 0, duration: 1.4, ease: "power3.inOut" });
  useEffect(() => {
    gsap.from(".footer__inner", {
      scrollTrigger: { trigger: ".footer", start: "top 90%" },
      y: 40, opacity: 0, duration: 1, ease: "power4"
    });
  }, []);

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__logo" onClick={scrollTop}>PJ</div>
          <div className="footer__links">
            {NAV_LINKS.map(l => (
              <button key={l} className="footer__link" onClick={() => {
                const el = document.getElementById(l.toLowerCase());
                if (el) gsap.to(window, { scrollTo: el.offsetTop, duration: 1.2, ease: "power3.inOut" });
              }}>{l}</button>
            ))}
          </div>
          <p className="footer__copy">© 2025 Praveen John. Built with ♥</p>
          <button className="footer__top" onClick={scrollTop} aria-label="Back to top">↑</button>
        </div>
      </div>
    </footer>
  );
}
