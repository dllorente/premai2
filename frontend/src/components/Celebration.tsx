"use client";

import { useMemo } from "react";

const COLORS = ["#F59E0B", "#EF4444", "#10B981", "#3B82F6", "#8B5CF6", "#EC4899", "#14B8A6"];
const PIECES = 80;

/**
 * Modal de celebración con confeti (CSS puro, sin dependencias).
 * Reutilizable: hoy se usa al detectar una promo en un ticket;
 * más adelante, cuando una participación pase a «ganada».
 */
export default function Celebration({
  title = "¡Felicidades!",
  message,
  detail,
  onClose,
}: {
  title?: string;
  message: string;
  detail?: string;
  onClose: () => void;
}) {
  const pieces = useMemo(
    () =>
      Array.from({ length: PIECES }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 1.2,
        duration: 2.4 + Math.random() * 1.8,
        size: 6 + Math.random() * 8,
        rotate: Math.random() * 360,
        drift: (Math.random() - 0.5) * 120,
        color: COLORS[i % COLORS.length],
        round: Math.random() > 0.7,
      })),
    []
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      style={{ position: "fixed", inset: 0, zIndex: 900, background: "rgba(0,0,0,0.35)", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", padding: 20 }}
    >
      <style>{`
        @keyframes premai-confetti-fall {
          0%   { transform: translate3d(0, -10vh, 0) rotate(0deg); opacity: 1; }
          100% { transform: translate3d(var(--drift), 110vh, 0) rotate(720deg); opacity: 0.9; }
        }
        @keyframes premai-pop {
          0%   { transform: scale(0.6); opacity: 0; }
          70%  { transform: scale(1.05); opacity: 1; }
          100% { transform: scale(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          .premai-confetti { display: none; }
        }
      `}</style>

      {pieces.map((p, i) => (
        <span
          key={i}
          className="premai-confetti"
          aria-hidden
          style={{
            position: "absolute",
            top: 0,
            left: `${p.left}%`,
            width: p.size,
            height: p.round ? p.size : p.size * 0.6,
            background: p.color,
            borderRadius: p.round ? "50%" : 2,
            transform: `rotate(${p.rotate}deg)`,
            animation: `premai-confetti-fall ${p.duration}s ${p.delay}s ease-in forwards`,
            ["--drift" as string]: `${p.drift}px`,
            pointerEvents: "none",
          }}
        />
      ))}

      <div
        onClick={(e) => e.stopPropagation()}
        style={{ position: "relative", background: "var(--bg-card, #fff)", borderRadius: 24, padding: "28px 24px", maxWidth: 360, width: "100%", textAlign: "center", boxShadow: "0 20px 50px rgba(0,0,0,0.25)", animation: "premai-pop 0.45s ease-out" }}
      >
        <div style={{ fontSize: 48, lineHeight: 1 }}>🎉</div>
        <p style={{ fontSize: 24, fontWeight: 800, color: "var(--text-1)", fontFamily: "Syne, sans-serif", marginTop: 10 }}>{title}</p>
        <p style={{ fontSize: 16, fontWeight: 700, color: "var(--text-1)", marginTop: 10 }}>{message}</p>
        {detail && <p style={{ fontSize: 13, color: "var(--text-3)", marginTop: 8 }}>{detail}</p>}
        <button
          onClick={onClose}
          style={{ marginTop: 20, width: "100%", background: "var(--primary)", color: "#fff", border: "none", borderRadius: 14, padding: 14, fontSize: 15, fontWeight: 700, cursor: "pointer" }}
        >
          ¡Genial!
        </button>
      </div>
    </div>
  );
}
