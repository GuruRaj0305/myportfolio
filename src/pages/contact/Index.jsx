import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";
import { Link } from "react-router-dom";

const email = "gururajhr0305l@gmail.com";
const contactLinks = [
  {
    title: "LinkedIn",
    value: "Let’s connect professionally",
    href: "https://linkedin.com/in/gururajhr",
    icon: Linkedin,
    color: "blue",
  },
  {
    title: "GitHub",
    value: "A look behind the builds",
    href: "https://github.com/gururaj0305",
    icon: Github,
    color: "violet",
  },
  {
    title: "Give me a call",
    value: "+91 98806 99054",
    href: "tel:+919880699054",
    icon: Phone,
    color: "mint",
  },
];

export default function ContactPage() {
  const [copyState, setCopyState] = useState("");
  const resetTimer = useRef(null);
  useEffect(() => () => clearTimeout(resetTimer.current), []);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopyState("Email copied");
    } catch {
      setCopyState("Please select and copy the email address above");
    }
    clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setCopyState(""), 4000);
  };

  return (
    <section className="container page-section contact-page">
      <div className="contact-layout">
        <div className="contact-copy">
          <span className="availability">
            <span className="status-dot" /> Open to new opportunities
          </span>
          <p className="eyebrow">SAY HELLO / CONTACT</p>
          <h1>
            Great things
            <br />
            begin with
            <br />
            <span className="accent">a hello.</span>
          </h1>
          <p>
            I’m looking for thoughtful teams, interesting challenges, and the
            chance to build something that matters.
          </p>
          <p>Have a role, a project, or a good idea in mind? Let’s talk.</p>
          <a
            className="text-link"
            href="/resume_gururaj.pdf"
            download="Gururaj_HR_Resume.pdf"
          >
            Get my résumé <Download size={17} />
          </a>
          <div className="contact-note">
            <span className="small-line" /> A real person. A real conversation.
          </div>
        </div>
        <div className="contact-channels">
          <div className="email-card">
            <span className="capability-icon violet">
              <Mail size={24} />
            </span>
            <p className="eyebrow">THE BEST PLACE TO START</p>
            <h2>
              Drop me a line<span className="accent">.</span>
            </h2>
            <a className="email-address" href={`mailto:${email}`}>
              {email}
            </a>
            <p>
              A question, an opportunity, or just a quick hello.
              <br />
              My inbox is open.
            </p>
            <div className="email-actions">
              <a className="button button-primary" href={`mailto:${email}`}>
                Write an email <ArrowUpRight size={17} />
              </a>
              <button
                className="copy-button"
                type="button"
                aria-label="Copy email address"
                onClick={copyEmail}
              >
                {copyState === "Email copied" ? (
                  <Check size={18} />
                ) : (
                  <Copy size={18} />
                )}
              </button>
            </div>
            <span className="copy-feedback" role="status">
              {copyState}
            </span>
          </div>
          {contactLinks.map(({ title, value, href, icon, color }) => {
            const Icon = icon;
            return (
              <a
                key={title}
                className="contact-channel"
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noreferrer" : undefined}
              >
                <span className={`node-icon ${color}`}>
                  <Icon size={21} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{value}</p>
                </div>
                <ArrowUpRight size={19} />
              </a>
            );
          })}
        </div>
      </div>
      <div className="contact-bottom-note">
        <span>Still getting to know my work?</span>
        <Link to="/projects" className="text-link">
          Explore the projects <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}
