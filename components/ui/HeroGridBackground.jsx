"use client";

import { useEffect, useRef } from "react";

export default function HeroGridBackground({
  cellSize = 56,
  hoverRadius = 140,
  shootingStarRate = 0.6,
  className = "",
}) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let highlights = [];
    let stars = [];

    const mouse = { x: -9999, y: -9999, active: false };
    let raf = 0;
    let lastT = performance.now();
    let starAccumulator = 0;

    function rebuild() {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / cellSize) + 1;
      rows = Math.ceil(height / cellSize) + 1;

      const total = cols * rows;
      const count = Math.max(8, Math.round(total / 28));
      highlights = [];
      for (let i = 0; i < count; i++) {
        highlights.push({
          c: Math.floor(Math.random() * cols),
          r: Math.floor(Math.random() * rows),
          phase: Math.random() * Math.PI * 2,
          speed: 0.4 + Math.random() * 0.8,
          base: 0.05 + Math.random() * 0.14,
        });
      }
    }

    function spawnStar() {
      const vertical = Math.random() < 0.6;
      if (vertical) {
        const col = Math.floor(Math.random() * cols);
        const x = col * cellSize;
        const dir = Math.random() < 0.85 ? 1 : -1;
        const startY = dir === 1 ? -cellSize * 2 : height + cellSize * 2;
        stars.push({
          x,
          y: startY,
          vx: 0,
          vy: dir * (260 + Math.random() * 220),
          life: 0,
          maxLife: 1.6 + Math.random() * 1.2,
          tail: 90 + Math.random() * 90,
        });
      } else {
        const row = Math.floor(Math.random() * rows);
        const y = row * cellSize;
        const dir = Math.random() < 0.5 ? 1 : -1;
        const startX = dir === 1 ? -cellSize * 2 : width + cellSize * 2;
        stars.push({
          x: startX,
          y,
          vx: dir * (280 + Math.random() * 240),
          vy: 0,
          life: 0,
          maxLife: 1.6 + Math.random() * 1.2,
          tail: 90 + Math.random() * 90,
        });
      }
    }

    function render(now) {
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;

      const bg = ctx.createLinearGradient(0, 0, 0, height);
      bg.addColorStop(0, "#06091e");
      bg.addColorStop(0.45, "#0c1f6e");
      bg.addColorStop(1, "#1d4ed8");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      const glow = ctx.createRadialGradient(
        width * 0.5,
        height * 1.05,
        0,
        width * 0.5,
        height * 1.05,
        Math.max(width, height) * 0.75
      );
      glow.addColorStop(0, "rgba(96,165,250,0.60)");
      glow.addColorStop(0.35, "rgba(37,99,235,0.25)");
      glow.addColorStop(1, "rgba(37,99,235,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const t = now / 1000;
      for (const h of highlights) {
        const a = h.base + Math.sin(t * h.speed + h.phase) * 0.04 + 0.04;
        ctx.fillStyle = `rgba(147,197,253,${Math.max(0, a).toFixed(3)})`;
        ctx.fillRect(h.c * cellSize, h.r * cellSize, cellSize, cellSize);
      }

      if (mouse.active) {
        const c = Math.floor(mouse.x / cellSize);
        const r = Math.floor(mouse.y / cellSize);
        if (c >= 0 && c < cols && r >= 0 && r < rows) {
          ctx.fillStyle = "rgba(191,219,254,0.28)";
          ctx.fillRect(c * cellSize, r * cellSize, cellSize, cellSize);
        }
      }

      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(255,255,255,0.055)";
      ctx.beginPath();
      for (let c = 0; c <= cols; c++) {
        const x = c * cellSize + 0.5;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let r = 0; r <= rows; r++) {
        const y = r * cellSize + 0.5;
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      starAccumulator += dt * shootingStarRate;
      while (starAccumulator >= 1) {
        spawnStar();
        starAccumulator -= 1;
      }

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = stars.length - 1; i >= 0; i--) {
        const s = stars[i];
        s.life += dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;

        const lifeT = s.life / s.maxLife;
        let alpha = 1;
        if (lifeT < 0.1) alpha = lifeT / 0.1;
        else if (lifeT > 0.85) alpha = Math.max(0, (1 - lifeT) / 0.15);

        const tx = s.x - (s.vx === 0 ? 0 : Math.sign(s.vx) * s.tail);
        const ty = s.y - (s.vy === 0 ? 0 : Math.sign(s.vy) * s.tail);
        const grad = ctx.createLinearGradient(tx, ty, s.x, s.y);
        grad.addColorStop(0, "rgba(255,255,255,0)");
        grad.addColorStop(1, `rgba(219,234,254,${0.9 * alpha})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();

        ctx.fillStyle = `rgba(255,255,255,${alpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(96,165,250,${0.5 * alpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 4.5, 0, Math.PI * 2);
        ctx.fill();

        if (
          s.life > s.maxLife ||
          s.x < -200 ||
          s.x > width + 200 ||
          s.y < -200 ||
          s.y > height + 200
        ) {
          stars.splice(i, 1);
        }
      }
      ctx.restore();

      const vg = ctx.createLinearGradient(0, 0, 0, height * 0.45);
      vg.addColorStop(0, "rgba(0,0,15,0.55)");
      vg.addColorStop(1, "rgba(0,0,15,0)");
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, width, height * 0.45);

      raf = requestAnimationFrame(render);
    }

    function onMove(e) {
      const rect = wrap.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    }
    function onLeave() {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
    }

    const ro = new ResizeObserver(rebuild);
    ro.observe(wrap);
    rebuild();

    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", () => {
      lastT = performance.now();
    });

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
    };
  }, [cellSize, hoverRadius, shootingStarRate]);

  return (
    <div
      ref={wrapRef}
      className={`absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
