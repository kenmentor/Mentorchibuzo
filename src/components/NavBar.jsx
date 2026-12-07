import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import { navLinks } from "../constants";

const NavBar = ({ isHome = true, goSection }) => {
  // track if the user has scrolled down the page
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // create an event listener for when the user scrolls
    const handleScroll = () => {
      // check if the user has scrolled down at least 10px
      // if so, set the state to true
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    // add the event listener to the window
    window.addEventListener("scroll", handleScroll);

    // cleanup the event listener when the component is unmounted
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (e, link) => {
    setOpen(false);
    // route links (/blog) work natively everywhere
    if (link.startsWith("/")) return;
    // from blog pages, section anchors must go home first
    if (!isHome) {
      e.preventDefault();
      goSection?.(link.replace(/^#/, ""));
    }
  };

  const handleContact = (e) => {
    setOpen(false);
    if (!isHome) {
      e.preventDefault();
      goSection?.("contact");
    }
  };

  return (
    <header className={`navbar ${scrolled ? "scrolled" : "not-scrolled"}`}>
      <div className="inner">
        {isHome ? (
          <a href="#hero" className="logo">
            Mentor Chibuzo
          </a>
        ) : (
          <Link to="/" className="logo">
            Mentor Chibuzo
          </Link>
        )}

        <nav className="desktop">
          <ul>
            {navLinks.map(({ link, name }) =>
              link.startsWith("/") ? (
                <li key={name} className="group">
                  <Link to={link}>
                    <span>{name}</span>
                    <span className="underline" />
                  </Link>
                </li>
              ) : (
                <li key={name} className="group">
                  <a href={link} onClick={(e) => handleNav(e, link)}>
                    <span>{name}</span>
                    <span className="underline" />
                  </a>
                </li>
              )
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={handleContact}
            className="contact-btn group hidden sm:flex"
          >
            <div className="inner">
              <span>Contact me</span>
            </div>
          </a>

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
                {link.startsWith("/") ? (
                  <Link
                    to={link}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-4 py-3 font-semibold text-white-50 transition-colors hover:bg-black-200 hover:text-white"
                  >
                    {name}
                  </Link>
                ) : (
                  <a
                    href={link}
                    onClick={(e) => handleNav(e, link)}
                    className="block rounded-xl px-4 py-3 font-semibold text-white-50 transition-colors hover:bg-black-200 hover:text-white"
                  >
                    {name}
                  </a>
                )}
              </li>
            ))}
            <li>
              <a
                href="#contact"
                onClick={handleContact}
                className="block rounded-xl px-4 py-3 font-semibold text-white-50 transition-colors hover:bg-black-200 hover:text-white sm:hidden"
              >
                Contact me
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default NavBar;
