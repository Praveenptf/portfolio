import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";

import d1  from "./assets/dream1.jpeg";
import d2  from "./assets/dream2.jpeg";
import i1  from "./assets/imat 1.jpeg";
import i2  from "./assets/imat.jpeg";
import d3  from "./assets/imattop.jpeg";
import i3  from "./assets/imatpop.jpeg";
import d4  from "./assets/port1.jpeg";
import d5  from "./assets/port2.jpeg";
import i4  from "./assets/ecomm1.png";
import i5  from "./assets/smmapp1.png";
import i6  from "./assets/clock1.png";







gsap.registerPlugin(Draggable);

 

const RAW_IMAGES = [d1, d2, i1, i2, d3, i3, d4,d5, i4, i5, i6];
 const IMAGES = [...RAW_IMAGES, ...RAW_IMAGES, ...RAW_IMAGES, ...RAW_IMAGES];
const COUNT  = IMAGES.length;  
const STEP   = 360 / COUNT;    

const CW       = 380;   
const CH       = 460;   
const RADIUS   = Math.round(CW / (2 * Math.sin(Math.PI / COUNT)));
const PX       = 280;  

export default function ImageRing() {
  const ringRef    = useRef(null);
  const draggerRef = useRef(null);

  function getBgPos(i) {
    const ry = gsap.getProperty(ringRef.current, "rotationY") || 0;
    const w  = gsap.utils.wrap(0, 360, ry - 180 - i * STEP);
    return `${(-w / 360) * PX}px 50%`;
  }

  useEffect(() => {
    const ring    = ringRef.current;
    const dragger = draggerRef.current;
    const cards   = gsap.utils.toArray(".ir-card");

     gsap.set(ring, { rotationY: 180 });

    gsap.set(cards, {
      rotateY:            (i) => i * -STEP,
      transformOrigin:    `50% 50% ${RADIUS}px`,
      z:                  -RADIUS,
      backgroundImage:    (i) => `url(${IMAGES[i % IMAGES.length]})`,
      backgroundSize:     "cover",
      backgroundPosition: (i) => getBgPos(i),
      backfaceVisibility: "hidden",
    });

     gsap.from(cards, {
      duration:  2.2,
      y:         400,
      opacity:   0,
      stagger:   0.05,
      ease:      "expo.out",
      delay:     0.1,
    });

    let xPos     = 0;
    let velX     = 0;
    let lastX    = 0;
    let rafId    = null;
    let isDragging = false;

    function applyMomentum() {
      if (Math.abs(velX) < 0.1) return;
      velX *= 0.94; // friction

      const ry = gsap.getProperty(ring, "rotationY");
      gsap.set(ring, { rotationY: ry - velX });
      gsap.set(cards, { backgroundPosition: (i) => getBgPos(i) });

      rafId = requestAnimationFrame(applyMomentum);
    }

    Draggable.create(dragger, {
      onDragStart(e) {
        isDragging = true;
        velX = 0;
        cancelAnimationFrame(rafId);
        xPos  = Math.round(e.touches ? e.touches[0].clientX : e.clientX);
        lastX = xPos;
      },
      onDrag(e) {
        const cx    = Math.round(e.touches ? e.touches[0].clientX : e.clientX);
        const delta = cx - xPos;
        velX        = cx - lastX;
        lastX       = cx;

        const ry = gsap.getProperty(ring, "rotationY");
        gsap.set(ring, { rotationY: ry - delta * 0.25 });
        gsap.set(cards, { backgroundPosition: (i) => getBgPos(i) });

        xPos = cx;
      },
      onDragEnd() {
        isDragging = false;
        gsap.set(dragger, { x: 0, y: 0 });
        applyMomentum(); // carry momentum after release
      },
    });

    return () => {
      cancelAnimationFrame(rafId);
      Draggable.get(dragger)?.kill();
    };
  }, []);

  return (
    <section
      style={{
        background: "#131F2B",
        overflow:   "hidden",
        position:   "relative",
        height:     "100vh",
        display:    "flex",
        flexDirection: "column",
        alignItems:    "center",
        justifyContent:"center",
      }}
    >
      {/* ── 3-D Stage ── */}
      <div
        style={{
          position:          "relative",
          width:             "100%",
          height:            `${CH + 120}px`,
          perspective:       "900px",        
          perspectiveOrigin: "50% 50%",
          overflow:          "hidden",
        }}
      >
        {/* Drag overlay */}
        <div
          ref={draggerRef}
          style={{
            position: "absolute",
            inset:    0,
            zIndex:   100,
            cursor:   "grab",
          }}
          onMouseDown={(e) => e.preventDefault()}
        />

        {/* Ring pivot — zero-size, centred */}
        <div
          ref={ringRef}
          style={{
            position:       "absolute",
            top:            "50%",
            left:           "50%",
            width:          0,
            height:         0,
            transformStyle: "preserve-3d",
          }}
        >
          {IMAGES.map((_, i) => (
            <div
              key={i}
              className="ir-card"
              style={{
                position:           "absolute",
                width:              `${CW}px`,
                height:             `${CH}px`,
                marginLeft:         `${-CW / 2}px`,
                marginTop:          `${-CH / 2}px`,
                // No border-radius — flat panel like reference
                borderRadius:       "2px",
                // 2px black seam between panels
                outline:            "2px solid #131F2B",
                outlineOffset:      "-1px",
                boxShadow:          "0 0 60px #131F2B",
                transformStyle:     "preserve-3d",
                backfaceVisibility: "hidden",
              }}
            />
          ))}
        </div>

        {/* Heavy vignette left */}
        <div style={{
          position:      "absolute",
          top: 0, left: 0, bottom: 0,
          width:         "20%",
          zIndex:        10,
          background:    "linear-gradient(to right, #131F2B 20%, transparent 100%)",
          pointerEvents: "none",
        }} />
        {/* Heavy vignette right */}
        <div style={{
          position:      "absolute",
          top: 0, right: 0, bottom: 0,
          width:         "20%",
          zIndex:        10,
          background:    "linear-gradient(to left, #131F2B 20%, transparent 100%)",
          pointerEvents: "none",
        }} />
        {/* Top dark fade */}
        <div style={{
          position:      "absolute",
          top: 0, left: 0, right: 0,
          height:        "80px",
          zIndex:        10,
          background:    "linear-gradient(to bottom, #131F2B 0%, transparent 100%)",
          pointerEvents: "none",
        }} />
        {/* Bottom dark fade */}
        <div style={{
          position:      "absolute",
          bottom: 0, left: 0, right: 0,
          height:        "80px",
          zIndex:        10,
          background:    "linear-gradient(to top, #131F2B 0%, transparent 100%)",
          pointerEvents: "none",
        }} />
      </div>

      {/* ── Drag hint ── */}
      <div
        style={{
          marginTop:     "2rem",
          display:       "flex",
          alignItems:    "center",
          gap:           "1rem",
          fontFamily:    "var(--font-mono, monospace)",
          fontSize:      "0.68rem",
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color:         "rgba(255,255,255,0.3)",
          userSelect:    "none",
        }}
      >
        <span style={{ width: "40px", height: "1px", background: "rgba(255,255,255,0.2)", display:"block" }} />
        Drag to explore
        <span style={{ width: "40px", height: "1px", background: "rgba(255,255,255,0.2)", display:"block" }} />
      </div>
    </section>
  );
}