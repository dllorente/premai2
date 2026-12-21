"use client";

/** Chip de filtro seleccionable. Altura 36px (+ hueco) para tocar cómodo en móvil. */
export default function Chip({
  label,
  active,
  onClick,
  count,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  count?: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      style={{
        flexShrink: 0,
        height: 36,
        padding: "0 var(--s4)",
        borderRadius: "var(--r-pill)",
        border: "1px solid",
        borderColor: active ? "var(--primary)" : "var(--border)",
        background: active ? "var(--primary)" : "var(--bg-card)",
        color: active ? "#FFFFFF" : "var(--text-2)",
        fontSize: 13,
        fontWeight: 600,
        cursor: "pointer",
        whiteSpace: "nowrap",
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
      }}
    >
      {label}
      {count !== undefined && (
        <span style={{ fontSize: 12, opacity: active ? 0.85 : 0.7 }}>{count}</span>
      )}
    </button>
  );
}
