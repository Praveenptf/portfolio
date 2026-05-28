import { useEffect, useRef, useState, useCallback } from "react";
import "./App.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { About } from "./About";
import ImageRing from "./ImageRing";
import { Skills } from "./Skills";
import { Projects } from "./Projects";
import { Experience } from "./Experience";
import { Services } from "./Services";
import { Contact } from "./Contact";
import { Footer } from "./Footer";  


gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// ── Data ─────────────────────────────────────────────────────
export const NAV_LINKS = ["About", "Skills", "Projects", "Experience", "Services", "Contact"];

export const SKILLS = [
  { name: "Flutter", icon: "⚡", cat: "Core" },
  { name: "Dart", icon: "◆", cat: "Core" },
  { name: "Firebase", icon: "🔥", cat: "Backend" },
  { name: "REST API", icon: "⇄", cat: "Backend" },
  { name: "BLoC", icon: "◉", cat: "Architecture" },
  { name: "GetX", icon: "⬡", cat: "Architecture" },
  { name: "Clean Arch", icon: "⬢", cat: "Architecture" },
  { name: "Spring Boot", icon: "☘", cat: "Backend" },
  { name: "WordPress", icon: "◈", cat: "Web" },
  { name: "Git", icon: "⑂", cat: "Tools" },
  { name: "UI/UX", icon: "✦", cat: "Design" },
  { name: "Figma", icon: "◐", cat: "Design" },
];

export const PROJECTS = [
  {
    id: 1, title: "Education App", tag: "Mobile · Flutter",
    desc: "Interactive learning platform with video lectures, quizzes, and progress tracking for students.",
    stack: ["Flutter", "UI/UX", "BLoC", "Python"],
    color: "#D7E5EE",
    gradient: "linear-gradient(135deg,rgba(34,56,76,0.7) 0%,rgba(73,103,126,0.25) 100%)",
    accent: "#D7E5EE",
    image: "src/assets/imat.jpeg",
  },
  {
    id: 2, title: "B2B Platform", tag: "Enterprise · Flutter",
    desc: "Scalable B2B ordering system with role-based access, analytics dashboard, and offline support.",
    stack: ["Flutter", "Python", "BLoC", "Razorpay"],
    color: "#D7E5EE",
    gradient: "linear-gradient(135deg,rgba(49,75,97,0.75) 0%,rgba(34,56,76,0.3) 100%)",
    accent: "#D7E5EE",
    image: "src/assets/dream1.jpeg",
  },
  {
    id: 3, title: "eCommerce App", tag: "Mobile · Flutter",
    desc: "End-to-end shopping app with product browsing, cart management, secure payments, and order tracking.",
    stack: ["Flutter", "WordPress", "AirPay", "GetX"],
    color: "#D7E5EE",
    gradient: "linear-gradient(135deg,rgba(124,155,174,0.3) 0%,rgba(169,194,209,0.08) 100%)",
    accent: "#D7E5EE",
    image: "src/assets/ecomm1.png",
  },
  {
    id: 4, title: "SMM App", tag: "Mobile · Flutter",
    desc: "SMM app with task exploration, photo and video boosting, and reward earning features.",
    stack: ["Flutter", "Python", "Debit Balance", "GetX"],
    color: "#D7E5EE",
    gradient: "linear-gradient(135deg,rgba(34,56,76,0.7) 0%,rgba(73,103,126,0.2) 100%)",
    accent: "#D7E5EE",
    image: "src/assets/smmapp1.png",
  },
  {
    id: 5, title: "Clock App", tag: "Mobile · Flutter",
    desc: "A simple clock app with alarm, countdown, timer, and world clock features for easy time management.",
    stack: ["Flutter", "UI/UX", "GetX"],
    color: "#D7E5EE",
    gradient: "linear-gradient(135deg,rgba(49,75,97,0.65) 0%,rgba(34,56,76,0.25) 100%)",
    accent: "#D7E5EE",
    image: "src/assets/clock1.png",
  },
];

export const EXPERIENCE = [
  {
    year: "2024 – Present", role: "Senior Flutter Developer",
    company: "Freelance", type: "Freelance",
    desc: "Building production-ready mobile applications for international clients. Delivered 10+ apps with 99% uptime.",
  },
  {
    year: "2022 – 2024", role: "Flutter Developer",
    company: "Tech Startup", type: "Full-time",
    desc: "Led mobile development team, architected BLoC-based state management, reduced app load time by 40%.",
  },
  {
    year: "2021 – 2022", role: "Junior Mobile Developer",
    company: "Digital Agency", type: "Internship",
    desc: "Developed cross-platform apps using Flutter, integrated Firebase authentication and real-time databases.",
  },
];

export const SERVICES = [
  { icon: "⚡", title: "Flutter Development", desc: "Custom cross-platform apps for iOS & Android with native performance." },
  { icon: "◆", title: "Firebase Integration", desc: "Auth, Firestore, Cloud Functions, and real-time database solutions." },
  { icon: "⇄", title: "API Integration", desc: "REST & GraphQL API integration with robust error handling and caching." },
  { icon: "✦", title: "UI/UX Development", desc: "Pixel-perfect UI implementation from Figma designs with smooth animations." },
  { icon: "◉", title: "App Architecture", desc: "Clean Architecture, BLoC, GetX — scalable, testable, maintainable code." },
  { icon: "◈", title: "Web & WordPress", desc: "Custom WordPress themes, plugins, and Flutter Web dashboards." },
];

export const TECH_ICONS = [
  { label: "Flutter", x: 15, y: 20 }, { label: "Dart", x: 75, y: 15 },
  { label: "Firebase", x: 85, y: 60 }, { label: "BLoC", x: 10, y: 65 },
  { label: "GetX", x: 50, y: 80 }, { label: "Figma", x: 60, y: 25 },
];

// ── Custom Cursor ────────────────────────────────────────────
  function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [cursorType, setCursorType] = useState(""); // "card" | "video" | ""

  useEffect(() => {
    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px,${e.clientY}px)`;
      }

      // Detect interactable type
      const interactable = e.target.closest("[data-cursor-type]");
      setCursorType(interactable ? interactable.dataset.cursorType : "");
    };

    const tick = () => {
      ring.current.x += (mouse.current.x - ring.current.x) * 0.12;
      ring.current.y += (mouse.current.y - ring.current.y) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x}px,${ring.current.y}px)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  if (!visible) return null;

  const isCard = cursorType === "card";
  const isVideo = cursorType === "video";
  const isInteracting = isCard || isVideo;

  return (
    <>
      {/* Inner dot — hides when morphed */}
<div
  ref={dotRef}
  className="cursor__dot"
  style={{ 
    opacity: isInteracting ? 0 : 1,
    transform: isInteracting ? 'scale(0)' : undefined
  }}
/>

      {/* Morphing ring / trailer */}
      <div
        ref={ringRef}
        className={`cursor__ring ${isInteracting ? "cursor--morph" : ""}`}
        data-type={cursorType}
      >
{isInteracting && (
  <span className="cursor__ring-icon" style={{ fontSize: '36px', fontWeight: 700 }}>
    {isVideo ? "▶" : "↗"}
  </span>
)}
      </div>
    </>
  );
}

// ── Scroll Progress ──────────────────────────────────────────
function ScrollProgress() {
  const barRef = useRef(null);
  useEffect(() => {
    const onScroll = () => {
      const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight);
      if (barRef.current) barRef.current.style.transform = `scaleX(${pct})`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div ref={barRef} className="scroll-progress" />;
}

// ── Loader ───────────────────────────────────────────────────
function Loader({ onDone }) {
  const ref = useRef(null);
  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(ref.current, { autoAlpha: 0, duration: 0.6, onComplete: onDone });
      }
    });
    tl.from(".loader__text span", { y: 60, opacity: 0, stagger: 0.08, duration: 0.8, ease: "power4.out" }, 0.3)
      .to(".loader__bar-fill", { scaleX: 1, duration: 1.2, ease: "power3.inOut" }, 0.2)
      .to(".loader__text span", { y: -60, opacity: 0, stagger: 0.04, duration: 0.5, ease: "power2.in" }, 1.6);
  }, []);

  return (
    <div ref={ref} className="loader">
      <div className="loader__inner">
        <div className="loader__text">
          {"Praveen John".split("").map((ch, i) => (
            <span key={i}>{ch === " " ? "\u00a0" : ch}</span>
          ))}
        </div>
        <div className="loader__bar"><div className="loader__bar-fill" /></div>
      </div>
    </div>
  );
}
 
 
// ── App ──────────────────────────────────────────────────────
export default function App() {
  const [loaded, setLoaded] = useState(false);

  const handleLoaded = useCallback(() => {
    setLoaded(true);
    document.body.style.overflow = "auto";
  }, []);

  useEffect(() => {
    document.body.style.overflow = "hidden";
  }, []);

  return (
    <>
      <Cursor />
      <ScrollProgress />
      {!loaded && <Loader onDone={handleLoaded} />}
      <div className={`app ${loaded ? "app--visible" : ""}`}>
        <Navbar />
        <Hero />
        <About />
        <ImageRing />
        <Skills />
        <Projects />
        <Experience />
        <Services />
        <Contact />
        <Footer />
      </div>
    </>
  );
}