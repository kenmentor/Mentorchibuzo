"use client";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { expCards as seedCards } from "../../lib/content";
import TitleHeader from "../TitleHeader";
import GlowCard from "../GlowCard";

gsap.registerPlugin(ScrollTrigger);

const yearOf = (date) => {
  const m = date.match(/\d{4}/);
  return m ? m[0] : "";
};

const Experience = ({ cards }) => {
  const expCards = cards && cards.length ? cards : seedCards;
  useGSAP(() => {
    // Loop through each timeline card and animate them in
    // as the user scrolls to each card
    gsap.utils.toArray("#experience .timeline-card").forEach((card) => {
      // Animate the card coming in from the left
      // and fade in
      gsap.from(card, {
        // Move the card in from the left
        xPercent: -100,
        // Make the card invisible at the start
        opacity: 0,
        // Set the origin of the animation to the left side of the card
        transformOrigin: "left left",
        // Animate over 1 second
        duration: 1,
        // Use a power2 ease-in-out curve
        ease: "power2.inOut",
        // Trigger the animation when the card is 80% of the way down the screen
        scrollTrigger: {
          // The card is the trigger element
          trigger: card,
          // Trigger the animation when the card is 80% down the screen
          start: "top 80%",
        },
      });
    });

    // Each card's line retracts on its own when the card arrives — one
    // fixed-time tween per card, so motion runs the full length of the
    // section instead of finishing on the first card. (The old code drove
    // every bar from a single trigger on the first card, which is why the
    // line animation died partway down and the rest scrolled silently.)
    gsap.utils.toArray("#experience .timeline-wrapper").forEach((wrapper) => {
      const bar = wrapper.querySelector(".timeline");
      if (!bar) return;
      gsap.fromTo(
        bar,
        { scaleY: 1 },
        {
          scaleY: 0,
          transformOrigin: "bottom",
          duration: 1.2,
          ease: "power1.inOut",
          scrollTrigger: {
            trigger: wrapper,
            start: "top 75%",
            once: true,
          },
        }
      );
    });

    // Mobile loads images/fonts late, shifting the layout after triggers are
    // measured — re-measure so cards can't get stuck hidden.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    if (document.fonts?.ready) document.fonts.ready.then(refresh);
    const t1 = window.setTimeout(refresh, 1500);
    const t2 = window.setTimeout(refresh, 4000);

    // Loop through each expText element and animate them in
    // as the user scrolls to each text element
    gsap.utils.toArray("#experience .expText").forEach((text) => {
      // Animate the text opacity from 0 to 1
      // and move it from the left to its final position
      // over 1 second with a power2 ease-in-out curve
      gsap.from(text, {
        // Set the opacity of the text to 0
        opacity: 0,
        // Move the text from the left to its final position
        // (xPercent: 0 means the text is at its final position)
        xPercent: 0,
        // Animate over 1 second
        duration: 1,
        // Use a power2 ease-in-out curve
        ease: "power2.inOut",
        // Trigger the animation when the text is 60% down the screen
        scrollTrigger: {
          // The text is the trigger element
          trigger: text,
          // Trigger the animation when the text is 60% down the screen
          start: "top 60%",
        },
      });
    }, "<"); // position parameter - insert at the start of the animation

    return () => {
      window.removeEventListener("load", refresh);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  return (
    <section
      id="experience"
      className="flex-center md:mt-40 mt-20 section-padding xl:px-0"
    >
      <div className="w-full h-full md:px-20 px-5">
        <TitleHeader
          title="Professional Work Experience"
          sub="💼 My Career Overview"
        />
        <div className="mt-32 relative">
          <div className="relative z-50 xl:space-y-32 space-y-10">
            {expCards.map((card, i) => (
              <div key={card.title} className="exp-card-wrapper">
                <div className="xl:w-2/6">
                <GlowCard card={card} index={i}>
                    {card.images?.length ? (
                      <div className="exp-img-grid">
                        {card.images.map((src, j) => (
                          <img key={src} src={src} alt={`${card.title} (${j + 1})`} loading="lazy" />
                        ))}
                      </div>
                    ) : (
                      <div className="exp-card-img">
                        <img src={card.imgPath} alt={card.title} loading="lazy" />
                      </div>
                    )}
                  </GlowCard>
                </div>
                <div className="xl:w-4/6">
                  <div className="flex items-start">
                    <div className="timeline-wrapper">
                      <div className="timeline" />
                      <div className="gradient-line w-1 h-full" />
                    </div>
                    <div className="expText flex xl:gap-20 md:gap-10 gap-5 relative z-20">
                      <div className="timeline-logo">
                        <span className="text-[10px] md:text-xl font-extrabold tracking-wider text-white">
                          {yearOf(card.date)}
                        </span>
                      </div>
                      <div>
                        <h1 className="font-semibold text-3xl">{card.title}</h1>
                        <p className="my-5 text-white-50">
                          🗓️&nbsp;{card.date}
                        </p>
                        <p className="text-[#839CB5] italic">
                          Responsibilities
                        </p>
                        <ul className="list-disc ms-5 mt-5 flex flex-col gap-5 text-white-50">
                          {card.responsibilities.map(
                            (responsibility, index) => (
                              <li key={index} className="text-lg">
                                {responsibility}
                              </li>
                            )
                          )}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;


