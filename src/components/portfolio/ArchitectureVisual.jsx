import { useEffect, useRef, useState } from "react";
import {
  Atom,
  Cloud,
  Layers3,
  MoveHorizontal,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import { createStrandScene } from "./strandScene";
import "./architecture.css";

const layers = [
  {
    name: "Frontend",
    tools: "React · TypeScript",
    shape: "atom",
    icon: Atom,
    color: "violet",
  },
  {
    name: "Backend",
    tools: "Node.js · FastAPI",
    shape: "layers",
    icon: Layers3,
    color: "blue",
  },
  {
    name: "AI integration",
    tools: "Claude · Tool-calling",
    shape: "bloom",
    icon: Sparkles,
    color: "peach",
  },
  {
    name: "Cloud & scale",
    tools: "Docker · AWS",
    shape: "globe",
    icon: Cloud,
    color: "mint",
  },
];

export default function ArchitectureVisual() {
  const canvas = useRef(null);
  const control = useRef(null);
  const scene = useRef(null);
  const [active, setActive] = useState(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    scene.current = createStrandScene(
      canvas.current,
      control.current,
      (step) => {
        setActive(layers[step] ?? null);
        return step < layers.length;
      },
    );
    return () => scene.current?.destroy();
  }, []);

  useEffect(() => scene.current?.select(active?.shape || "braid"), [active]);
  useEffect(() => scene.current?.pause(paused), [paused]);

  return (
    <div
      className="architecture"
      data-shape={active?.shape}
      data-paused={paused || undefined}
      role="group"
      aria-label="Explore my technology stack"
      onFocusCapture={() => scene.current?.stopTour()}
      onPointerDownCapture={() => scene.current?.stopTour()}
    >
      <div className="architecture-grid" />
      <svg
        className="architecture-orbits"
        viewBox="0 0 560 480"
        fill="none"
        aria-hidden="true"
      >
        <g transform="translate(280 225)">
          <circle r="195" strokeDasharray="2 7" />
          <circle r="178" />
          <ellipse rx="261" ry="95" transform="rotate(-21)" />
          <ellipse rx="261" ry="95" transform="rotate(21)" />
          <g className="orbit-markers">
            <path d="M-205 0h20m-10-10v20 M185 0h20m-10-10v20" />
            <circle cx="0" cy="-178" r="3" />
            <circle cx="0" cy="178" r="3" />
            <circle cx="-244" cy="15" r="2" />
            <circle cx="244" cy="-15" r="2" />
          </g>
        </g>
      </svg>
      <canvas ref={canvas} aria-hidden="true" />
      <button
        type="button"
        ref={control}
        className="sculpture-control"
        aria-label="Show next shape"
        aria-describedby="sculpture-hint"
        onClick={(event) => {
          if (!event.defaultPrevented)
            setActive(layers[layers.indexOf(active) + 1] ?? null);
        }}
      />
      {layers.map((layer) => {
        const Icon = layer.icon;
        return (
          <button
            type="button"
            key={layer.shape}
            className={`architecture-node node-${layer.shape}`}
            aria-label={`${layer.name}, ${layer.tools}`}
            aria-pressed={layer === active}
            onClick={() => setActive(layer === active ? null : layer)}
          >
            <span className={`node-icon ${layer.color}`}>
              <Icon size={21} />
            </span>
            <span className="node-text">
              <strong>{layer.name}</strong>
              <span>{layer.tools}</span>
            </span>
          </button>
        );
      })}
      <div className="architecture-controls">
        <span id="sculpture-hint">
          <span className="spin-hint">
            {paused ? (
              "Paused"
            ) : (
              <>
                <MoveHorizontal size={16} /> Drag to spin
              </>
            )}{" "}
            ·{" "}
          </span>
          Pick a layer
        </span>
        <button
          type="button"
          className="motion-toggle"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Play animation" : "Pause animation"}
        >
          {paused ? <Play size={14} /> : <Pause size={14} />}
        </button>
      </div>
    </div>
  );
}
