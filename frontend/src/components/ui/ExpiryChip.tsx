import type { Expiry } from "@/lib/promoDisplay";

const STYLES: Record<Expiry["level"], { bg: string; color: string; icon: string }> = {
  neutral: { bg: "var(--bg-subtle)", color: "var(--text-2)", icon: "📅" },
  warn: { bg: "var(--warn-soft)", color: "var(--warn)", icon: "⏳" },
  urgent: { bg: "var(--urgent-soft)", color: "var(--urgent)", icon: "🔥" },
  expired: { bg: "var(--bg-subtle)", color: "var(--text-3)", icon: "⌛" },
};

/** Chip de caducidad coloreado según urgencia. */
export default function ExpiryChip({ expiry }: { expiry: Expiry }) {
  const s = STYLES[expiry.level];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: "3px 8px",
        borderRadius: "var(--r-pill)",
        background: s.bg,
        color: s.color,
        fontSize: 12,
        fontWeight: 600,
        whiteSpace: "nowrap",
      }}
    >
      <span aria-hidden>{s.icon}</span>
      {expiry.label}
    </span>
  );
}
