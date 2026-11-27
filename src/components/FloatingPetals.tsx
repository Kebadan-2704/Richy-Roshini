"use client";

import React, { useEffect, useRef } from "react";

interface Petal {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  rotation: number;
  rotationSpeed: number;
  color: string;
  type: "rose" | "jasmine" | "sparkle";
  opacity: number;
  flip: number;
  flipSpeed: number;
}

export default function FloatingPetals() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    // Respect reduced motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const isMobile = width < 768;
    // Gentle, restrained ambient petal count so text & portraits remain unobstructed
    const count = isMobile ? 10 : 18;

    const colors = ["#DCC9E8", "#E9DDF0", "#C6A8D6", "#FFF8FD", "#DFCCA9"];

    const petals: Petal[] = [];
    for (let i = 0; i < count; i++) {
      const typeRand = Math.random();
      const type: Petal["type"] =
        typeRand < 0.6 ? "rose" : typeRand < 0.85 ? "jasmine" : "sparkle";
      // Keep petals gently along screen edges on desktop to leave center readable
      const edgeBand =
        !isMobile && i % 3 !== 0
          ? i % 2 === 0
            ? Math.random() * width * 0.22
            : width - Math.random() * width * 0.22
          : Math.random() * width;

      petals.push({
        x: edgeBand,
        y: Math.random() * height,
        size: type === "sparkle" ? 1.8 + Math.random() * 2 : 7 + Math.random() * 6,
        speedX: -0.3 + Math.random() * 0.6,
        speedY: 0.45 + Math.random() * 0.7,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: -0.015 + Math.random() * 0.03,
        color: colors[Math.floor(Math.random() * colors.length)],
        type,
        opacity: 0.28 + Math.random() * 0.22,
        flip: Math.random() * Math.PI,
        flipSpeed: 0.015 + Math.random() * 0.02,
      });
    }

    const drawPetal = (p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.scale(1, Math.cos(p.flip));
      ctx.globalAlpha = p.opacity;

      if (p.type === "sparkle") {
        ctx.fillStyle = "#C7A77B";
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.type === "jasmine") {
        ctx.fillStyle = "#FFFDFE";
        for (let i = 0; i < 5; i++) {
          ctx.rotate((Math.PI * 2) / 5);
          ctx.beginPath();
          ctx.ellipse(0, -p.size * 0.55, p.size * 0.28, p.size * 0.5, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = "#C7A77B";
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.18, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(p.size * 0.85, -p.size * 0.6, p.size * 0.85, p.size * 0.6, 0, p.size);
        ctx.bezierCurveTo(-p.size * 0.85, p.size * 0.6, -p.size * 0.85, -p.size * 0.6, 0, -p.size);
        ctx.fill();
      }

      ctx.restore();
    };

    const render = () => {
      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < petals.length; i++) {
          const p = petals[i];
          p.x += p.speedX + Math.sin(p.y * 0.01) * 0.3;
          p.y += p.speedY;
          p.rotation += p.rotationSpeed;
          p.flip += p.flipSpeed;

          if (p.y > height + 20) {
            p.y = -20;
            p.x = Math.random() * width;
          }
          if (p.x > width + 20) p.x = -20;
          if (p.x < -20) p.x = width + 20;

          drawPetal(p);
        }
      }
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[5]"
      style={{ opacity: 0.7 }}
    />
  );
}
