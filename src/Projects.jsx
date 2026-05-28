import gsap from "gsap";
import { useRef, useState, useEffect } from "react";
import { PROJECTS } from "./App";

/**
 * Split text into characters and words for staggered animation
 * This mimics Splitting.js behavior
 */
function splitText(text) {
  return text
    .split("")
    .map((char, i) => (
      <span key={i} className="char" style={{ "--char-index": i }}>
        {char === " " ? "\u00a0" : char}
      </span>
    ));
}

function splitWords(text) {
  return text
    .split(" ")
    .map((word, i) => (
      <span key={i} className="word" style={{ "--word-index": i }}>
        {word}
      </span>
    ))
    .reduce((acc, el, i, arr) => {
      acc.push(el);
      if (i < arr.length - 1) acc.push(" ");
      return acc;
    }, []);
}

export function Projects() {
  const ref = useRef(null);
  const [hoveredId, setHoveredId] = useState(null);
  const cardRefs = useRef({});

  // GSAP scroll animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".projects__label,.projects__heading", {
        scrollTrigger: { trigger: ".projects", start: "top 70%" },
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power4"
      });
      gsap.from(".project-card", {
        scrollTrigger: { trigger: ".projects__list", start: "top 75%" },
        y: 80,
        opacity: 0,
        stagger: 0.12,
        duration: 1,
        ease: "power4"
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  const handleCardHover = (id, isHovering) => {
    setHoveredId(isHovering ? id : null);

    const card = cardRefs.current[id];
    if (!card) return;

    if (isHovering) {
      // Animate in: overlays slide in, text reveals
      gsap.to(card, { duration: 0.01 });
      
      // Text reveal animations
      const chars = card.querySelectorAll("h3 .char");
      const words = card.querySelectorAll("p .word");
      
      gsap.to(chars, {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.05,
        ease: "cubic-bezier(0.38, 0.26, 0.05, 1.07)",
        delay: 0.1
      });
      
      gsap.to(words, {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.015,
        ease: "cubic-bezier(0.38, 0.26, 0.05, 1.07)",
        delay: 0.1
      });
    } else {
      // Animate out: text fades, overlays slide back
      const chars = card.querySelectorAll("h3 .char");
      const words = card.querySelectorAll("p .word");
      
      gsap.to(chars, {
        opacity: 0,
        y: 20,
        duration: 0.5,
        stagger: 0.03,
        ease: "power2.in"
      });
      
      gsap.to(words, {
        opacity: 0,
        y: 20,
        duration: 0.5,
        stagger: 0.01,
        ease: "power2.in"
      });
    }
  };

  return (
    <section id="projects" className="projects section" ref={ref}>
      <div className="container">
        <div className="projects__label section-label">My Work</div>
        <h2 className="projects__heading section-heading">
          Featured <em>Projects</em>
        </h2>
        <div className="projects__list">
          {PROJECTS.map((p) => (
            <div
              key={p.id}
              ref={(el) => (cardRefs.current[p.id] = el)}
              className={`project-card project-card--split ${
                hoveredId === p.id ? "project-card--hovered" : ""
              }`}
              style={{
                "--card-color": p.color,
                "--card-accent": p.accent,
                "--cover-timing": "0.5s",
                "--cover-ease": "cubic-bezier(0.66, 0.08, 0.19, 0.97)",
                "--cover-stagger": "0.15s",
                "--text-timing": "0.75s",
                "--text-stagger": "0.015s",
                "--text-ease": "cubic-bezier(0.38, 0.26, 0.05, 1.07)",
                "--title-stagger": "0.05s",
                "--highlight": p.accent
              }}
              onMouseEnter={() => handleCardHover(p.id, true)}
              onMouseLeave={() => handleCardHover(p.id, false)}
              onFocus={() => handleCardHover(p.id, true)}
              onBlur={() => handleCardHover(p.id, false)}
              tabIndex="0"
              data-cursor-type="card"
            >
              {/* Background image with optional asset image prop */}
              <div
                className="project-card__image-bg"
                style={{
                  background: p.gradient,
                  backgroundImage: p.image ? `url(${p.image})` : undefined,
                  backgroundSize: "cover",
                  backgroundPosition: "center"
                }}
              />

              {/* Split hover overlays - top and bottom */}
              <div className="project-card__overlay project-card__overlay--top" />
              <div className="project-card__overlay project-card__overlay--bottom" />

              {/* Content wrapper */}
              <div className="project-card__content">
                <div className="project-card__top">
                  <span className="project-card__tag">{p.tag}</span>
                  <span className="project-card__num">0{p.id}</span>
                </div>

                {/* Split title text */}
                <h3 className="project-card__title">{splitText(p.title)}</h3>

                {/* Split description text */}
                <p className="project-card__desc">{splitWords(p.desc)}</p>

                <div className="project-card__stack">
                  {p.stack.map((s) => (
                    <span key={s} className="project-card__tech">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-card__actions">
             
             
              </div>

              <div className="project-card__glow" />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        /* ── Split Hover Card Styles ──────────────────── */
        .project-card--split {
          position: relative;
          aspect-ratio: 9/12;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          border-radius: 8px;
          box-shadow: 
            rgba(255,255,255,0.3) 0 5vw 6vw -8vw,
            rgba(255,255,255,0) 0 4.5vw 5vw -6vw,
            rgba(50, 50, 80, 0.5) 0px 4vw 8vw -2vw, 
            rgba(0, 0, 0, 0.8) 0px 4vw 5vw -3vw;
          transition: box-shadow 1s var(--cover-ease);
        }

        .project-card--split:hover,
        .project-card--split:focus {
          box-shadow: 
            var(--highlight) 0 5vw 6vw -9vw,
            var(--highlight) 0 5.5vw 5vw -7.5vw,
            rgba(50, 50, 80, 0.5) 0px 4vw 8vw -2vw, 
            rgba(0, 0, 0, 0.8) 0px 4vw 5vw -3vw;
        }

        /* Background image layer */
        .project-card__image-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
          transition: all 0.8s cubic-bezier(0.66, 0.08, 0.19, 0.97);
        }

        .project-card--split:hover .project-card__image-bg {
          transform: scale(1.1);
        }

        /* Split overlay covers */
        .project-card__overlay {
          content: "";
          width: 100%;
          height: 50%;
          top: 0;
          left: 0;
          background: rgba(0, 0, 0, 0.5);
          position: absolute;
          transform-origin: left;
          transform: scaleX(0);
          transition: all var(--cover-timing) var(--cover-ease);
          z-index: 1;
        }

        .project-card__overlay--bottom {
          transition-delay: var(--cover-stagger);
          top: 50%;
        }

        .project-card--split:hover .project-card__overlay,
        .project-card--split:focus .project-card__overlay {
          transform: scaleX(1);
        }

        /* Content positioning */
        .project-card__content {
          position: relative;
          z-index: 2;
          padding: 2rem;
          display: flex;
          flex-direction: column;
          height: 100%;
        }

        /* Title with character splitting */
        .project-card__title {
          font-family: var(--font-display);
          font-size: 1.7rem;
          font-weight: 900;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: var(--text);
          margin-bottom: 0.75rem;
          line-height: 1.1;
          min-height: 3.5rem;
        }

        .project-card__title .char {
          display: inline-block;
          opacity: 0;
          transform: translateY(20px);
          color: inherit;
          transition-property: transform, opacity, color;
          transition-timing-function: var(--text-ease);
          transition-duration: var(--text-timing), var(--text-timing), calc(var(--text-timing)*2);
        }

        /* Description with word splitting */
        .project-card__desc {
          font-size: 0.95rem;
          font-weight: 300;
          letter-spacing: 0.02em;
          line-height: 1.7;
          color: var(--text-2);
          margin-bottom: 1.25rem;
        }

        .project-card__desc .word {
          display: inline-block;
          opacity: 0;
          transform: translateY(20px);
          color: inherit;
          transition-property: transform, opacity, color;
          transition-timing-function: var(--text-ease);
          transition-duration: var(--text-timing), var(--text-timing), calc(var(--text-timing)*2);
        }

        /* Tech stack */
        .project-card__stack {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          margin-bottom: 1.5rem;
          margin-top: auto;
        }

        .project-card__tech {
          padding: 0.22rem 0.625rem;
          background: rgba(73, 103, 126, 0.2);
          border-radius: 2px;
          font-family: var(--font-mono);
          font-size: 0.68rem;
          font-weight: 400;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--accent-light);
          border: 1px solid rgba(207, 233, 247, 0.12);
        }

        /* Actions */
        .project-card__actions {
          display: flex;
          gap: 0.75rem;
          z-index: 2;
        }

        .project-card__btn {
          padding: 0.45rem 1.125rem;
          background: rgba(73, 103, 126, 0.2);
          border: 1px solid rgba(207, 233, 247, 0.15);
          border-radius: 3px;
          font-family: var(--font-display);
          font-size: 0.82rem;
          font-weight: 800;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text);
          transition: background 0.2s, border-color 0.2s, transform 0.2s;
          display: flex;
          align-items: center;
          gap: 0.4rem;
          cursor: pointer;
        }

        .project-card__btn span {
          transition: transform 0.2s;
        }

        .project-card__btn:hover {
          background: rgba(73, 103, 126, 0.4);
          transform: translateY(-1px);
          border-color: rgba(207, 233, 247, 0.4);
        }

        .project-card__btn:hover span {
          transform: translateX(3px);
        }

        .project-card__btn--outline {
          background: transparent;
        }

        .project-card__glow {
          position: absolute;
          inset: -100%;
          background: radial-gradient(circle at center, rgba(144, 174, 208, 0.12), transparent 70%);
          opacity: 0;
          transition: opacity 0.5s;
          pointer-events: none;
          z-index: 1;
        }

        .project-card--split:hover .project-card__glow {
          opacity: 1;
        }

        /* Responsive */
        @media (max-width: 600px) {
          .project-card--split {
            aspect-ratio: auto;
            min-height: 500px;
          }
        }
      `}</style>
    </section>
  );
}