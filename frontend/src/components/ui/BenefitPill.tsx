import type { Benefit } from "@/lib/promoDisplay";

const STYLES: Record<Benefit["variant"], { bg: string; color: string }> = {
  money: { bg: "var(--money)", color: "var(--money-ink)" },
  free: { bg: "var(--free)", color: "#FFFFFF" },
  raffle: { bg: "var(--raffle)", color: "#FFFFFF" },
};

/** Pastilla del beneficio: tamaño fijo, una sola línea, cifra en tipografía display. */
export default function BenefitPill({ benefit, size = "md" }: { benefit: Benefit; size?: "md" | "lg" }) {
  const s = STYLES[benefit.variant];
  const lg = size === "lg";
  return (
    <span
      aria-label={`Beneficio: ${benefit.label}`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        minWidth: lg ? 96 : 64,
        height: lg ? 48 : 36,
        padding: lg ? "0 var(--s3)" : "0 var(--s2)",
        borderRadius: "var(--r-sm)",
        background: s.bg,
        color: s.color,
        fontFamily: "var(--font-display)",
        fontWeight: 800,
        fontSize: lg ? 22 : benefit.label.length > 4 ? 13 : 17,
        letterSpacing: benefit.label.length > 4 ? ".02em" : 0,
        whiteSpace: "nowrap",
        flexShrink: 0,
      }}
    >
      {benefit.label}
    </span>
  );
}
