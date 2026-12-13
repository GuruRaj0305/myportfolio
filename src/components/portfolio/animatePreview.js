// React callback ref. Run the little workflow once on arrival, then let
// visitors replay it by hovering or returning with the keyboard.
export function animatePreview(visual) {
  if (!visual.animate || !window.IntersectionObserver) return;
  const card = visual.closest(".work-card") || visual;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const animations = new Set();
  const ease = "cubic-bezier(.22, 1, .36, 1)";

  function play(selector, frames, duration, delay = 0, stagger = 0) {
    visual.querySelectorAll(selector).forEach((item, index) => {
      const animation = item.animate(frames, {
        duration,
        delay: delay + index * stagger,
        easing: ease,
        fill: "backwards",
      });
      animations.add(animation);
      animation.onfinish = () => animations.delete(animation);
    });
  }

  function stop() {
    for (const animation of animations) animation.cancel();
    animations.clear();
  }

  const lift = [
    { translate: "0 7px", opacity: 0.2 },
    { translate: "0 0", opacity: 1 },
  ];
  const draw = [{ scale: "0 1" }, { scale: "1 1" }];
  const pulse = [{ scale: 1 }, { scale: 1.09, offset: 0.36 }, { scale: 1 }];

  function run() {
    if (animations.size || reduced.matches) return;
    if (visual.classList.contains("visual-saas")) {
      play(".diagram-tenants span", pulse, 420, 0, 60);
      play(
        ".diagram-trunk",
        [
          { background: "#8140ef", scale: "1 0" },
          { background: "#8140ef", scale: "1 1" },
          { background: "#c5b0df", scale: "1 1" },
        ],
        500,
        240,
        360,
      );
      play(
        ".diagram-gateway",
        [
          { background: "#ffffffed" },
          { background: "#e6d7ff", scale: 1.045 },
          { background: "#ffffffed" },
        ],
        520,
        360,
      );
      play(".diagram-services span", lift, 350, 690, 70);
    } else if (visual.classList.contains("visual-ai")) {
      play(".chat-question", lift, 380);
      play(
        ".ai-avatar",
        [
          { rotate: "-90deg", scale: 0.4 },
          { rotate: "0deg", scale: 1 },
        ],
        500,
        160,
      );
      play(".chat-answer > div, .ai-speed", lift, 420, 240, 550);
      play(".answer-line", draw, 460, 350, 120);
    } else if (visual.classList.contains("visual-files")) {
      play(".file-stack > span", lift, 480, 0, 85);
      play(".file-stack svg:last-child", pulse, 400, 240, 100);
      play(
        ".file-upload > svg",
        [{ translate: "0 0" }, { translate: "0 -5px" }, { translate: "0 0" }],
        670,
        210,
      );
      play(".upload-track i", draw, 850, 220);
    } else if (visual.classList.contains("visual-tasks")) {
      play(
        ".kanban-card",
        [
          { translate: "-9px 0", opacity: 0.3 },
          { translate: "0 0", opacity: 1 },
        ],
        430,
        0,
        75,
      );
    } else if (visual.classList.contains("visual-calendar")) {
      play(".calendar-days i", draw, 350, 0, 55);
      play(".calendar-event", lift, 350, 600);
    } else {
      play(
        ".api-code p",
        [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }],
        450,
        0,
        180,
      );
      play(".api-ok, .api-footer", lift, 400, 630, 100);
    }
  }

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        run();
        observer.disconnect();
      }
    },
    { threshold: 0.25 },
  );
  observer.observe(visual);
  card.addEventListener("mouseenter", run);
  card.addEventListener("focus", run);
  reduced.addEventListener("change", stop);
  return () => {
    stop();
    observer.disconnect();
    card.removeEventListener("mouseenter", run);
    card.removeEventListener("focus", run);
    reduced.removeEventListener("change", stop);
  };
}
