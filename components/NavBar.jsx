"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { navLinks } from "../lib/content";

const NavBar = () => {
  const pathname = usePathname();
  const isHome = pathname === "/";
  // track if the user has scrolled down the page
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // check if the user has scrolled down at least 10px
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    // add the event listener to the window
    window.addEventListener("scroll", handleScroll);

    // cleanup the event listener when the component is unmounted
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const hrefFor = (link) =>
    link.startsWith("/") || isHome ? link : `/${link}`;

  // inner pages (blog, admin) always get a solid header — only the home
  // hero gets the transparent overlay treatment
  const solid = scrolled || !isHome;

  return (
    <header className={`navbar ${solid ? "scrolled" : "not-scrolled"}`}>
      <div className="inner">
        <Link href="/" className="logo">
          Mentor Chibuzo
        </Link>

        <nav className="desktop">
          <ul>
            {navLinks.map(({ link, name }) => (
              <li key={name} className="group">
                <Link href={hrefFor(link)} onClick={() => setOpen(false)}>
                  <span>{name}</span>
                  <span className="underline" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={isHome ? "#contact" : "/#contact"}
            onClick={() => setOpen(false)}
            className="contact-btn group hidden sm:flex"
          >
            <div className="inner">
              <span>Contact me</span>
            </div>
          </Link>

          {/* mobile menu */}
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="flex size-11 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border border-black-50 bg-black-100 lg:hidden"
          >
            <span
              className={`block h-0.5 w-5 bg-white transition-transform duration-300 ${
                open ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-white transition-opacity duration-300 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-white transition-transform duration-300 ${
                open ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile menu"
          className="mx-5 mt-3 rounded-2xl border border-black-50 bg-black-100 p-3 lg:hidden"
        >
          <ul className="flex flex-col">
            {navLinks.map(({ link, name }) => (
              <li key={name}>
                <Link
                  href={hrefFor(link)}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 font-semibold text-white-50 transition-colors hover:bg-black-200 hover:text-white"
                >
                  {name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={isHome ? "#contact" : "/#contact"}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 font-semibold text-white-50 transition-colors hover:bg-black-200 hover:text-white sm:hidden"
              >
                Contact me
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default NavBar;
