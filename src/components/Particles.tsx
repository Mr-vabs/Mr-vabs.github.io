import { useEffect, useRef } from "react";

/**
 * Tiny canvas particle field inspired by tsParticles.
 * Kept dependency-free so the portfolio remains fast and Termux-friendly.
 */
export function Particles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const points: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
    let width = 0;
    let height = 0;
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(coarse ? 24 : 42, Math.max(14, Math.floor((width * height) / 26000)));
      points.length = 0;
      for (let i = 0; i < count; i++) {
        points.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,
          r: Math.random() * 1.5 + 0.7,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const dark = document.documentElement.classList.contains("dark");
      const ink = dark ? "125, 153, 255" : "59, 91, 219";
      const coral = dark ? "255, 122, 94" : "255, 99, 71";
      const linkDistance = coarse ? 95 : 125;

      points.forEach((p, i) => {
        if (!reduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -5 || p.x > width + 5) p.vx *= -1;
          if (p.y < -5 || p.y > height + 5) p.vy *= -1;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${i % 5 === 0 ? coral : ink}, ${dark ? 0.34 : 0.2})`;
        ctx.fill();

        for (let j = i + 1; j < points.length; j++) {
          const q = points[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < linkDistance) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${ink}, ${(1 - distance / linkDistance) * (dark ? 0.12 : 0.075)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      });

      if (!reduced) raf = window.requestAnimationFrame(draw);
    };

    resize();
    draw();
    const onResize = () => { resize(); window.cancelAnimationFrame(raf); draw(); };
    window.addEventListener("resize", onResize, { passive: true });
    const observer = new MutationObserver(() => { window.cancelAnimationFrame(raf); draw(); });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      observer.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 opacity-80" />;
}
