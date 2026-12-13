import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { HOME } from "../../data";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Link to="/" className="brand">
              <span className="brand-mark" aria-hidden="true">
                g<span>.</span>
              </span>
              <span>
                gururaj<span className="brand-suffix">.hr</span>
              </span>
            </Link>
            <p>Thoughtful interfaces. Powerful systems.</p>
          </div>
          <div className="footer-socials">
            {HOME.social
              .filter((link) => link.label !== "Website")
              .map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                >
                  {link.label}
                  <ArrowUpRight size={14} />
                </a>
              ))}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Gururaj HR</span>
          <span>Designed with intention. Built with React.</span>
          <a href="#main-content">
            Back to top <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
