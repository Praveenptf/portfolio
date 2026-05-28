import { useRef } from "react";
import gsap from "gsap";
import { useEffect } from "react";  

export function About() {
  const ref = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about__label", { scrollTrigger: { trigger: ".about", start: "top 70%" }, y: 30, opacity: 0, duration: 0.8, ease: "power4" });
      gsap.from(".about__heading", { scrollTrigger: { trigger: ".about", start: "top 65%" }, y: 50, opacity: 0, duration: 1, ease: "power4", delay: 0.1 });
      gsap.from(".about__text", { scrollTrigger: { trigger: ".about", start: "top 60%" }, y: 40, opacity: 0, duration: 1, ease: "power3", delay: 0.2 });
      gsap.from(".about__stat", { scrollTrigger: { trigger: ".about__stats", start: "top 75%" }, y: 40, opacity: 0, stagger: 0.12, duration: 0.8, ease: "power4" });
      gsap.from(".about__image-wrap", { scrollTrigger: { trigger: ".about", start: "top 60%" }, x: 80, opacity: 0, duration: 1.2, ease: "power4" });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="about section" ref={ref}>
      <div className="about__bg-line" />
      <div className="container">
        <div className="about__grid">
          <div className="about__left">
            <div className="about__label section-label">About Me</div>
            <h2 className="about__heading section-heading">
              Crafting digital<br /><em>experiences</em> that matter
            </h2>
            <p className="about__text">
              Passionate Flutter Developer with experience building scalable mobile applications using Flutter, Firebase, REST APIs, BLoC, Clean Architecture, and modern UI systems. Focused on creating smooth, production-ready Android and iOS applications.
            </p>
            <div className="about__stats">
              {[["2+", "Years Experience"], ["10+", "Projects Delivered"], ["12+", "Technologies"], ["100%", "Client Satisfaction"]].map(([num, label]) => (
                <div key={label} className="about__stat">
                  <span className="about__stat-num">{num}</span>
                  <span className="about__stat-label">{label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="about__right">
            <div className="about__image-wrap">
              <div className="about__image-placeholder">
                <div className="about__image-inner">
                  <span className="about__image-icon"></span>
                  <p>Praveen John</p>
                  <small>Flutter Developer</small>
                </div>
              </div>
              <div className="about__badge about__badge--1">
                <span>⚡</span> Flutter Expert
              </div>
              <div className="about__badge about__badge--2">
                <span>🔥</span> Firebase Pro
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
