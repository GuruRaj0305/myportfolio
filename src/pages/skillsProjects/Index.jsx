import { useSearchParams } from "react-router-dom";
import { ArrowUpRight, Search, X } from "lucide-react";
import { PROJECTS, SKILLS } from "../../data";
import {
  ContactCTA,
  PageHeading,
  ProjectCard,
  SectionHeading,
  TechPills,
} from "../../components/portfolio/PortfolioUI";
import { projectMeta } from "../../components/portfolio/projectMeta";

const filters = [
  "All projects",
  "Platforms",
  "AI & automation",
  "Cloud & backend",
];
const skillGroups = [
  { title: "Frontend", number: "01", items: SKILLS.development.frontend },
  {
    title: "Backend & languages",
    number: "02",
    items: [
      ...new Set([
        ...SKILLS.development.backend,
        ...SKILLS.development.programming,
      ]),
    ],
  },
  { title: "AI & LLM integration", number: "03", items: SKILLS.ai },
  { title: "Databases", number: "04", items: SKILLS.development.databases },
  { title: "Cloud & delivery", number: "05", items: SKILLS.devops },
  {
    title: "Architecture & tools",
    number: "06",
    items: [...SKILLS.architectures, ...SKILLS.tools],
  },
];

export default function SkillsAndProject() {
  // Back should land on the same card that expanded into the project.
  const [params, setParams] = useSearchParams();
  const filter =
    filters.find((item) => item === params.get("category")) ?? filters[0];
  const query = params.get("q") ?? "";
  function updateResults(category, search) {
    const next = new URLSearchParams(params);
    if (category === filters[0]) next.delete("category");
    else next.set("category", category);
    if (search) next.set("q", search);
    else next.delete("q");
    setParams(next, {
      replace: true,
      preventScrollReset: true,
      flushSync: true,
    });
  }
  const projects = Object.values(PROJECTS).filter(
    (project) =>
      (filter === "All projects" ||
        projectMeta[project.slug].category === filter) &&
      `${project.name} ${project.tagline} ${project.techStack.join(" ")}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <section className="container page-section">
        <PageHeading
          eyebrow="THE WORK / PROJECTS & SKILLS"
          title={
            <>
              Less talk.
              <br />
              More shipped<span className="accent">.</span>
            </>
          }
          description="Production platforms, thoughtful tools, and systems built to solve real problems. Here’s a closer look at my work."
        />
        <div className="project-toolbar">
          <div
            className="filter-tabs"
            role="group"
            aria-label="Filter projects by category"
          >
            {filters.map((item) => (
              <button
                type="button"
                key={item}
                aria-pressed={filter === item}
                className={filter === item ? "is-active" : ""}
                onClick={() => updateResults(item, query)}
              >
                {item}
                {item === "All projects" && (
                  <span>{Object.keys(PROJECTS).length}</span>
                )}
              </button>
            ))}
          </div>
          <div className="project-search">
            <Search size={17} />
            <input
              type="search"
              aria-label="Search projects or technologies"
              placeholder="Find a project or technology…"
              value={query}
              onChange={(event) => updateResults(filter, event.target.value)}
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => updateResults(filter, "")}
              >
                <X size={15} />
              </button>
            )}
          </div>
        </div>
        <p className="result-count" role="status">
          {projects.length} {projects.length === 1 ? "project" : "projects"}
          {filter !== "All projects"
            ? ` in ${filter.toLowerCase()}`
            : " to explore"}
        </p>
        <div className="work-grid projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
        {projects.length === 0 && (
          <div className="empty-state">
            <Search size={30} />
            <h2>No matches just yet.</h2>
            <p>Try another technology, or take a look at all my projects.</p>
            <button
              type="button"
              className="button"
              onClick={() => updateResults(filters[0], "")}
            >
              Reset filters <ArrowUpRight size={17} />
            </button>
          </div>
        )}
      </section>
      <section className="skills-section">
        <div className="container section">
          <SectionHeading
            eyebrow="THE TOOLKIT / CAPABILITIES"
            title={
              <>
                The right tools.
                <br />
                Thoughtfully applied<span className="accent">.</span>
              </>
            }
            description="A connected skill set, from the interface to the infrastructure."
          />
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article className="skill-group" key={group.title}>
                <div>
                  <span>{group.number}</span>
                  <h3>{group.title}</h3>
                </div>
                <TechPills items={group.items} />
              </article>
            ))}
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
