import { useMemo, useRef, useState } from "react";
import Masonry from "react-masonry-css";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";


const FILTERS = ["All", "Frontend", "AI", "Hardware"];

const breakpointCols = {
  default: 3,
  1024: 3,
  768: 2,
  500: 1,
};

// Image-only wall. Text lives only in the hover / focus overlay.
const PIECES = [
  {
    id: "apex",
    src: "/images/project1.png",
    title: "Apex — education platform",
    detail: "React • Next.js • 3k daily visitors",
    category: "Frontend",
    h: 520,
  },
  {
    id: "agent",
    src: "/images/project2.png",
    title: "Agent With Me — rental app",
    detail: "React • Node • 100+ users",
    category: "Frontend",
    h: 380,
  },
  {
    id: "stefie",
    src: "/images/project3.png",
    title: "Stefie AI — live translation",
    detail: "Python • WebSockets",
    category: "AI",
    h: 460,
  },
  {
    id: "oled",
    src: "/images/devices.png",
    title: "Oled Studio — accented voice",
    detail: "Python • Three.js",
    category: "AI",
    h: 340,
  },
  {
    id: "wall-1",
    src: "https://picsum.photos/seed/mentor-hw1/600/750",
    title: "Sentinel — sensor fleet",
    detail: "Hardware • ESP32 • MQTT",
    category: "Hardware",
    h: 750,
  },
  {
    id: "wall-2",
    src: "https://picsum.photos/seed/mentor-fe1/600/420",
    title: "Portfolio 3D kit",
    detail: "Frontend • Three.js • GSAP",
    category: "Frontend",
    h: 420,
  },
  {
    id: "wall-3",
    src: "https://picsum.photos/seed/mentor-ai1/600/600",
    title: "PromptLab — eval runs",
    detail: "AI • LangChain • React",
    category: "AI",
    h: 600,
  },
  {
    id: "wall-4",
    src: "https://picsum.photos/seed/mentor-hw2/600/480",
    title: "CircuitForge — board explorer",
    detail: "Hardware • WebGL • KiCad",
    category: "Hardware",
    h: 480,
  },
  {
    id: "wall-5",
    src: "https://picsum.photos/seed/mentor-ai2/600/720",
    title: "Voice stack — realtime",
    detail: "AI • Streaming • WebRTC",
    category: "AI",
    h: 720,
  },
  {
    id: "wall-6",
    src: "https://picsum.photos/seed/mentor-fe2/600/500",
    title: "Storefront — headless",
    detail: "Frontend • Vite • Stripe",
    category: "Frontend",
    h: 500,
  },
  {
    id: "wall-7",
    src: "https://picsum.photos/seed/mentor-hw3/600/640",
    title: "Arm console — joint control",
    detail: "Hardware • WebSerial • ROS",
    category: "Hardware",
    h: 640,
  },
  {
    id: "wall-8",
    src: "https://picsum.photos/seed/mentor-mix1/600/400",
    title: "Dashboard system",
    detail: "Frontend • AI • Hardware",
    category: "AI",
    h: 400,
  },
];

const AppShowcase = () => {
  const sectionRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = useMemo(
    () =>
      activeFilter === "All"
        ? PIECES
        : PIECES.filter((p) => p.category === activeFilter),
    [activeFilter]
  );

  useGSAP(
    () => {
      const cards = sectionRef.current?.querySelectorAll("[data-wall-img]");
      if (!cards?.length) return;
      gsap.fromTo(
        cards,
        { y: 24, opacity: 0, scale: 0.985 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.65,
          stagger: 0.05,
          ease: "expo.out",
          overwrite: true,
        }
      );
    },
    [activeFilter]
  );

  return (
    <section id="work" ref={sectionRef} className="app-showcase">
      <div className="w-full max-w-[1400px]">
       

       

        <div
          role="tablist"
          aria-label="Filter wall by category"
          className="mt-8 flex flex-wrap items-center justify-center gap-2 md:gap-3"
        >
          {FILTERS.map((f) => {
            const isActive = f === activeFilter;
            const count =
              f === "All"
                ? PIECES.length
                : PIECES.filter((p) => p.category === f).length;
            return (
              <button
                key={f}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(f)}
                className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:text-base ${
                  isActive
                    ? "bg-white text-black"
                    : "border border-black-50 bg-black-100 text-white-50 hover:bg-black-200 hover:text-white"
                }`}
              >
                {f}
                <span
                  className={`ml-2 rounded-full px-2 py-0.5 text-xs font-bold ${
                    isActive ? "bg-black text-white" : "bg-black-200 text-white-50"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <Masonry
          breakpointCols={breakpointCols}
          className="wall-masonry mt-8 flex gap-4 md:gap-5"
          columnClassName="wall-masonry-col"
        >
          {filtered.map((p) => (
            <button
              key={p.id}
              data-wall-img
              aria-label={`${p.title} — ${p.detail}`}
              className="wall-tile group relative mb-4 md:mb-5 block w-full overflow-hidden rounded-2xl bg-black-100 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <img
                src={p.src}
                alt=""
                loading="lazy"
                width={600}
                height={p.h}
                className="w-full h-auto object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] group-focus-visible:scale-[1.05]"
              />
              {/* text only on hover / focus */}
              <span className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/25 to-transparent p-5 opacity-0 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 focus:opacity-100">
                <span className="translate-y-3 transition-transform duration-400 group-hover:translate-y-0 group-focus-visible:translate-y-0">
                  <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white backdrop-blur-sm">
                    {p.category}
                  </span>
                  <span className="mt-2 block text-lg font-semibold leading-snug text-white">
                    {p.title}
                  </span>
                  <span className="mt-1 block text-sm text-white/80">
                    {p.detail}
                  </span>
                </span>
              </span>
            </button>
          ))}
        </Masonry>
      </div>
    </section>
  );
};

export default AppShowcase;
