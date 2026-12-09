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
                  <img src={testimonial.imgPath} alt="" />
                </div>
              <div>
                {testimonial.url ? (
                  <a
                    href={testimonial.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold hover:underline"
                  >
                    {testimonial.name}
                  </a>
                ) : (
                  <p className="font-bold">{testimonial.name}</p>
                )}
                {testimonial.mentions ? (
                  testimonial.url ? (
                    <a
                      href={testimonial.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white-50 hover:text-white hover:underline"
                    >
                      {testimonial.mentions}
                    </a>
                  ) : (
                    <p className="text-white-50">{testimonial.mentions}</p>
                  )
                ) : testimonial.url ? (
                  <a
                    href={testimonial.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-white-50 hover:text-white hover:underline"
                  >
                    {testimonial.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                  </a>
                ) : null}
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


