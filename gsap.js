const canvas = document.querySelector(".canvas-wrap");
const panel = document.querySelector(".results-panel");

gsap.fromTo(
  canvas,
  { opacity: 0 },
  { opacity: 1, duration: 0.4, ease: "power1.out" }
);

gsap.fromTo(
  panel,
  { opacity: 0, y: 8 },
  { opacity: 1, y: 0, duration: 0.4, ease: "power1.out", delay: 0.1 }
);
