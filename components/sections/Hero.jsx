"use client";
import { useEffect, useRef } from "react";

const SNOW_COUNT = 70;
const CELL = 26;
const RADIUS = 130;

const Hero = () => {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const snowRef = useRef(null);

  // Live grid mat — dots light up in a small radius around the cursor.
  useEffect(() => {
    const canvas = gridRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let w = 0;
    let h = 0;

    // offscreen faint grid lines, redrawn only on resize
    const lines = document.createElement("canvas");
    const linesCtx = lines.getContext("2d");

    const buildLines = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      lines.width = w * dpr;
      lines.height = h * dpr;
      linesCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      linesCtx.clearRect(0, 0, w, h);
      linesCtx.strokeStyle = "rgba(255,255,255,0.07)";
      linesCtx.lineWidth = 1;
      linesCtx.beginPath();
      for (let x = 0.5; x <= w; x += CELL) {
        linesCtx.moveTo(x, 0);
        linesCtx.lineTo(x, h);
      }
      for (let y = 0.5; y <= h; y += CELL) {
        linesCtx.moveTo(0, y);
        linesCtx.lineTo(w, y);
      }
      linesCtx.stroke();
    };

    const resize = () => {
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildLines();
    };
    resize();
    window.addEventListener("resize", resize);

    // cursor tracking with smoothing
    const target = { x: -9999, y: -9999, live: false };
    const pos = { x: -9999, y: -9999 };
    let idleT = 0;

    const onMove = (cx, cy) => {
      const rect = section.getBoundingClientRect();
      target.x = cx - rect.left;
      target.y = cy - rect.top;
      target.live = true;
    };
    const onMouseMove = (e) => onMove(e.clientX, e.clientY);
    const onTouch = (e) => {
      if (e.touches.length) onMove(e.touches[0].clientX, e.touches[0].clientY);
    };
    let touchTimer = 0;
    const onLeave = () => {
      target.live = false;
    };
    // touch: torch lingers where the finger lifts, then the drift takes over
    const onTouchEnd = () => {
      window.clearTimeout(touchTimer);
      touchTimer = window.setTimeout(() => {
        target.live = false;
      }, 2200);
    };
    const onTouchStart = (e) => {
      window.clearTimeout(touchTimer);
      onTouch(e);
    };
    section.addEventListener("mousemove", onMouseMove);
    section.addEventListener("mouseleave", onLeave);
    section.addEventListener("touchstart", onTouchStart, { passive: true });
    section.addEventListener("touchmove", onTouch, { passive: true });
    section.addEventListener("touchend", onTouchEnd);
    section.addEventListener("touchcancel", onTouchEnd);

    const drawFrame = (mx, my) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(lines, 0, 0, w, h);

      // fade grid toward edges
      // (vignette handled by overlay div; keep canvas raw)

      if (mx < -500) return;
      const minX = Math.max(0, Math.floor((mx - RADIUS) / CELL) * CELL);
      const maxX = Math.min(w, mx + RADIUS);
      const minY = Math.max(0, Math.floor((my - RADIUS) / CELL) * CELL);
      const maxY = Math.min(h, my + RADIUS);

      for (let gx = minX; gx <= maxX; gx += CELL) {
        for (let gy = minY; gy <= maxY; gy += CELL) {
          const dx = gx - mx;
          const dy = gy - my;
          const d = Math.hypot(dx, dy);
          if (d > RADIUS) continue;
          const t = 1 - d / RADIUS;
          const e = t * t;
          ctx.beginPath();
          ctx.arc(gx, gy, 1 + e * 1.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${0.06 + e * 0.55})`;
          ctx.fill();
        }
      }
      void dpr;
    };

    if (reduced) {
      drawFrame(-9999, -9999);
    } else {
      const tick = () => {
        if (!target.live) {
          // idle drift so the mat feels alive with no cursor
          idleT += 0.0045;
          target.x = w / 2 + Math.cos(idleT) * w * 0.2;
          target.y = h * 0.45 + Math.sin(idleT * 1.3) * h * 0.14;
        }
        pos.x += (target.x - pos.x) * 0.55;
        pos.y += (target.y - pos.y) * 0.55;
        section.style.setProperty("--px", `${pos.x}px`);
        section.style.setProperty("--py", `${pos.y}px`);
        drawFrame(pos.x, pos.y);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.clearTimeout(touchTimer);
      section.removeEventListener("mousemove", onMouseMove);
      section.removeEventListener("mouseleave", onLeave);
      section.removeEventListener("touchstart", onTouchStart);
      section.removeEventListener("touchmove", onTouch);
      section.removeEventListener("touchend", onTouchEnd);
      section.removeEventListener("touchcancel", onTouchEnd);
    };
  }, []);

  // Snow / sprinkle — lightweight 2D canvas.
  useEffect(() => {
    const canvas = snowRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let w = 0;
    let h = 0;

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const flakes = Array.from({ length: SNOW_COUNT }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 0.5 + Math.random() * 1.1,
      speed: 0.2 + Math.random() * 0.5,
      drift: Math.random() * Math.PI * 2,
      driftSpeed: 0.002 + Math.random() * 0.006,
      alpha: 0.04 + Math.random() * 0.14,
    }));

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.speed;
        f.drift += f.driftSpeed;
        f.x += Math.sin(f.drift) * 0.3;
        if (f.y > h + 4) {
          f.y = -4;
          f.x = Math.random() * w;
        }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${f.alpha})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };

    if (reduced) {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        ctx.beginPath();
        ctx.arc(f.x % w, f.y % h, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${f.alpha})`;
        ctx.fill();
      }
    } else {
      raf = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Intro"
      className="relative flex min-h-svh items-center justify-center overflow-hidden bg-black"
      style={{ touchAction: "pan-y" }}
    >
      {/* faint portrait behind the mat — sits right, swap with your own photo anytime */}
      <img
        src="/images/hero-portrait.png"
        alt=""
        aria-hidden
        className="pointer-events-none absolute bottom-[-2%] left-1/2 top-auto h-[62vh] w-auto -translate-x-1/2 object-contain md:bottom-auto md:left-[72%] md:top-1/2 md:h-[84vh] md:-translate-y-1/2"
        style={{
          opacity: 0.24,
          filter: "grayscale(1) brightness(0.7) contrast(1.1)",
          maskImage:
            "radial-gradient(ellipse 70% 65% at 50% 50%, black 40%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 65% at 50% 50%, black 40%, transparent 78%)",
        }}
      />

      {/* portrait reveal — full-screen wrapper so the mask tracks cursor exactly */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          maskImage:
            "radial-gradient(200px circle at var(--px, 50%) var(--py, 45%), black 0%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(200px circle at var(--px, 50%) var(--py, 45%), black 0%, transparent 70%)",
        }}
      >
        <img
          src="/images/hero-portrait.png"
          alt=""
          className="absolute bottom-[-2%] left-1/2 top-auto h-[62vh] w-auto -translate-x-1/2 object-contain md:bottom-auto md:left-[72%] md:top-1/2 md:h-[84vh] md:-translate-y-1/2"
          style={{
            opacity: 0.85,
            filter: "grayscale(1) brightness(0.9) contrast(1.15)",
          }}
        />
      </div>

      {/* live grid mat */}
      <canvas ref={gridRef} aria-hidden className="absolute inset-0 h-full w-full" />

      {/* edge fade so the mat melts into black */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 75% at 50% 45%, transparent 40%, black 92%)",
        }}
      />

      {/* sprinkle / snow */}
      <canvas ref={snowRef} aria-hidden className="absolute inset-0 h-full w-full" />

      {/* giant words by his side — dim base */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex select-none flex-col items-start justify-start pl-4 pt-24 text-left md:justify-center md:pl-16 md:pt-0"
      >
        <span className="font-display text-[clamp(4.5rem,13vw,12rem)] uppercase leading-[0.95] text-white/10">
          I love
        </span>
        <span className="font-display text-[clamp(4.5rem,13vw,12rem)] uppercase leading-[0.95] text-white/10">
          Building
        </span>
      </div>

      {/* same words lit where the torch passes */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex select-none flex-col items-start justify-start pl-4 pt-24 text-left md:justify-center md:pl-16 md:pt-0"
        style={{
          maskImage:
            "radial-gradient(240px circle at var(--px, 50%) var(--py, 45%), black 0%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(240px circle at var(--px, 50%) var(--py, 45%), black 0%, transparent 70%)",
        }}
      >
        <span className="font-display text-[clamp(4.5rem,13vw,12rem)] uppercase leading-[0.95] text-white/90">
          I love
        </span>
        <span className="font-display text-[clamp(4.5rem,13vw,12rem)] uppercase leading-[0.95] text-white/90">
          Building
        </span>
      </div>

      {/* clean scroll cue — visual only, no text */}
      <a
        href="#work"
        aria-label="Scroll to work"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 rounded-full p-2 focus-visible:outline-2 focus-visible:outline-white"
      >
        <span className="scroll-cue flex h-12 w-7 justify-center rounded-full border border-white/30 pt-2">
          <span className="scroll-cue-dot block size-1.5 rounded-full bg-white" />
        </span>
      </a>
    </section>
  );
};

export default Hero;


