import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const skillGroups = [
  {
    number: "01",
    title: "Languages",
    skills: ["JavaScript", "TypeScript", "HTML5", "CSS3", "SQL"],
  },
  {
    number: "02",
    title: "Frontend Development",
    skills: ["React", "React Router", "Tailwind CSS", "Responsive Design"],
  },
  {
    number: "03",
    title: "Backend Development",
    skills: ["Node.js", "Express.js", "REST APIs", "Socket.io", "JWT"],
  },
  {
    number: "04",
    title: "Databases",
    skills: ["PostgreSQL", "MongoDB", "Mongoose"],
  },
  {
    number: "05",
    title: "Tools & Workflow",
    skills: ["Git", "GitHub", "Postman", "npm", "Vite"],
  },
  {
    number: "06",
    title: "Integrations & Practices",
    skills: [
      "API Integration",
      "Authentication",
      "Cloudinary",
      "Debugging",
      "Deployment",
    ],
  },
];

const SkillsSection = () => {
  const skillsRef = useRef(null);

  useGSAP(
    () => {
      const header = gsap.timeline({
        scrollTrigger: {
          trigger: ".skills-header",
          start: "top 70%",
          once: true,
        },
        defaults: {
          ease: "power3.out",
        },
      });

      header
        .from(".skills-eyebrow", {
          y: 15,
          opacity: 0,
          duration: 0.6,
        })
        .from(
          ".skills-header h2",
          {
            x: -80,
            opacity: 0,
            duration: 1.1,
          },
          "-=0.2",
        )
        .from(
          ".skills-description",
          {
            y: 25,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.4",
        );

      gsap.from(".skills-group", {
        x: 60,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".skills-list",
          start: "top 75%",
          once: true,
        },
      });
    },
    { scope: skillsRef },
  );
  return (
    <section className="skills-section" id="skills" ref={skillsRef}>
      <div className="skills-container">
        <div className="skills-header">
          <p className="skills-eyebrow">SKILLS & TECHNOLOGIES</p>

          <h2>
            THE TOOLS
            <br />
            BEHIND THE <span>BUILD.</span>
          </h2>

          <p className="skills-description">
            From interfaces to databases, I work across the stack to build
            functional web applications. I choose tools based on the problem at
            hand, with a focus on practical solutions and maintainable code.
          </p>
        </div>

        <div className="skills-list">
          {skillGroups.map((group) => (
            <article className="skills-group" key={group.number}>
              <span className="skills-group-number">{group.number}</span>

              <h3 className="skills-group-title">{group.title}</h3>

              <ul className="skills-group-list">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
