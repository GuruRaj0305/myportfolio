import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Atom,
  Braces,
  Cloud,
  Code2,
  Database,
  Hexagon,
  Layers3,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import { EXPERIENCE, HOME, PROJECTS } from "../../data";
import ArchitectureVisual from "../../components/portfolio/ArchitectureVisual";
import {
  ContactCTA,
  ProjectCard,
  SectionHeading,
} from "../../components/portfolio/PortfolioUI";

const capabilities = [
  {
    icon: Code2,
    title: "Interfaces that feel right",
    description:
      "Accessible, responsive experiences built with React and TypeScript.",
    className: "violet",
  },
  {
    icon: Layers3,
    title: "Systems that hold up",
    description:
      "Thoughtful APIs, multi-tenant platforms, and reliable data architecture.",
    className: "blue",
  },
  {
    icon: Sparkles,
    title: "AI with a purpose",
    description:
      "Practical LLM integrations that make everyday work a little easier.",
    className: "peach",
  },
  {
    icon: Cloud,
    title: "Ready for the real world",
    description:
      "Cloud-native infrastructure, automated delivery, and room to grow.",
    className: "mint",
  },
];
const technologies = [
  { name: "React", icon: Atom },
  { name: "TypeScript", icon: Braces },
  { name: "Node.js", icon: Hexagon },
  { name: "Python", icon: Code2 },
  { name: "PostgreSQL", icon: Database },
  { name: "AWS", icon: Cloud },
];

export default function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="container">
          <div className="hero-main">
            <div className="hero-copy">
              <Link to="/contact" className="availability">
                <span className="status-dot" /> Open to new opportunities{" "}
                <ArrowUpRight size={13} />
              </Link>
              <p className="hero-intro">
                Hey, I’m Gururaj <span className="hello-wave">✳</span>
              </p>
              <h1>
                <span className="headline-line">
                  <span>Thoughtful interfaces.</span>
                </span>{" "}
                <span className="headline-line">
                  <span>
                    Powerful <span className="hero-accent">systems.</span>
                  </span>
                </span>
              </h1>
              <p className="hero-description">
                Full stack engineer turning complex problems into simple,
                reliable software. From the first interaction to the
                infrastructure behind it.
              </p>
              <div className="hero-actions">
                <Link to="/projects" className="button button-primary">
                  Explore my work <ArrowUpRight size={18} />
                </Link>
                <Link to="/contact" className="button">
                  Let’s connect <ArrowRight size={17} />
                </Link>
              </div>
              <div className="hero-footnote">
                <span className="small-line" /> React, Node.js, Python & a
                little curiosity.
              </div>
            </div>
            <ArchitectureVisual />
          </div>
          <div className="hero-bottom">
            <div className="hero-stats">
              {HOME.about.stats.map((stat) => (
                <div className="hero-stat" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>
                    {stat.label === "Microservices in Prod"
                      ? "Production microservices"
                      : stat.label}
                  </span>
                </div>
              ))}
            </div>
            <a className="scroll-link" href="#selected-work">
              A little further down <ArrowDown size={17} />
            </a>
          </div>
        </div>
      </section>

      <section className="tech-strip" aria-label="Core technologies">
        <div className="container tech-strip-inner">
          <span className="tech-strip-caption">
            THE TOOLS BEHIND <br />
            THE THINKING
          </span>
          <div className="tech-wordmarks">
            {technologies.map((technology) => {
              const Icon = technology.icon;
              return (
                <span key={technology.name}>
                  <Icon size={24} strokeWidth={1.6} />
                  {technology.name}
                </span>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container section selected-work" id="selected-work">
        <SectionHeading
          eyebrow="01 / SELECTED WORK"
          title={
            <>
              Ideas, shipped into
              <br />
              the real world<span className="accent">.</span>
            </>
          }
          description="A few things I’ve built, connected, and scaled."
          action="All projects"
          actionTo="/projects"
        />
        <div className="work-grid">
          {Object.values(PROJECTS)
            .slice(0, 3)
            .map((project) => (
              <ProjectCard project={project} key={project.slug} />
            ))}
        </div>
        <p className="work-note">
          <span className="status-dot" /> Real production systems. Real problems
          solved.
        </p>
      </section>

      <section className="about-section">
        <div className="container about-layout">
          <div className="about-copy">
            <p className="eyebrow">02 / A LITTLE ABOUT ME</p>
            <h2>
              Curious by nature.
              <br />
              Engineer by craft<span className="accent">.</span>
            </h2>
            <p>
              I’m Gururaj HR, a full stack software engineer who cares about how
              things work — and how they feel to use.
            </p>
            <p>{HOME.about.description}</p>
            <Link to="/experience" className="text-link">
              More about my journey <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="capability-grid">
            {capabilities.map(({ icon, title, description, className }) => {
              const Icon = icon;
              return (
                <article className="capability-card" key={title}>
                  <span className={`capability-icon ${className}`}>
                    <Icon size={23} strokeWidth={1.7} />
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container section experience-preview">
        <SectionHeading
          eyebrow="03 / THE JOURNEY SO FAR"
          title={
            <>
              Built on experience<span className="accent">.</span>
            </>
          }
          description="Learning, contributing, and making things better along the way."
          action="Full experience"
          actionTo="/experience"
        />
        <div className="experience-rows">
          {EXPERIENCE.timeline.map((item, index) => (
            <Link
              to="/experience"
              className="experience-row"
              key={item.company}
            >
              <span className={`company-avatar company-${index}`}>
                {index === 0 ? "S" : index === 1 ? "B" : "T"}
              </span>
              <div className="experience-row-title">
                <h3>{item.role}</h3>
                <span>{item.company}</span>
              </div>
              <span className="experience-row-date">
                {item.time[0]} — {item.time[1]}
              </span>
              {index === 0 && (
                <span className="current-badge">Currently here</span>
              )}
              <ArrowUpRight size={20} className="experience-row-arrow" />
            </Link>
          ))}
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
