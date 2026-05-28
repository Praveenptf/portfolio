import gsap from "gsap";
import { useRef } from "react";
import { useEffect } from "react";
import { SERVICES } from "./App";

export function Services() {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".svc__label,.svc__heading,.svc__sub", {
        scrollTrigger: { trigger: ".svc", start: "top 70%" },
        y: 40, opacity: 0, stagger: 0.1, duration: 1, ease: "power4"
      });
      gsap.from(".svc-card", {
        scrollTrigger: { trigger: ".svc__grid", start: "top 75%" },
        y: 60, opacity: 0, stagger: 0.1, duration: 0.9, ease: "power4"
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" className="svc section" ref={ref}>
      <div className="container">
        <div className="svc__label section-label">What I Do</div>
        <h2 className="svc__heading section-heading">My <em>Services</em></h2>
        <p className="svc__sub">End-to-end mobile development solutions tailored to your needs.</p>
        <div className="svc__grid">
          {SERVICES.map((s) => (
            <div key={s.title} className="svc-card">
              <div className="svc-card__icon">{s.icon}</div>
              <h3 className="svc-card__title">{s.title}</h3>
              <p className="svc-card__desc">{s.desc}</p>
              <div className="svc-card__arrow">→</div>
              <div className="svc-card__bg" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
