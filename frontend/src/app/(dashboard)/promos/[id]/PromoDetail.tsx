"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { fetchPromo, fetchPromos } from "@/lib/promos";
import {
  brandColor,
  formatValidity,
  getBenefit,
  getExpiry,
  getSteps,
  relatedPromos,
} from "@/lib/promoDisplay";
import BenefitPill from "@/components/ui/BenefitPill";
import ExpiryChip from "@/components/ui/ExpiryChip";
import PromoCard from "@/components/PromoCard";

/** Ficha de una promo (benchmark D4): hero, resumen, pasos y botón fijo «Subir ticket». */
export default function PromoDetail() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [now, setNow] = useState<Date | null>(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => setNow(new Date()), []);

  const { data: promo, isLoading, isError } = useQuery({
    queryKey: ["promo", id],
    queryFn: () => fetchPromo(id),
    retry: false,
  });
  // Reutiliza la caché del listado para «Promos relacionadas»
  const { data: all } = useQuery({ queryKey: ["promos"], queryFn: () => fetchPromos() });

  if (isLoading || now === null) {
    return (
      <div className="promo-detail" aria-busy="true">
        <div className="promo-hero promo-skeleton" style={{ borderRadius: 0 }} />
        <div className="promo-detail-body">
          <div className="promo-skeleton" style={{ height: 160, marginTop: -48 }} />
        </div>
      </div>
    );
  }

  if (isError || !promo) {
    return (
      <div style={{ padding: "64px 24px", textAlign: "center" }}>
        <p style={{ fontSize: 36, margin: "0 0 8px" }}>🤷</p>
        <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, margin: "0 0 8px" }}>
          No encontramos esta promo
        </p>
        <p style={{ color: "var(--text-2)", fontSize: 14, margin: "0 0 20px" }}>Puede que haya caducado o que el enlace no sea correcto.</p>
        <Link href="/promos" style={{ color: "var(--primary)", fontWeight: 700 }}>Ver promos activas</Link>
      </div>
    );
  }

  const benefit = getBenefit(promo);
  const expiry = getExpiry(promo.end_date, now);
  const validity = formatValidity(promo.start_date, promo.end_date);
  const color = brandColor(promo.brand);
  const steps = getSteps(promo);
  const related = all ? relatedPromos(promo, all) : [];
  const needsTicket = promo.requires_ticket && promo.promo_type !== "social";

  const summary: { icon: string; label: string; value: string }[] = [
    {
      icon: needsTicket ? "🛒" : "📝",
      label: needsTicket ? "Qué comprar" : "Qué hacer",
      value: promo.requirements ?? (needsTicket ? "Productos de la marca en la promo" : "Participar en la web oficial"),
    },
    { icon: "💶", label: "Qué consigues", value: promo.prize_description ?? benefit.label },
    { icon: "📅", label: "Plazo", value: expiry ? expiry.label : "Sin fecha de fin" },
  ];

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: promo.title, url });
      } catch {
        /* el usuario cerró el diálogo */
      }
    } else {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="promo-detail">
      {/* 1. Hero con el color de la marca */}
      <div className="promo-hero" style={{ background: `linear-gradient(135deg, ${color}, ${color}CC)` }}>
        <button onClick={() => (window.history.length > 1 ? router.back() : router.push("/promos"))} aria-label="Volver" className="hero-btn" style={{ left: 16 }}>
          ←
        </button>
        <button onClick={share} aria-label="Compartir" className="hero-btn" style={{ right: 16 }}>
          {copied ? "✓" : "⤴"}
        </button>
        <span aria-hidden style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 64, color: "rgba(255,255,255,.9)" }}>
          {(promo.brand ?? promo.title).trim().charAt(0).toUpperCase()}
        </span>
      </div>

      <div className="promo-detail-body">
        {/* 2. Tarjeta resumen solapada sobre el hero */}
        <section className="detail-card" style={{ marginTop: -48, position: "relative" }}>
          {promo.brand && (
            <p style={{ fontSize: 12, fontWeight: 700, color, margin: "0 0 4px", letterSpacing: ".04em", textTransform: "uppercase" }}>
              {promo.brand}
            </p>
          )}
          <div style={{ display: "flex", gap: "var(--s3)", alignItems: "flex-start", justifyContent: "space-between" }}>
            <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 20, lineHeight: 1.25, margin: 0, color: "var(--text-1)" }}>
              {promo.title}
            </h1>
            <BenefitPill benefit={benefit} size="lg" />
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--s2)", alignItems: "center", marginTop: "var(--s3)" }}>
            {expiry && <ExpiryChip expiry={expiry} />}
            {validity && <span style={{ fontSize: 12, color: "var(--text-2)" }}>{validity}</span>}
          </div>
        </section>

        {/* 3. Resumen en 3 iconos */}
        <section className="summary-grid" aria-label="Resumen">
          {summary.map((s) => (
            <div key={s.label} className="summary-item">
              <span aria-hidden style={{ fontSize: 22 }}>{s.icon}</span>
              <p style={{ fontSize: 11, fontWeight: 700, color: "var(--text-3)", textTransform: "uppercase", letterSpacing: ".04em", margin: 0 }}>{s.label}</p>
              <p className="summary-value" title={s.value} style={{ fontSize: 14, color: "var(--text-1)", margin: "2px 0 0", lineHeight: 1.4 }}>{s.value}</p>
            </div>
          ))}
        </section>

        {/* 4. Pasos numerados */}
        <section className="detail-card">
          <h2 className="detail-h2">Cómo conseguirlo</h2>
          <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: "var(--s3)" }}>
            {steps.map((step, i) => (
              <li key={i} style={{ display: "flex", gap: "var(--s3)", alignItems: "flex-start" }}>
                <span style={{ width: 28, height: 28, borderRadius: "var(--r-pill)", background: "var(--primary-soft)", color: "var(--primary)", fontWeight: 800, fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {i + 1}
                </span>
                <span style={{ fontSize: 14, color: "var(--text-1)", lineHeight: 1.5, paddingTop: 3 }}>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* 5. Detalle en acordeones */}
        {(promo.description || promo.requirements || promo.legal_summary) && (
          <section className="detail-card" style={{ padding: 0 }}>
            {promo.description && (
              <details className="detail-acc">
                <summary>Descripción</summary>
                <p>{promo.description}</p>
              </details>
            )}
            {promo.requirements && (
              <details className="detail-acc">
                <summary>Requisitos</summary>
                <p>{promo.requirements}</p>
              </details>
            )}
            {promo.legal_summary && (
              <details className="detail-acc">
                <summary>Bases legales resumidas</summary>
                <p>{promo.legal_summary}</p>
              </details>
            )}
          </section>
        )}

        {/* 6. Relacionadas */}
        {related.length > 0 && (
          <section style={{ marginTop: "var(--s5)" }}>
            <h2 className="detail-h2">Promos relacionadas</h2>
            <div className="related-row">
              {related.map((p) => (
                <div key={p.id} className="related-item">
                  <PromoCard promo={p} now={now} />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* 7. Botón fijo abajo (encima de la barra de navegación en móvil) */}
      <div className="detail-cta">
        {needsTicket ? (
          <>
            <Link href="/tickets" className="cta-primary">📷 Subir ticket</Link>
            <a href={promo.participation_url} target="_blank" rel="noopener noreferrer" className="cta-secondary">Web oficial ↗</a>
          </>
        ) : (
          <a href={promo.participation_url} target="_blank" rel="noopener noreferrer" className="cta-primary">Participar en la web ↗</a>
        )}
      </div>
    </div>
  );
}
