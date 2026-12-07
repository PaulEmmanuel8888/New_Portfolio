import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXTwitter,
  faGithub,
  faLinkedin,
} from "@fortawesome/free-brands-svg-icons";
import { faArrowUp, faEnvelope } from "@fortawesome/free-solid-svg-icons";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const footerLinks = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    label: "X",
    href: "https://x.com/Build_With_E",
    icon: faXTwitter,
  },
  {
    label: "GitHub",
    href: "https://github.com/PaulEmmanuel8888",
    icon: faGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/emmanuelpaul8888/",
    icon: faLinkedin,
  },
  {
    label: "Email",
    href: "mailto:paulemmanuel8888@gmail.com",
    icon: faEnvelope,
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const footerRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".footer-main",
          start: "top 85%",
          once: true,
        },
        defaults: {
          ease: "power3.out",
        },
      });

      tl.from(".footer-brand", {
        y: 30,
        opacity: 0,
        duration: 0.8,
      })
        .from(
          ".footer-navigation",
          {
            x: -35,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.4",
        )
        .from(
          ".footer-social",
          {
            x: 35,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.5",
        )
        .from(
          ".footer-back-top",
          {
            scale: 0.7,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.4",
        )
        .from(
          ".footer-bottom",
          {
            y: 15,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.2",
        );
    },
    { scope: footerRef },
  );

  return (
    <footer className="footer" ref={footerRef}>
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              The Stack{" "}
            </a>

            <p>
              Emmanuel Paul
              <br />
              Full-Stack Developer
            </p>
          </div>

          <div className="footer-navigation">
            <span className="footer-label">EXPLORE</span>

            <nav aria-label="Footer navigation">
              {footerLinks.map((link) => (
                <a key={link.label} href={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-social">
            <span className="footer-label">CONNECT</span>

            <div className="footer-social-links">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.label === "Email" ? undefined : "_blank"}
                  rel={
                    social.label === "Email" ? undefined : "noopener noreferrer"
                  }
                  aria-label={social.label}
                  title={social.label}
                >
                  <FontAwesomeIcon icon={social.icon} />
                </a>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="footer-social-links footer-back-top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            <FontAwesomeIcon icon={faArrowUp} />
          </button>
        </div>

        <div className="footer-bottom">
          <span>© {currentYear} Emmanuel Paul. All rights reserved.</span>
          <span>Designed & built with intention.</span>
        </div>
      </div>
    </footer>
  );
}
