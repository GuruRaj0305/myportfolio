import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Layers3,
  Lightbulb,
  Target,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { PROJECTS } from "../../data";
import {
  ContactCTA,
  ProjectVisual,
  TechPills,
} from "../../components/portfolio/PortfolioUI";
import { projectMeta } from "../../components/portfolio/projectMeta";
import NotFound from "../NotFound";

export default function ProjectDetail() {
  const { id } = useParams();
  const project = PROJECTS[id];
  if (!project) return <NotFound />;
  const meta = projectMeta[id];
  const projects = Object.values(PROJECTS);
  const next =
    projects[
      (projects.findIndex((item) => item.slug === id) + 1) % projects.length
    ];

  return (
    <>
      <article className="container page-section project-detail">
        <Link to="/projects" className="text-link back-link">
          <ArrowLeft size={16} /> All projects
        </Link>
        <div className="detail-heading">
          <p className="eyebrow">{meta.label} / PROJECT DETAILS</p>
          <h1>
            {project.name}
            <span className="accent">.</span>
          </h1>
          <p className="page-description">{project.description.short}</p>
          <TechPills items={project.techStack} />
          {(project.links.demo || project.links.repo) && (
            <div className="detail-actions">
              {project.links.demo && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="button button-primary"
                >
                  View live project <ArrowUpRight size={17} />
                </a>
              )}
              {project.links.repo && (
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="button"
                >
                  View source <ArrowUpRight size={17} />
                </a>
              )}
            </div>
          )}
        </div>
        <ProjectVisual type={meta.type} large />
        <div className="detail-overview">
          <div>
            <p className="eyebrow">THE OVERVIEW</p>
            <h2>What it’s all about.</h2>
          </div>
          <p>{project.description.detailed}</p>
        </div>
        <div className="detail-sections">
          {[
            {
              title: "My contribution",
              description: "The thinking and engineering behind the build.",
              items: project.role,
              icon: Layers3,
            },
            {
              title: "Core capabilities",
              description: "What the platform makes possible.",
              items: project.features,
              icon: Target,
            },
            {
              title: "The challenges",
              description: "Where the interesting problems lived.",
              items: project.challenges,
              icon: Lightbulb,
            },
            {
              title: "The outcomes",
              description: "The difference it made in the real world.",
              items: project.outcomes,
              icon: Check,
            },
          ]
            .filter((section) => section.items?.length)
            .map(({ title, description, items, icon }, index) => {
              const Icon = icon;
              return (
                <section className="detail-section" key={title}>
                  <div>
                    <span className="detail-section-number">0{index + 1}</span>
                    <h2>
                      <Icon size={22} />
                      {title}
                    </h2>
                    <p>{description}</p>
                  </div>
                  <ul>
                    {items.map((item) => (
                      <li key={item}>
                        <Check size={16} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
        </div>
        {project.images?.length > 0 && (
          <div className="project-gallery">
            {project.images.map((src, index) => (
              <img
                key={src}
                src={src}
                alt={`${project.name} screenshot ${index + 1}`}
                loading="lazy"
              />
            ))}
          </div>
        )}
        <Link className="next-project" to={`/project/${next.slug}`}>
          <div>
            <p className="eyebrow">UP NEXT</p>
            <h2>{next.name}</h2>
          </div>
          <ArrowRight size={28} />
        </Link>
      </article>
      <ContactCTA />
    </>
  );
}
