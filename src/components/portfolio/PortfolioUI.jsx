import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CloudUpload,
  Code2,
  Database,
  File,
  Folder,
  GitBranch,
  Layers3,
  LockKeyhole,
  MessageSquare,
  Server,
  Sparkles,
  Workflow,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { animatePreview } from "./animatePreview";
import { projectMeta } from "./projectMeta";

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  actionTo,
}) {
  return (
    <div className="section-heading-row">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
      {action && (
        <Link className="text-link" to={actionTo}>
          {action}
          <ArrowUpRight size={18} />
        </Link>
      )}
    </div>
  );
}

export function PageHeading({ eyebrow, title, description, children }) {
  return (
    <div className="page-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="page-description">{description}</p>
      {children}
    </div>
  );
}

export function TechPills({ items }) {
  return (
    <div className="tech-pills">
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );
}

export function ProjectVisual({ type, large = false }) {
  return (
    <div
      className={`project-visual visual-${type} ${large ? "visual-large" : ""}`}
      ref={animatePreview}
      aria-hidden="true"
    >
      <div className="visual-dot-grid" />
      {type === "saas" ? (
        <div className="saas-diagram">
          <div className="diagram-tenants">
            <span>Tenant A</span>
            <span>Tenant B</span>
            <span>Tenant C</span>
          </div>
          <div className="diagram-trunk" />
          <div className="diagram-gateway">
            <Layers3 size={17} />
            API Gateway
            <span className="mini-status" />
          </div>
          <div className="diagram-trunk" />
          <div className="diagram-services">
            <span>
              <LockKeyhole size={15} />
              Auth
            </span>
            <span>
              <Server size={15} />
              Services
            </span>
            <span>
              <Database size={15} />
              Data
            </span>
          </div>
          <span className="visual-caption">
            ISOLATED BY DESIGN. CONNECTED AT SCALE.
          </span>
        </div>
      ) : type === "ai" ? (
        <div className="ai-preview">
          <div className="ai-preview-title">
            <span>
              <Sparkles size={16} /> Project assistant
            </span>
            <span className="mini-status" />
          </div>
          <div className="chat-question">
            Which tasks need my attention?
            <MessageSquare size={13} />
          </div>
          <div className="chat-answer">
            <span className="ai-avatar">
              <Sparkles size={15} />
            </span>
            <div>
              <strong>A little clarity, instantly.</strong>
              <span>Project insights, in plain language.</span>
              <div className="answer-line" />
              <div className="answer-line short" />
            </div>
          </div>
          <span className="ai-speed">
            <Check size={12} /> Secure, scoped answers in &lt;3s
          </span>
        </div>
      ) : type === "files" ? (
        <div className="files-preview">
          <div className="file-stack">
            <span>
              <File size={17} />
              design.fig
              <Check size={13} />
            </span>
            <span>
              <GitBranch size={17} />
              source-code
              <Check size={13} />
            </span>
            <span>
              <Folder size={17} />
              project-assets
              <Check size={13} />
            </span>
          </div>
          <div className="file-upload">
            <CloudUpload size={28} strokeWidth={1.5} />
            <span>Store. Process. Scale.</span>
            <div className="upload-track">
              <i />
            </div>
          </div>
        </div>
      ) : type === "tasks" ? (
        <div className="kanban-preview">
          {["To do", "In progress", "Done"].map((name, i) => (
            <div key={name}>
              <span className="kanban-label">
                {name}
                <i>{i === 1 ? 2 : 3}</i>
              </span>
              {[0, 1, 2].slice(0, i === 1 ? 2 : 3).map((item) => (
                <div key={item} className="kanban-card">
                  <span />
                  <span />
                  <i className={`kanban-tag tag-${i}`} />
                </div>
              ))}
            </div>
          ))}
        </div>
      ) : type === "calendar" ? (
        <div className="calendar-preview">
          <div>
            <strong>Appointments</strong>
            <span>Synced with Google Calendar</span>
          </div>
          <div className="calendar-days">
            {["M", "T", "W", "T", "F"].map((day, i) => (
              <div key={i}>
                <span>{day}</span>
                <strong>{12 + i}</strong>
                <i />
                <i />
              </div>
            ))}
          </div>
          <span className="calendar-event">
            <Check size={13} /> Every schedule, in sync.
          </span>
        </div>
      ) : (
        <div className="commerce-preview">
          <div className="api-method">
            GET <span>/api/products</span>
            <span className="api-ok">200 OK</span>
          </div>
          <div className="api-code">
            <span>{"{"}</span>
            <p>
              <span>"endpoint"</span>: "your next idea",
            </p>
            <p>
              <span>"configuration"</span>: "no code",
            </p>
            <p>
              <span>"possibilities"</span>: "open"
            </p>
            <span>{"}"}</span>
          </div>
          <div className="api-footer">
            <Code2 size={14} /> Configure. Generate. Ship.
          </div>
        </div>
      )}
    </div>
  );
}

export function ProjectCard({ project }) {
  const meta = projectMeta[project.slug];
  return (
    <NavLink
      to={`/project/${project.slug}`}
      className="work-card"
      viewTransition
    >
      <ProjectVisual type={meta.type} />
      <div className="work-card-body">
        <div className="work-card-meta">
          <span>{meta.label}</span>
          <ArrowUpRight size={20} />
        </div>
        <h3>{project.name}</h3>
        <p>{meta.short}</p>
        <TechPills items={project.techStack.slice(0, 3)} />
        <div className="work-card-bottom">
          <span className="project-metric">
            <span />
            {meta.metric}
          </span>
          <span className="case-study-link">
            View project <ArrowRight size={15} />
          </span>
        </div>
      </div>
    </NavLink>
  );
}

export function ContactCTA() {
  return (
    <section className="container cta-section">
      <div className="cta-content">
        <div className="cta-copy">
          <p className="eyebrow">
            <span className="status-dot" /> OPEN TO OPPORTUNITIES
          </p>
          <h2>
            Something in mind?
            <br />
            Let’s build it well<span className="accent">.</span>
          </h2>
          <p>
            Have an interesting challenge or a team I should meet?
            <br className="desktop-break" /> I’d love to hear what you’re
            building.
          </p>
          <Link to="/contact" className="button button-primary">
            Let’s talk <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="cta-art" aria-hidden="true">
          <div className="cta-orbit" />
          <div className="cta-orbit orbit-small" />
          <div className="cta-art-center">
            <Workflow size={48} strokeWidth={1.2} />
          </div>
          <span className="cta-spark spark-one">+</span>
          <span className="cta-spark spark-two">+</span>
        </div>
      </div>
    </section>
  );
}
