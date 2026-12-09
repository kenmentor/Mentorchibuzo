"use client";
import { useMemo, useRef, useState } from "react";
import Masonry from "react-masonry-css";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { FILTERS, DEFAULT_PROJECTS } from "../../lib/projects-data";

const breakpointCols = {
  default: 3,
  1024: 3,
  768: 2,
  500: 1,
};

const AppShowcase = ({ items }) => {
  const sectionRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const pieces = items && items.length ? items : DEFAULT_PROJECTS;

  const filtered = useMemo(
    () =>
      activeFilter === "All"
        ? pieces
        : pieces.filter((p) => p.category === activeFilter),
    [activeFilter, pieces]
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
                ? pieces.length
                : pieces.filter((p) => p.category === f).length;
            return (
              <button
                key={f}
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveFilter(f);
                  setSelected(null);
                }}
                className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:text-base ${
                  isActive
                    ? "bg-white text-black silver-ring"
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
          {filtered.map((p) => {
            const isSelected = selected === p.id;
            return (
            <button
              key={p.id}
              data-wall-img
              aria-label={`${p.title}: ${p.detail}`}
              aria-pressed={isSelected}
              onClick={() => setSelected(isSelected ? null : p.id)}
              className="wall-tile silver-ring group relative mb-4 md:mb-5 block w-full overflow-hidden rounded-2xl bg-black-100 text-left cursor-pointer transition-shadow duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <img
                src={p.src}
                alt={p.title}
                loading="lazy"
                width={600}
                height={p.h}
                style={{ aspectRatio: `600 / ${p.h}` }}
                className="w-full h-auto object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05] group-focus-visible:scale-[1.05]"
              />
              {/* text on hover / focus / selected */}
              <span className={`pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/25 to-transparent p-5 transition-opacity duration-400 group-hover:opacity-100 group-focus-visible:opacity-100 focus:opacity-100 ${isSelected ? "opacity-100" : "opacity-0"}`}>
                <span className={`translate-y-3 transition-transform duration-400 group-hover:translate-y-0 group-focus-visible:translate-y-0 ${isSelected ? "translate-y-0" : ""}`}>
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
            );
          })}
        </Masonry>
      </div>
    </section>
  );
};

export default AppShowcase;



