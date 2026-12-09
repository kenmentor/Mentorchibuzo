"use client";
import { testimonials as seedTestimonials } from "../../lib/content";
import TitleHeader from "../TitleHeader";
import GlowCard from "../GlowCard";

const Testimonials = ({ items }) => {
  const testimonials = items && items.length ? items : seedTestimonials;
  return (
    <section id="testimonials" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="What People Say About Me?"
          sub="⭐️ Customer feedback highlights"
        />

        <div className="lg:columns-3 md:columns-2 columns-1 mt-16">
          {testimonials.map((testimonial, index) => (
            <GlowCard card={testimonial} key={index} index={index}>
              <div className="flex items-center gap-3">
                <div className="testimonial-avatar">
                  <img src={testimonial.imgPath} alt={testimonial.name} />
                </div>
              <div>
                {testimonial.url ? (
                  <a
                    href={testimonial.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link flex flex-wrap items-center gap-x-2 gap-y-0.5"
                  >
                    <span className="font-bold group-hover/link:underline">
                      {testimonial.name}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-white-50 group-hover/link:text-white">
                      {testimonial.mentions ||
                        testimonial.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d="M7 17 17 7" />
                        <path d="M7 7h10v10" />
                      </svg>
                    </span>
                  </a>
                ) : (
                  <>
                    <p className="font-bold">{testimonial.name}</p>
                    {testimonial.mentions && (
                      <p className="text-white-50">{testimonial.mentions}</p>
                    )}
                  </>
                )}
              </div>
              </div>
            </GlowCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;


