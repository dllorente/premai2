import { test } from "node:test";
import assert from "node:assert/strict";
import { getBenefit, getExpiry, endsSoon, brandColor, matchesQuery } from "../src/lib/promoDisplay.ts";

const p = (promo_type, prize_description, title = "Promo") => ({ promo_type, prize_description, title });

test("beneficio: sorteo y gratis por tipo", () => {
  assert.deepEqual(getBenefit(p("social", "Gana 50€ en Zalando")), { label: "SORTEO", variant: "raffle" });
  assert.deepEqual(getBenefit(p("free", null)), { label: "GRATIS", variant: "free" });
});

test("beneficio: euros, porcentaje y texto gratis", () => {
  assert.deepEqual(getBenefit(p("purchase", "Te reembolsamos 2€")), { label: "2 €", variant: "money" });
  assert.deepEqual(getBenefit(p("purchase", "Reembolso de 3,50 euros")), { label: "3,50 €", variant: "money" });
  assert.deepEqual(getBenefit(p("purchase", "Ahorra 50% en la 2ª unidad")), { label: "50%", variant: "money" });
  assert.deepEqual(getBenefit(p("purchase", "Prueba gratis")), { label: "GRATIS", variant: "free" });
  assert.deepEqual(getBenefit(p("purchase", null, "Cashback Danone")), { label: "AHORRA", variant: "money" });
  assert.deepEqual(getBenefit(p(null, null, "Hasta 7€ de descuento")), { label: "7 €", variant: "money" });
});

test("caducidad: niveles de urgencia", () => {
  const now = new Date(2026, 11, 21, 15, 0);
  assert.equal(getExpiry(null, now), null);
  assert.deepEqual(getExpiry("2026-12-21T23:00:00", now), { label: "Termina hoy", level: "urgent", daysLeft: 0 });
  assert.equal(getExpiry("2026-12-22T10:00:00", now).label, "Termina mañana");
  assert.deepEqual(getExpiry("2026-12-26T00:00:00", now), { label: "Quedan 5 días", level: "warn", daysLeft: 5 });
  assert.deepEqual(getExpiry("2027-01-31T00:00:00", now), { label: "Hasta 31/01", level: "neutral", daysLeft: 41 });
  assert.equal(getExpiry("2026-12-20T00:00:00", now).level, "expired");
  assert.equal(endsSoon("2026-12-25T00:00:00", now), true);
  assert.equal(endsSoon("2027-01-31T00:00:00", now), false);
  assert.equal(endsSoon("2026-12-01T00:00:00", now), false);
});

test("color de marca estable", () => {
  assert.equal(brandColor("Ariel"), brandColor(" ariel "));
  assert.match(brandColor("Danone"), /^#[0-9A-F]{6}$/i);
});

test("búsqueda sin tildes ni mayúsculas", () => {
  const promo = { title: "Ariel PODS y Líquido", brand: "Ariel", prize_description: "Ahorra 2€" };
  assert.equal(matchesQuery(promo, "liquido"), true);
  assert.equal(matchesQuery(promo, "ARIEL"), true);
  assert.equal(matchesQuery(promo, "fairy"), false);
  assert.equal(matchesQuery(promo, "  "), true);
});

import { formatValidity, getSteps, relatedPromos } from "../src/lib/promoDisplay.ts";

test("validez en texto", () => {
  assert.equal(formatValidity("2026-10-01", "2027-01-31"), "Válida del 1 oct 2026 al 31 ene 2027");
  assert.equal(formatValidity(null, "2027-01-31"), "Válida hasta 31 ene 2027");
  assert.equal(formatValidity("2026-10-01", null), "Válida desde 1 oct 2026");
  assert.equal(formatValidity(null, null), null);
});

test("pasos según tipo", () => {
  assert.equal(getSteps({ promo_type: "purchase", requires_ticket: true, tickets_required: 1 })[1].startsWith("Sube la foto del ticket"), true);
  assert.match(getSteps({ promo_type: "purchase", requires_ticket: true, tickets_required: 3 })[0], /3 tickets/);
  assert.match(getSteps({ promo_type: "social", requires_ticket: false, tickets_required: null })[0], /web oficial/);
  assert.equal(getSteps({ promo_type: "free", requires_ticket: true, tickets_required: null }).length, 3);
});

test("relacionadas: misma marca primero, luego mismo tipo, sin la actual", () => {
  const a = { id: 1, brand: "Ariel", promo_type: "purchase" };
  const all = [
    a,
    { id: 2, brand: "Fairy", promo_type: "purchase" },
    { id: 3, brand: "ariel", promo_type: "social" },
    { id: 4, brand: "Danone", promo_type: "free" },
  ];
  assert.deepEqual(relatedPromos(a, all).map((p) => p.id), [3, 2]);
  assert.deepEqual(relatedPromos(a, all, 1).map((p) => p.id), [3]);
});
