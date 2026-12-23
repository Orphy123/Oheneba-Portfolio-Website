import { useEffect, useRef } from "react";

const COLOURS = ["#ffffff", "#ffffff", "#cfe0ff", "#84b1ff", "#84b1ff", "#ffb39e"];
const TAU = Math.PI * 2;

const wrap = (value, size) => ((value % size) + size) % size;

const makeStars = (width, height) =>
  Array.from({ length: Math.round((width * height) / 4600) }, () => {
    const depth = Math.random() ** 2.2; // Mostly far away, a few close.
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      depth,
      size: 0.45 + depth * 1.25,
      glow: 0.3 + depth * 0.55,
      pace: 0.4 + Math.random() * 1.3,
      phase: Math.random() * TAU,
      colour: COLOURS[Math.floor(Math.random() * COLOURS.length)],
    };
  });

/** Quiet night sky behind the page: drifting, twinkling stars and the odd shooting star. */
const Starfield = () => {
  const canvas = useRef(null);

  useEffect(() => {
    const element = canvas.current;
    const context = element.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0, y: 0 };
    const lean = { x: 0, y: 0 };
    let width, height, stars, frame;
    let meteor = null;
    let nextMeteor = 4;

    const drawMeteor = (time) => {
      if (!meteor && time > nextMeteor) {
        meteor = {
          start: time,
          x: width * (0.25 + Math.random() * 0.7),
          y: height * Math.random() * 0.4,
        };
      }
      if (!meteor) return;
      const age = (time - meteor.start) / 1.1;
      if (age >= 1) {
        meteor = null;
        nextMeteor = time + 7 + Math.random() * 9;
        return;
      }
      const x = meteor.x - age * 420;
      const y = meteor.y + age * 190;
      const trail = context.createLinearGradient(x, y, x + 130, y - 59);
      trail.addColorStop(0, "#dbe7ff");
      trail.addColorStop(1, "rgba(132, 177, 255, 0)");
      context.globalAlpha = Math.sin(age * Math.PI) * 0.8;
      context.strokeStyle = trail;
      context.lineWidth = 1.4;
      context.beginPath();
      context.moveTo(x, y);
      context.lineTo(x + 130, y - 59);
      context.stroke();
    };

    const draw = (time) => {
      context.clearRect(0, 0, width, height);
      lean.x += (pointer.x - lean.x) * 0.04;
      lean.y += (pointer.y - lean.y) * 0.04;
      // Past the hero, dim the stars behind the text column so they don't compete with reading.
      const reading = Math.min(1, window.scrollY / 500);
      const column = Math.min(width, 1248) / 2;
      for (const star of stars) {
        const near = 0.2 + star.depth;
        const x = wrap(star.x - time * 3.5 * near - lean.x * 22 * near, width);
        const y = wrap(star.y - window.scrollY * 0.12 * near - lean.y * 22 * near, height);
        const twinkle = 0.62 + 0.38 * Math.sin(time * star.pace + star.phase);
        const behindText = Math.abs(x - width / 2) < column;
        context.globalAlpha = star.glow * twinkle * (behindText ? 0.8 - 0.5 * reading : 1);
        context.fillStyle = star.colour;
        context.beginPath();
        context.arc(x, y, star.size, 0, TAU);
        context.fill();
      }
      if (!still) drawMeteor(time);
      context.globalAlpha = 1;
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      // Phones change height as the address bar hides, so only reshuffle when the width changes.
      if (element.clientWidth !== width || !stars) {
        stars = makeStars(element.clientWidth, element.clientHeight);
      }
      width = element.clientWidth;
      height = element.clientHeight;
      element.width = width * ratio;
      element.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(performance.now() / 1000);
    };

    const loop = (now) => {
      draw(now / 1000);
      frame = requestAnimationFrame(loop);
    };

    const move = (event) => {
      pointer.x = event.clientX / width - 0.5;
      pointer.y = event.clientY / height - 0.5;
    };

    resize();
    window.addEventListener("resize", resize);
    if (!still) {
      nextMeteor = performance.now() / 1000 + 4;
      window.addEventListener("pointermove", move);
      frame = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas className='starfield' ref={canvas} aria-hidden='true' />;
};

export default Starfield;
