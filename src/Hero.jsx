import gsap from "gsap";
import { useEffect, useRef } from "react";
import { TECH_ICONS } from "./App";

export function Hero() {
  const ref = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;
    let mouse = { x: W / 2, y: H / 2 };

    const onResize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    const onMove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMove);

    const COLS = Math.floor(W / 80);
    const ROWS = Math.floor(H / 80);
    const dots = [];
    for (let r = 0; r <= ROWS; r++) {
      for (let c = 0; c <= COLS; c++) {
        dots.push({ x: (c / COLS) * W, y: (r / ROWS) * H, size: Math.random() * 1.5 + 0.5 });
      }
    }

    let frame = 0;
    const animate = () => {
      ctx.clearRect(0, 0, W, H);
      frame++;
      dots.forEach(d => {
        const dx = mouse.x - d.x, dy = mouse.y - d.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const glow = Math.max(0, 1 - dist / 300);
        const pulse = Math.sin(frame * 0.02 + d.x * 0.01) * 0.3 + 0.7;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.size * (1 + glow * 2), 0, Math.PI * 2);
        // Frosted blue particle color
        ctx.fillStyle = `rgba(144,174,208,${(0.12 + glow * 0.45) * pulse})`;
        ctx.fill();
        // Glow ring on hover
        if (glow > 0.3) {
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.size * (2 + glow * 3), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(207,233,247,${glow * 0.08})`;
          ctx.fill();
        }
      });
      requestAnimationFrame(animate);
    };
    animate();

    // GSAP entrance
    const tl = gsap.timeline({ delay: 0.2 });
    tl.from(".hero__eyebrow", { y: 30, opacity: 0, duration: 1, ease: "power4" })
      .from(".hero__name span", { y: 80, opacity: 0, stagger: 0.06, duration: 1.2, ease: "power4" }, 0.2)
      .from(".hero__role", { x: -40, opacity: 0, duration: 1, ease: "power4" }, 0.6)
      .from(".hero__tagline", { y: 20, opacity: 0, duration: 1, ease: "power3" }, 0.9)
      .from(".hero__btns a", { y: 30, opacity: 0, stagger: 0.1, duration: 0.8, ease: "power4" }, 1.1)
      .from(".hero__float", { scale: 0, opacity: 0, stagger: 0.1, duration: 0.8, ease: "back.out(2)" }, 1.2);

    gsap.to(".hero__float", {
      y: "random(-15,15)", x: "random(-8,8)", rotation: "random(-8,8)",
      duration: "random(2,4)", ease: "sine.inOut", yoyo: true, repeat: -1, stagger: 0.3
    });

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <section id="hero" className="hero" ref={ref}>
      <canvas ref={canvasRef} className="hero__canvas" />
      <div className="hero__gradient" />
      <div className="hero__content">
        <div className="hero__eyebrow">✦ Available for opportunities</div>
        <h1 className="hero__name">
          {"Praveen".split("").map((ch, i) => <span key={i}>{ch}</span>)}
           {"John".split("").map((ch, i) => <span key={`j${i}`} className="hero__name--accent">{ch}</span>)}
        </h1>
        <div className="hero__role">Flutter Developer &nbsp;·&nbsp; Android &amp; iOS</div>
        <p className="hero__tagline">
          I build high-performance, scalable, and visually polished<br />
          mobile applications with Flutter.
        </p>
        <div className="hero__btns">
          <a href="#projects" className="btn btn--primary" onClick={e => { e.preventDefault(); gsap.to(window, { scrollTo: document.getElementById("projects").offsetTop, duration: 1.2, ease: "power3.inOut" }); }}>
            <span>View Projects</span><i>→</i>
          </a>
          <a href="#contact" className="btn btn--ghost" onClick={e => { e.preventDefault(); gsap.to(window, { scrollTo: document.getElementById("contact").offsetTop, duration: 1.2, ease: "power3.inOut" }); }}>
            <span>Contact Me</span>
          </a>
        </div>
      </div>
      {TECH_ICONS.map((t, i) => (
        <div key={i} className="hero__float" style={{ left: `${t.x}%`, top: `${t.y}%` }}>
          {t.label}
        </div>
      ))}
      <div className="hero__scroll-hint">
        <span>Scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  );
}
