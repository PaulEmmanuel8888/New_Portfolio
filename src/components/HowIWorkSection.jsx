import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const steps = [
  {
    number: "01",
    title: "Understand the problem",
    description:
      "Before writing code, I clarify what we're building, who it's for, and what it needs to achieve. A clear understanding of the problem leads to better decisions throughout development.",
  },
  {
    number: "02",
    title: "Plan and build",
    description:
      "I break the solution into manageable parts, choose the right tools for the requirements, and build incrementally. I focus on getting the core functionality right before refining the details.",
  },
  {
    number: "03",
    title: "Test, ship, improve",
    description:
      "I test the application, work through issues, and prepare it for deployment. Once it's live, feedback and real-world use help reveal what needs to improve next.",
  },
];

const HowIWorkSection = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const intro = gsap.timeline({
        scrollTrigger: {
          trigger: ".how-i-work-intro",
          start: "top 70%",
          once: true,
        },
        defaults: {
          ease: "power3.out",
        },
      });

      intro
        .from(".how-i-work-eyebrow", {
          y: 15,
          opacity: 0,
          duration: 0.6,
        })
        .from(
          ".how-i-work-intro h2",
          {
            x: -80,
            opacity: 0,
            duration: 1.1,
          },
          "-=0.2",
        )
        .from(
          ".how-i-work-description",
          {
            y: 25,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.4",
        )
        .from(
          ".how-i-work-principle",
          {
            y: 15,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.3",
        );

      gsap.from(".how-i-work-step", {
        x: 70,
        opacity: 0,
        duration: 0.9,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".how-i-work-steps",
          start: "top 75%",
          once: true,
        },
      });
    },
    { scope: sectionRef },
  );
  return (
    <section className="how-i-work-section" ref={sectionRef}>
      <div className="how-i-work-container">
        <div className="how-i-work-intro">
          <p className="how-i-work-eyebrow">HOW I WORK</p>

          <h2>
            GOOD SOFTWARE
            <br />
            STARTS WITH
            <br />
            THE RIGHT <span>QUESTIONS.</span>
          </h2>

          <p className="how-i-work-description">
            Every project starts with a problem to solve. I believe good
            development means understanding that problem first, making
            thoughtful technical decisions, and building a solution that works
            beyond the first release.
          </p>

          <div className="how-i-work-principle">
            <span className="how-i-work-principle-dot" />
            <span>Understand. Build. Improve.</span>
          </div>
        </div>

        <div className="how-i-work-steps">
          {steps.map((step) => (
            <article className="how-i-work-step" key={step.number}>
              <span className="how-i-work-step-number">{step.number}</span>

              <div className="how-i-work-step-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>

              <span className="how-i-work-step-arrow" aria-hidden="true">
                ↗
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowIWorkSection;
