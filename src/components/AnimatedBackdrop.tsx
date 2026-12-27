import { useEffect, useRef } from 'react';

const METEORS = [
  { top: '8%', left: '25%', duration: '2.6s', delay: '0.2s' },
  { top: '16%', left: '55%', duration: '3.1s', delay: '1.1s' },
  { top: '24%', left: '78%', duration: '2.4s', delay: '2.0s' },
  { top: '34%', left: '42%', duration: '3.5s', delay: '0.7s' },
  { top: '42%', left: '88%', duration: '2.8s', delay: '1.8s' },
  { top: '12%', left: '68%', duration: '3.3s', delay: '2.6s' },
];

export function AnimatedBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let rafId = 0;
    const mousePt = { x: -1, y: -1 };
    const pts = Array.from({ length: 30 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00055,
      vy: (Math.random() - 0.5) * 0.00055,
    }));

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    const onMouseMove = (e: MouseEvent) => {
      mousePt.x = e.clientX;
      mousePt.y = e.clientY;
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const isDark = document.documentElement.classList.contains('dark');
      const dotCol = isDark ? 'rgba(56, 189, 248, 0.55)' : 'rgba(2, 132, 199, 0.42)';
      const lineCol = isDark ? '56, 189, 248' : '37, 99, 235';

      for (const p of pts) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > 1) p.vx *= -1;
        if (p.y < 0 || p.y > 1) p.vy *= -1;
      }

      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const ax = a.x * w;
        const ay = a.y * h;
        ctx.fillStyle = dotCol;
        ctx.beginPath();
        ctx.arc(ax, ay, 1.6, 0, Math.PI * 2);
        ctx.fill();

        if (mousePt.x > 0) {
          const md = Math.hypot(ax - mousePt.x, ay - mousePt.y);
          if (md < 165) {
            ctx.strokeStyle = `rgba(${lineCol}, ${(1 - md / 165) * 0.35})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(mousePt.x, mousePt.y);
            ctx.stroke();
          }
        }

        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const bx = b.x * w;
          const by = b.y * h;
          const d = Math.hypot(ax - bx, ay - by);
          if (d < 130) {
            ctx.strokeStyle = `rgba(${lineCol}, ${(1 - d / 130) * 0.16})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    resize();
    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <div
        className="aurora-a absolute -top-28 -left-24 w-[460px] h-[460px] rounded-full blur-[90px] opacity-40 dark:opacity-50"
        style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.42), rgba(59,130,246,0.2), transparent 70%)' }}
      />
      <div
        className="aurora-b absolute top-1/3 -right-24 w-[480px] h-[480px] rounded-full blur-[95px] opacity-35 dark:opacity-45"
        style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.4), rgba(236,72,153,0.2), transparent 70%)' }}
      />
      <div
        className="aurora-a absolute -bottom-24 left-1/3 w-[420px] h-[420px] rounded-full blur-[90px] opacity-30 dark:opacity-40"
        style={{
          animationDelay: '-5s',
          background: 'radial-gradient(circle, rgba(16,185,129,0.34), transparent 70%)',
        }}
      />
      <div className="retro-grid">
        <div className="retro-grid-plane" />
      </div>
      {METEORS.map((m, idx) => (
        <span
          key={idx}
          className="meteor hidden dark:block"
          style={{ top: m.top, left: m.left, animationDuration: m.duration, animationDelay: m.delay }}
        />
      ))}
      <canvas ref={canvasRef} className="w-full h-full opacity-70" />
    </div>
  );
}
