"use client";
import { socialImgs as seedSocials } from "../../lib/content";

const Footer = ({ items }) => {
  const socialImgs = items && items.length ? items : seedSocials;
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="flex flex-col justify-center">
          <p>Terms & Conditions</p>
        </div>
        <div className="socials">
          {socialImgs.map((socialImg, index) => (
            <a
              key={index}
              href={socialImg.url}
              target="_blank"
              rel="noopener noreferrer"
              className="icon"
              aria-label={socialImg.name}
            >
              <img src={socialImg.imgPath} alt={`${socialImg.name} icon`} />
            </a>
          ))}
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-center md:text-end">
            © {new Date().getFullYear()} Mentor Chibuzo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


