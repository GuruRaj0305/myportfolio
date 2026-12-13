import { Award, Check, Download, GraduationCap } from "lucide-react";
import { EXPERIENCE, HOME } from "../../data";
import {
  ContactCTA,
  PageHeading,
  SectionHeading,
  TechPills,
} from "../../components/portfolio/PortfolioUI";

export default function Experience() {
  return (
    <>
      <section className="container page-section">
        <PageHeading
          eyebrow="THE JOURNEY / EXPERIENCE"
          title={
            <>
              Always building.
              <br />
              Always becoming<span className="accent">.</span>
            </>
          }
          description="From solving problems on the factory floor to shipping cloud-native software. Every chapter has shaped how I build."
        >
          <a
            href={EXPERIENCE.resumeLink}
            download="Gururaj_HR_Resume.pdf"
            className="button"
          >
            Download résumé <Download size={17} />
          </a>
        </PageHeading>
        <div className="experience-stat-strip">
          {HOME.about.stats.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
        <div className="career-layout">
          <div className="career-aside">
            <p className="eyebrow">01 / PROFESSIONAL JOURNEY</p>
            <h2>
              Making an impact,
              <br />
              one role at a time.
            </h2>
            <p>A little context behind the work.</p>
          </div>
          <div className="career-timeline">
            {EXPERIENCE.timeline.map((item, index) => (
              <article className="career-entry" key={item.company}>
                <span
                  className={`timeline-point ${index === 0 ? "current" : ""}`}
                />
                <div className="career-entry-date">
                  {item.time.join(" — ")}
                  {index === 0 && (
                    <span className="current-badge">Current role</span>
                  )}
                </div>
                <h3>{item.role}</h3>
                <p className="career-company">{item.company}</p>
                <p>{item.description}</p>
                {item.highlights && (
                  <ul className="career-highlights">
                    {item.highlights.map((point) => (
                      <li key={point}>
                        <Check size={16} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <TechPills items={item.technologies} />
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="achievements-section">
        <div className="container section">
          <SectionHeading
            eyebrow="02 / MEASURABLE IMPACT"
            title={
              <>
                A few things I’m proud of<span className="accent">.</span>
              </>
            }
          />
          <div className="achievement-grid">
            {EXPERIENCE.achievements.map((item, index) => (
              <article className="achievement-card" key={item}>
                <span>0{index + 1}</span>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="container section education-section">
        <SectionHeading
          eyebrow="03 / FOUNDATIONS & LEARNING"
          title={
            <>
              The learning never stops<span className="accent">.</span>
            </>
          }
        />
        <div className="education-layout">
          <article className="education-card">
            <span className="capability-icon violet">
              <GraduationCap size={25} />
            </span>
            <p className="eyebrow">EDUCATION</p>
            <h3>{EXPERIENCE.education.degree}</h3>
            <p>{EXPERIENCE.education.institution}</p>
            <div className="education-details">
              <span>{EXPERIENCE.education.time.join(" — ")}</span>
              <span>CGPA {EXPERIENCE.education.gpa}</span>
            </div>
            <p className="education-note">{EXPERIENCE.education.note}</p>
          </article>
          <div className="certification-list">
            {EXPERIENCE.certifications.map((item) => (
              <article className="certification" key={item.title}>
                <Award size={22} />
                <div>
                  <h3>{item.title}</h3>
                  <span>{item.issuer}</span>
                  <p>{item.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
