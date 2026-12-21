/**
 * Lógica de presentación de promos (sin React): qué beneficio mostrar en la
 * pastilla, cómo de urgente es la caducidad y el color de la marca.
 * Sin imports para poder testearla con `node --test`.
 */

export type BenefitVariant = "money" | "free" | "raffle";

export interface Benefit {
  /** Texto corto de la pastilla (máx. ~8 caracteres): "2 €", "50%", "GRATIS", "SORTEO" */
  label: string;
  variant: BenefitVariant;
}

interface BenefitInput {
  promo_type: "social" | "free" | "purchase" | null;
  prize_description: string | null;
  title: string;
}

const EURO_RE = /(\d+(?:[.,]\d{1,2})?)\s*(?:€|eur(?:os?)?\b)/i;
const PERCENT_RE = /(\d{1,3})\s*%/;
const FREE_RE = /\b(gratis|gratuit[oa]s?|reembolso total|100\s*%)/i;

export function getBenefit(promo: BenefitInput): Benefit {
  if (promo.promo_type === "social") return { label: "SORTEO", variant: "raffle" };

  const text = `${promo.prize_description ?? ""} ${promo.title}`;
  if (promo.promo_type === "free" || FREE_RE.test(text)) {
    return { label: "GRATIS", variant: "free" };
  }

  const euro = text.match(EURO_RE);
  if (euro) {
    const n = euro[1].replace(".", ",");
    return { label: `${n} €`, variant: "money" };
  }
  const pct = text.match(PERCENT_RE);
  if (pct) return { label: `${pct[1]}%`, variant: "money" };

  return { label: "AHORRA", variant: "money" };
}

export type ExpiryLevel = "neutral" | "warn" | "urgent" | "expired";

export interface Expiry {
  label: string;
  level: ExpiryLevel;
  daysLeft: number;
}

const DAY_MS = 86_400_000;

function startOfDay(d: Date): number {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

/** Urgencia de la caducidad: rojo < 2 días, ámbar ≤ 7 días, gris el resto. */
export function getExpiry(endDate: string | null, now: Date = new Date()): Expiry | null {
  if (!endDate) return null;
  const end = new Date(endDate);
  if (Number.isNaN(end.getTime())) return null;
  const daysLeft = Math.round((startOfDay(end) - startOfDay(now)) / DAY_MS);

  if (daysLeft < 0) return { label: "Caducada", level: "expired", daysLeft };
  if (daysLeft === 0) return { label: "Termina hoy", level: "urgent", daysLeft };
  if (daysLeft === 1) return { label: "Termina mañana", level: "urgent", daysLeft };
  if (daysLeft <= 7) return { label: `Quedan ${daysLeft} días`, level: "warn", daysLeft };
  const dd = String(end.getDate()).padStart(2, "0");
  const mm = String(end.getMonth() + 1).padStart(2, "0");
  return { label: `Hasta ${dd}/${mm}`, level: "neutral", daysLeft };
}

/** Promos que terminan en 7 días o menos (y no han caducado). */
export function endsSoon(endDate: string | null, now: Date = new Date()): boolean {
  const e = getExpiry(endDate, now);
  return !!e && (e.level === "urgent" || e.level === "warn");
}

const BRAND_PALETTE = ["#4F46E5", "#0EA5E9", "#059669", "#D97706", "#DB2777", "#7C3AED", "#DC2626", "#0D9488"];

/** Color estable por marca para el avatar (mismo nombre → mismo color). */
export function brandColor(brand: string | null): string {
  if (!brand) return "#687089";
  let h = 0;
  for (const ch of brand.trim().toLowerCase()) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return BRAND_PALETTE[h % BRAND_PALETTE.length];
}

/** Búsqueda sin tildes ni mayúsculas sobre título, marca y premio. */
export function matchesQuery(
  promo: { title: string; brand: string | null; prize_description: string | null },
  query: string,
): boolean {
  const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const q = norm(query.trim());
  if (!q) return true;
  return norm(`${promo.title} ${promo.brand ?? ""} ${promo.prize_description ?? ""}`).includes(q);
}

const MONTHS = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

function shortDate(iso: string): string {
  // Fechas "YYYY-MM-DD" del backend: se leen como fecha local, sin desfase horario
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

/** "Válida del 1 oct 2026 al 31 ene 2027", "Válida hasta 31 ene 2027" o null. */
export function formatValidity(start: string | null, end: string | null): string | null {
  if (start && end) return `Válida del ${shortDate(start)} al ${shortDate(end)}`;
  if (end) return `Válida hasta ${shortDate(end)}`;
  if (start) return `Válida desde ${shortDate(start)}`;
  return null;
}

interface StepsInput {
  promo_type: "social" | "free" | "purchase" | null;
  requires_ticket: boolean;
  tickets_required: number | null;
}

/** Pasos numerados en lenguaje llano para la ficha (participación asistida, ADR-P01). */
export function getSteps(promo: StepsInput): string[] {
  if (promo.promo_type === "social" || !promo.requires_ticket) {
    return [
      "Abre la web oficial de la promo",
      "Completa el formulario o la acción que piden (los datos los tienes en tu perfil)",
      "Vuelve y márcala como enviada para que te avisemos del resultado",
    ];
  }
  const n = promo.tickets_required && promo.tickets_required > 1 ? promo.tickets_required : 1;
  return [
    n > 1 ? `Compra los productos que entran (${n} tickets)` : "Compra el producto que entra en la promo",
    "Sube la foto del ticket a PremAI2: lo leemos y comprobamos que vale",
    "Te preparamos los datos y participas en la web oficial en un minuto",
  ];
}

/** Promos relacionadas: misma marca primero, luego mismo tipo; sin la actual. */
export function relatedPromos<T extends { id: number; brand: string | null; promo_type: string | null }>(
  current: T,
  all: T[],
  max = 4,
): T[] {
  const others = all.filter((p) => p.id !== current.id);
  const sameBrand = current.brand
    ? others.filter((p) => p.brand?.toLowerCase() === current.brand!.toLowerCase())
    : [];
  const sameType = others.filter((p) => !sameBrand.includes(p) && p.promo_type === current.promo_type);
  return [...sameBrand, ...sameType].slice(0, max);
}
