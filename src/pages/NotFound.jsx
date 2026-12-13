import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="container not-found">
      <span className="not-found-number">
        404<span>.</span>
      </span>
      <p className="eyebrow">A SMALL DETOUR</p>
      <h1>This page is off the map.</h1>
      <p>Let’s get you back to something worth exploring.</p>
      <div>
        <Link to="/" className="button button-primary">
          <ArrowLeft size={17} /> Back home
        </Link>
        <Link to="/projects" className="button">
          Explore my work <ArrowUpRight size={17} />
        </Link>
      </div>
    </section>
  );
}
