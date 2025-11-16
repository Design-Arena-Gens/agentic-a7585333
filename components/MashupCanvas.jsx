import { useEffect, useRef } from "react";
import styles from "./MashupCanvas.module.css";

const items = [
  { label: "Rope", emoji: "🪢" },
  { label: "Coin", emoji: "🪙" },
  { label: "DVD Player", emoji: "💿" }
];

export default function MashupCanvas({ accent }) {
  const canvasRef = useRef(null);
  const angleRefs = useRef(
    Array.from({ length: items.length }, (_, idx) => idx * (Math.PI * 0.66))
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;

    const render = () => {
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;
      const radius = Math.min(width, height) / 2.5;

      const gradient = ctx.createRadialGradient(
        centerX,
        centerY,
        radius * 0.05,
        centerX,
        centerY,
        radius
      );
      gradient.addColorStop(0, `${accent}66`);
      gradient.addColorStop(1, "#0f172a");

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * 1.15, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = `${accent}aa`;
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.stroke();

      items.forEach((item, index) => {
        const angle = angleRefs.current[index];
        const x = centerX + Math.cos(angle) * radius * 0.85;
        const y = centerY + Math.sin(angle) * radius * 0.85;

        ctx.setLineDash([]);
        ctx.lineWidth = 3;
        ctx.strokeStyle = `${accent}55`;
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(x, y);
        ctx.stroke();

        ctx.fillStyle = "#0f172a";
        ctx.beginPath();
        ctx.arc(x, y, 28, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = `${accent}bb`;
        ctx.stroke();

        ctx.fillStyle = "#e2e8f0";
        ctx.font = "18px Inter, system-ui, sans-serif";
        const text = item.emoji;
        ctx.fillText(text, x - 10, y + 7);
      });

      ctx.fillStyle = "#e2e8f0";
      ctx.font = "600 20px Inter, system-ui, sans-serif";
      const title = "Choose-your-misadventure core";
      const textWidth = ctx.measureText(title).width;
      ctx.fillText(title, centerX - textWidth / 2, centerY + 6);

      ctx.setTransform(1, 0, 0, 1, 0, 0);
    };

    render();

    const animate = () => {
      angleRefs.current = angleRefs.current.map(
        (angle) => angle + Math.sin(Date.now() / 2000) * 0.0018 + 0.002
      );
      render();
      requestAnimationFrame(animate);
    };

    const animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [accent]);

  return (
    <div className={styles.wrapper}>
      <canvas ref={canvasRef} className={styles.canvas} />
      <span className={styles.caption}>Orbital ideation engine</span>
    </div>
  );
}
