import type { Promo } from "@/lib/promos";
import { brandColor, getBenefit, getExpiry } from "@/lib/promoDisplay";
import BenefitPill from "./ui/BenefitPill";
import ExpiryChip from "./ui/ExpiryChip";

/**
 * Tarjeta de promo (benchmark D2): avatar de marca, marca + título y condición
 * arriba; chip de caducidad y beneficio protagonista abajo. Toda la tarjeta
 * abre la web de la promo (cuando exista la ficha /promos/[id] irá allí).
 */
export default function PromoCard({ promo, now }: { promo: Promo; now?: Date }) {
  const benefit = getBenefit(promo);
  const expiry = getExpiry(promo.end_date, now);
  const color = brandColor(promo.brand);
  const initial = (promo.brand ?? promo.title).trim().charAt(0).toUpperCase();
  const condition =
    promo.prize_description ??
    (promo.requires_ticket ? "Sube el ticket de compra para participar" : null);
  const tickets = promo.tickets_required && promo.tickets_required > 1 ? promo.tickets_required : null;

  return (
    <a
      href={promo.participation_url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${promo.brand ? promo.brand + ": " : ""}${promo.title} — ${benefit.label}. Abrir web de la promo`}
      className="promo-card"
      style={{
        textDecoration: "none",
        color: "inherit",
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "var(--r-md)",
        padding: "var(--s4)",
        display: "flex",
        flexDirection: "column",
        gap: "var(--s3)",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      <div style={{ display: "flex", gap: "var(--s3)", alignItems: "flex-start" }}>
      {/* Avatar de marca (hasta que el backend guarde logo/imagen) */}
      <div
        aria-hidden
        style={{
          width: 44,
          height: 44,
          borderRadius: "var(--r-md)",
          background: color,
          color: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "var(--font-display)",
          fontWeight: 800,
          fontSize: 20,
          flexShrink: 0,
        }}
      >
        {initial}
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        {promo.brand && (
          <p
            style={{
              fontSize: 12,
              fontWeight: 700,
              color,
              margin: "0 0 2px",
              letterSpacing: ".04em",
              textTransform: "uppercase",
            }}
          >
            {promo.brand}
          </p>
        )}
        <h3
          style={{
            fontSize: 15,
            fontWeight: 700,
            color: "var(--text-1)",
            margin: 0,
            lineHeight: 1.3,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {promo.title}
        </h3>
        {condition && (
          <p
            style={{
              fontSize: 13,
              color: "var(--text-2)",
              margin: "4px 0 0",
              lineHeight: 1.4,
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {condition}
          </p>
        )}
        </div>
        <span aria-hidden style={{ color: "var(--text-3)", fontSize: 16, lineHeight: 1 }}>↗</span>
      </div>

      {/* Fila inferior: urgencia a la izquierda, beneficio protagonista a la derecha */}
      <div style={{ display: "flex", alignItems: "center", gap: "var(--s2)" }}>
        {expiry && <ExpiryChip expiry={expiry} />}
        {tickets && (
          <span style={{ fontSize: 12, color: "var(--text-2)", fontWeight: 600, whiteSpace: "nowrap" }}>🧾 {tickets} tickets</span>
        )}
        <span style={{ flex: 1 }} />
        <BenefitPill benefit={benefit} />
      </div>
    </a>
  );
}
