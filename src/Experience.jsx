import gsap from "gsap";
import { useRef } from "react";
import { useEffect } from "react";
import { EXPERIENCE } from "./App";

export function Experience() {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".exp__label,.exp__heading", {
        scrollTrigger: { trigger: ".exp", start: "top 70%" },
        y: 40, opacity: 0, stagger: 0.1, duration: 1, ease: "power4"
      });
      gsap.from(".timeline__item", {
        scrollTrigger: { trigger: ".timeline", start: "top 75%" },
        x: -60, opacity: 0, stagger: 0.18, duration: 1, ease: "power4"
      });
      gsap.from(".timeline__line-fill", {
        scrollTrigger: { trigger: ".timeline", start: "top 70%", end: "bottom 60%", scrub: 1 },
        scaleY: 0, transformOrigin: "top center"
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="exp section" ref={ref}>
      <div className="container">
        <div className="exp__label section-label">Journey</div>
        <h2 className="exp__heading section-heading">Work <em>Experience</em></h2>
        <div className="timeline">
          <div className="timeline__track">
            <div className="timeline__line"><div className="timeline__line-fill" /></div>
          </div>
          <div className="timeline__items">
            {EXPERIENCE.map((e, i) => (
              <div key={i} className="timeline__item">
                <div className="timeline__dot" />
                <div className="timeline__card">
                  <div className="timeline__card-top">
                    <span className="timeline__year">{e.year}</span>
                    <span className="timeline__type">{e.type}</span>
                  </div>
                  <h3 className="timeline__role">{e.role}</h3>
                  <div className="timeline__company">{e.company}</div>
                  <p className="timeline__desc">{e.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}