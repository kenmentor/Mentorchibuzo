"use client";
import { useRef, useState } from "react";

import dynamic from "next/dynamic";
import TitleHeader from "../TitleHeader";

const ContactExperience = dynamic(
  () => import("../models/contact/ContactExperience"),
  { ssr: false }
);

const Contact = () => {
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    company: "", // honeypot — stays empty
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error || "Could not send your message.");
      }
      setForm({ name: "", email: "", message: "", company: "" });
      setSent(true);
    } catch (err) {
      setError(err.message || "Could not send your message.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="Get in Touch – Let’s Connect"
          sub="💬 Have questions or ideas? Let’s talk! 🚀"
        />
        <p className="text-white-50 mt-6 text-center md:text-left">
          Prefer direct contact? Email me at{" "}
          <a
            href="mailto:mentorchibuzo@gmail.com"
            className="underline hover:text-white"
          >
            mentorchibuzo@gmail.com
          </a>{" "}
          ·{" "}
          <a
            href="https://github.com/kenmentor"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white"
          >
            GitHub
          </a>{" "}
          ·{" "}
          <a
            href="https://www.linkedin.com/in/mentor-chibuzo-865835320/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white"
          >
            LinkedIn
          </a>{" "}
          ·{" "}
          <a
            href="https://x.com/mentorchibuzo"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white"
          >
            X
          </a>
        </p>
        <div className="grid-12-cols mt-16">
          <div className="xl:col-span-5">
            <div className="flex-center card-border rounded-xl p-10">
              {sent ? (
                <div className="w-full py-8 text-center">
                  <p className="text-2xl font-bold text-white">
                    Message received.
                  </p>
                  <p className="mt-2 text-white-50">
                    Thanks for reaching out — I’ll get back to you soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-6 cursor-pointer rounded-full border border-white/15 px-6 py-2.5 text-sm font-semibold text-white/70 hover:text-white"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  className="w-full flex flex-col gap-7"
                >
                  <div>
                    <label htmlFor="name">Your name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="What’s your good name?"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="email">Your Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="What’s your email address?"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="message">Your Message</label>
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="How can I help you?"
                      rows="5"
                      required
                    />
                  </div>

                  {/* honeypot — invisible to humans */}
                  <input
                    type="text"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  {error && <p className="text-sm text-red-300">{error}</p>}

                  <button type="submit" disabled={loading}>
                    <div className="cta-button group">
                      <div className="bg-circle" />
                      <p className="text">
                        {loading ? "Sending..." : "Send Message"}
                      </p>
                      <div className="arrow-wrapper">
                        <img src="/images/arrow-down.svg" alt="arrow" />
                      </div>
                    </div>
                  </button>
                </form>
              )}
            </div>
          </div>
          <div className="xl:col-span-7 min-h-96">
            <div className="bg-[#cd7c2e] w-full h-full hover:cursor-grab rounded-3xl overflow-hidden">
              <ContactExperience />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
