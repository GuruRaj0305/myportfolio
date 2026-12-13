import {
  ArrowUpRight,
  Atom,
  Braces,
  Cloud,
  Database,
  Layers3,
  Sparkles,
} from "lucide-react";

export default function ArchitectureVisual() {
  return (
    <div
      className="architecture"
      role="img"
      aria-label="Connected software architecture: React interfaces, Node.js and FastAPI services, AI integrations, and AWS cloud infrastructure."
    >
      <div className="architecture-grid" />
      <div className="architecture-label">
        <span className="tiny-cross">+</span> FROM IDEA TO PRODUCTION{" "}
        <ArrowUpRight size={13} />
      </div>
      <svg
        className="architecture-lines"
        viewBox="0 0 560 480"
        fill="none"
        aria-hidden="true"
      >
        <circle
          className="architecture-orbit orbit-outer"
          cx="280"
          cy="240"
          r="177"
        />
        <circle className="architecture-orbit" cx="280" cy="240" r="111" />
        <path
          className="connection"
          d="M280 240H147Q132 240 132 225V147M280 240H415Q430 240 430 225V147M280 240H147Q132 240 132 255V335M280 240H415Q430 240 430 255V335"
        />
        <path
          className="connection-flow"
          d="M132 147V225Q132 240 147 240H280H415Q430 240 430 255V335"
        />
        <path
          className="connection-flow flow-two"
          d="M430 147V225Q430 240 415 240H280H147Q132 240 132 255V335"
        />
        <circle cx="280" cy="129" r="3" fill="#c7b6ed" />
        <circle cx="280" cy="351" r="3" fill="#c7b6ed" />
        <path
          d="M90 240h8m-4-4v8M462 240h8m-4-4v8M276 63h8m-4-4v8M276 417h8m-4-4v8"
          stroke="#c7c2d1"
        />
      </svg>
      <div className="architecture-center">
        <Braces size={38} strokeWidth={1.6} />
        <span className="center-dot" />
      </div>
      <div className="architecture-node node-frontend">
        <div className="node-icon violet">
          <Atom size={22} />
        </div>
        <div>
          <strong>Frontend</strong>
          <span>React · TypeScript</span>
        </div>
      </div>
      <div className="architecture-node node-backend">
        <div className="node-icon blue">
          <Layers3 size={21} />
        </div>
        <div>
          <strong>Backend</strong>
          <span>Node.js · FastAPI</span>
        </div>
      </div>
      <div className="architecture-node node-ai">
        <div className="node-icon peach">
          <Sparkles size={21} />
        </div>
        <div>
          <strong>AI integration</strong>
          <span>Claude · Tool-calling</span>
        </div>
      </div>
      <div className="architecture-node node-cloud">
        <div className="node-icon mint">
          <Cloud size={22} />
        </div>
        <div>
          <strong>Cloud & scale</strong>
          <span>Docker · AWS</span>
        </div>
      </div>
      <div className="architecture-database">
        <Database size={14} />
        <span>Built to work together.</span>
      </div>
      <div className="architecture-status">
        <span className="status-dot" /> Engineered for the real world{" "}
        <span className="status-bars">
          <i />
          <i />
          <i />
          <i />
        </span>
      </div>
    </div>
  );
}
