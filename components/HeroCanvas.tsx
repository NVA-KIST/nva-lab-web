"use client";

import { useEffect, useRef } from "react";

type Point = { x: number; y: number };
type Path = {
  points: Point[];
  len: number;
  offset: number;
  speed: number;
  color: string;
  phase: number;
};

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !canvas.parentElement) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let paths: Path[] = [];
    let frame = 0;
    const neon = ["#ff5a5f", "#5b8cff", "#f2c05e"];

    const buildPath = (): Path => {
      const edge = Math.floor(Math.random() * 4);
      let x = 0;
      let y = 0;
      if (edge === 0) {
        x = 0;
        y = Math.random() * height;
      } else if (edge === 1) {
        x = width;
        y = Math.random() * height;
      } else if (edge === 2) {
        x = Math.random() * width;
        y = 0;
      } else {
        x = Math.random() * width;
        y = height;
      }

      const cx = width / 2 + (Math.random() - 0.5) * width * 0.5;
      const cy = height / 2 + (Math.random() - 0.5) * height * 0.5;
      const points = [{ x, y }];
      points.push({ x: edge === 0 || edge === 1 ? cx : x, y: edge === 2 || edge === 3 ? cy : y });
      points.push({ x: cx, y: cy });

      const len = points.slice(1).reduce((sum, point, index) => {
        const previous = points[index];
        return sum + Math.hypot(point.x - previous.x, point.y - previous.y);
      }, 0);

      return {
        points,
        len,
        offset: Math.random() * len,
        speed: 0.05 + Math.random() * 0.06,
        color: neon[Math.floor(Math.random() * neon.length)],
        phase: Math.random() * Math.PI * 2
      };
    };

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      const dpr = window.devicePixelRatio || 1;
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(8, Math.round((width * height) / 90000));
      paths = Array.from({ length: count }, buildPath);
    };

    const strokePath = (points: Point[]) => {
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      points.slice(1).forEach((point) => ctx.lineTo(point.x, point.y));
      ctx.stroke();
    };

    const step = () => {
      ctx.clearRect(0, 0, width, height);

      paths.forEach((path) => {
        ctx.setLineDash([]);
        ctx.strokeStyle = "rgba(255,255,255,0.1)";
        ctx.lineWidth = 1;
        strokePath(path.points);

        ctx.strokeStyle = "rgba(255,255,255,0.75)";
        ctx.lineWidth = 1.3;
        ctx.setLineDash([26, Math.max(1, path.len - 26)]);
        path.offset -= path.speed * 4;
        if (path.offset < -path.len) path.offset += path.len;
        ctx.lineDashOffset = path.offset;
        strokePath(path.points);
        ctx.setLineDash([]);

        const end = path.points[path.points.length - 1];
        const pulse = 0.55 + 0.45 * Math.sin(frame * 0.03 + path.phase);
        ctx.save();
        ctx.shadowColor = path.color;
        ctx.shadowBlur = 14;
        ctx.fillStyle = path.color;
        ctx.globalAlpha = 0.75 * pulse + 0.15;
        ctx.beginPath();
        ctx.arc(end.x, end.y, 3 + pulse * 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      frame += 1;
      animation = requestAnimationFrame(step);
    };

    let animation = 0;
    resize();
    window.addEventListener("resize", resize);
    animation = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(animation);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />;
}
