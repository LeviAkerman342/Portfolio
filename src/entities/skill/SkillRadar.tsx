'use client';

import { useEffect, useRef } from 'react';

export function SkillRadar() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d')!;
    canvas.width = 660;
    canvas.height = 660;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const maxRadius = 280;

    const mySkills = [
      { level: 98 }, { level: 93 }, { level: 87 },
      { level: 90 }, { level: 94 }, { level: 89 }
    ];

    let animationId: number;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const accent = getComputedStyle(document.documentElement)
        .getPropertyValue('--accent')
        .trim();

      // Круги сетки
      for (let i = 1; i <= 5; i++) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, (maxRadius / 5) * i, 0, Math.PI * 2);
        ctx.strokeStyle = accent + '26'; // 15% opacity
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Лучи
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 2;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(
          centerX + maxRadius * Math.cos(angle),
          centerY + maxRadius * Math.sin(angle)
        );
        ctx.strokeStyle = accent + '4d'; // 30% opacity
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Заливка радара
      ctx.beginPath();
      mySkills.forEach((skill, i) => {
        const angle = (Math.PI / 3) * i - Math.PI / 2;
        const r = (skill.level / 100) * maxRadius;
        const x = centerX + r * Math.cos(angle);
        const y = centerY + r * Math.sin(angle);
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      });
      ctx.closePath();

      ctx.fillStyle = accent + '40';
      ctx.strokeStyle = accent;
      ctx.lineWidth = 5;
      ctx.shadowBlur = 40;
      ctx.shadowColor = accent;
      ctx.fill();
      ctx.stroke();

      // Точки на вершинах
      mySkills.forEach((skill, i) => {
        const angle = (Math.PI / 3) * i - Math.PI / 2;
        const r = (skill.level / 100) * maxRadius;
        const x = centerX + r * Math.cos(angle);
        const y = centerY + r * Math.sin(angle);

        ctx.beginPath();
        ctx.arc(x, y, 8, 0, Math.PI * 2);
        ctx.fillStyle = accent;
        ctx.shadowBlur = 30;
        ctx.shadowColor = accent;
        ctx.fill();
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    // Перерисовка при смене темы
    const observer = new MutationObserver(draw);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    return () => {
      observer.disconnect();
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="radar-wrapper">
      <canvas ref={canvasRef} className="w-full max-w-2xl mx-auto" />
      <div className="radar-scanline" />
      <div className="radar-center" />
      {/* твои skill-label остаются тут */}
    </div>
  );
}