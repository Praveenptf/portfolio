import { useRef, useState } from "react";
import gsap from "gsap";
import { useEffect } from "react";
import { SKILLS } from "./App";

export function Skills() {
  const ref = useRef(null);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".skills__label,.skills__heading,.skills__sub", {
        scrollTrigger: { trigger: ".skills", start: "top 70%" },
        y: 40, opacity: 0, stagger: 0.1, duration: 1, ease: "power4"
      });
      gsap.from(".skill-card", {
        scrollTrigger: { trigger: ".skills__grid", start: "top 75%" },
        y: 60, opacity: 0, stagger: 0.07, duration: 0.9, ease: "power4"
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" className="skills section" ref={ref}>
      <div className="container">
        <div className="skills__label section-label">Tech Stack</div>
        <h2 className="skills__heading section-heading">Tools I <em>master</em></h2>
        <p className="skills__sub">Building production-grade apps with a carefully curated technology stack.</p>
        <div className="skills__grid">
          {SKILLS.map((sk) => (
            <div
              key={sk.name}
              className={`skill-card ${active === sk.name ? "skill-card--active" : ""}`}
              onMouseEnter={() => setActive(sk.name)}
              onMouseLeave={() => setActive(null)}
            >
              <div className="skill-card__icon">{sk.icon}</div>
              <div className="skill-card__name">{sk.name}</div>
              <div className="skill-card__cat">{sk.cat}</div>
              <div className="skill-card__glow" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
