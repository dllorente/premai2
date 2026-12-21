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
