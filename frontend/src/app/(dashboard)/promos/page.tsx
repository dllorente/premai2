"use client";

import { useEffect, useMemo, useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { fetchPromos, submitPromoUrl, type PromoType } from "@/lib/promos";
import { endsSoon, matchesQuery } from "@/lib/promoDisplay";
import PromoCard from "@/components/PromoCard";
import Chip from "@/components/ui/Chip";

type FilterValue = PromoType | "ending";

const FILTERS: { label: string; value: FilterValue | undefined }[] = [
  { label: "Todas", value: undefined },
  { label: "Terminan pronto", value: "ending" },
  { label: "Descuento", value: "purchase" },
  { label: "Gratis", value: "free" },
  { label: "Sorteos", value: "social" },
];

export default function PromosPage() {
  const [activeFilter, setActiveFilter] = useState<FilterValue | undefined>(undefined);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [url, setUrl] = useState("");
  const [brand, setBrand] = useState("");
  const [result, setResult] = useState<{ ok: boolean; msg: string } | null>(null);

  // Se piden todas las activas una vez; tipo, urgencia y búsqueda se filtran en cliente
  // (así los contadores de cada chip son correctos y no hay recarga al cambiar de chip).
  const { data: allPromos, isLoading } = useQuery({
    queryKey: ["promos"],
    queryFn: () => fetchPromos(),
  });

  // La fecha actual se lee tras montar (Next no permite new Date() en el prerender)
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);
  const searched = useMemo(
    () => (allPromos ?? []).filter((p) => matchesQuery(p, query)),
    [allPromos, query],
  );
  const matchesFilter = (p: (typeof searched)[number], f: FilterValue | undefined) =>
    f === undefined ? true : f === "ending" ? now !== null && endsSoon(p.end_date, now) : p.promo_type === f;
  const promos = useMemo(() => {
    const list = searched.filter((p) => matchesFilter(p, activeFilter));
    // Primero las que caducan antes; sin fecha, al final
    return [...list].sort((a, b) => {
      const ta = a.end_date ? new Date(a.end_date).getTime() : Infinity;
      const tb = b.end_date ? new Date(b.end_date).getTime() : Infinity;
      return ta - tb;
    });
  }, [searched, activeFilter, now]);

  const mutation = useMutation({
    mutationFn: () => submitPromoUrl(url.trim(), brand.trim() || undefined),
    onSuccess: (data) => {
      setResult({
        ok: true,
        msg: data.already_existed
          ? "Esta URL ya estaba en nuestro sistema."
          : "URL enviada. La estamos analizando en segundo plano.",
      });
      setUrl("");
      setBrand("");
    },
    onError: () => {
      setResult({ ok: false, msg: "URL no válida o error al enviar. Revisa el formato." });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    setResult(null);
    mutation.mutate();
  };

  const closeModal = () => {
    setModalOpen(false);
    setResult(null);
    setUrl("");
    setBrand("");
  };

  return (
    <div className="promos-page">
      {/* Cabecera compacta y fija (benchmark D3) */}
      <div className="promos-sticky">
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 8, marginBottom: "var(--s3)" }}>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 20, color: "var(--text-1)", margin: 0, whiteSpace: "nowrap" }}>
            Promos activas
            {allPromos && (
              <span style={{ fontFamily: "inherit", fontSize: 15, color: "var(--text-3)", marginLeft: 8 }}>{allPromos.length}</span>
            )}
          </h1>
          <button
            onClick={() => setModalOpen(true)}
            style={{ background: "var(--primary-soft)", color: "var(--primary)", border: "none", borderRadius: "var(--r-pill)", height: 36, padding: "0 var(--s4)", fontWeight: 700, fontSize: 13, cursor: "pointer", flexShrink: 0 }}
          >
            + Sugerir
          </button>
        </div>

        <label style={{ position: "relative", display: "block", marginBottom: "var(--s3)" }}>
          <span aria-hidden style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", fontSize: 15, color: "var(--text-3)" }}>🔍</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar marca, producto o premio"
            aria-label="Buscar promos"
            style={{ width: "100%", height: 44, padding: "0 var(--s4) 0 40px", borderRadius: "var(--r-md)", border: "1px solid var(--border)", background: "var(--bg-card)", color: "var(--text-1)", fontSize: 15, boxSizing: "border-box" }}
          />
        </label>

        <div className="chips-row">
          {FILTERS.map((f) => (
            <Chip
              key={f.label}
              label={f.label}
              active={activeFilter === f.value}
              count={allPromos ? searched.filter((p) => matchesFilter(p, f.value)).length : undefined}
              onClick={() => setActiveFilter(f.value)}
            />
          ))}
        </div>
      </div>

      {/* Listado */}
      {isLoading || now === null ? (
        <div className="promos-grid" aria-busy="true" aria-label="Cargando promos">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="promo-skeleton" />
          ))}
        </div>
      ) : promos.length > 0 ? (
        <div className="promos-grid">
          {promos.map((p) => (
            <PromoCard key={p.id} promo={p} now={now ?? undefined} />
          ))}
        </div>
      ) : allPromos && allPromos.length > 0 ? (
        <div style={{ textAlign: "center", padding: "40px 16px", color: "var(--text-2)", fontSize: 14 }}>
          <p style={{ fontSize: 32, margin: "0 0 8px" }}>🔎</p>
          No hay promos que coincidan.{" "}
          <button
            onClick={() => { setQuery(""); setActiveFilter(undefined); }}
            style={{ background: "none", border: "none", color: "var(--primary)", fontWeight: 700, fontSize: 14, cursor: "pointer", padding: 0 }}
          >
            Ver todas
          </button>
        </div>
      ) : (
        <div style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          borderRadius: "var(--r-lg)",
          padding: "32px 24px",
          textAlign: "center",
        }}>
          <p style={{ fontSize: 36, marginBottom: 10 }}>🤖</p>
          <p style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, color: "var(--text-1)", margin: "0 0 6px" }}>
            Buscando promos nuevas…
          </p>
          <p style={{ color: "var(--text-3)", fontSize: 13, lineHeight: 1.5 }}>
            El agente escanea la web continuamente. Las promos aparecerán aquí en cuanto las detectemos.
          </p>
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div
          onClick={closeModal}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", zIndex: 50, display: "flex", alignItems: "flex-end", justifyContent: "center" }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ background: "var(--bg-card)", borderRadius: "20px 20px 0 0", padding: "24px 20px 40px", width: "100%", maxWidth: 480 }}
          >
            <div style={{ width: 40, height: 4, background: "var(--border)", borderRadius: 2, margin: "0 auto 20px" }} />

            <p style={{ fontFamily: "var(--font-syne), sans-serif", fontWeight: 800, fontSize: 18, color: "var(--text-1)", margin: "0 0 4px" }}>
              Sugerir una promo
            </p>
            <p style={{ color: "var(--text-3)", fontSize: 13, margin: "0 0 20px" }}>
              Pega la URL de la web de la promoción y la analizamos automáticamente.
            </p>

            {result?.ok ? (
              <div style={{ textAlign: "center", padding: "12px 0 8px" }}>
                <p style={{ fontSize: 40, marginBottom: 12 }}>🔍</p>
                <p style={{ fontFamily: "var(--font-syne), sans-serif", fontWeight: 700, fontSize: 16, color: "var(--text-1)", margin: "0 0 8px" }}>
                  Estamos analizando tu promo
                </p>
                <p style={{ fontSize: 13, color: "var(--text-3)", margin: "0 0 24px", lineHeight: 1.5 }}>
                  La IA está leyendo la página y las bases legales. Te avisaremos cuando esté lista.
                </p>
                <button onClick={closeModal} style={{ width: "100%", background: "var(--bg)", color: "var(--text-1)", border: "1px solid var(--border)", borderRadius: 12, padding: "13px", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>
                  Cerrar
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-2)", marginBottom: 4 }}>URL de la promo *</label>
                <input type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://www.marca.es/promocion-verano" required
                  style={{ width: "100%", padding: "10px 12px", borderRadius: 10, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 14, marginBottom: 12, boxSizing: "border-box" }} />

                <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-2)", marginBottom: 4 }}>Marca (opcional)</label>
                <input type="text" value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="Ej: Danone, Nestlé, Coca-Cola…"
                  style={{ width: "100%", padding: "10px 12px", borderRadius: 10, border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-1)", fontSize: 14, marginBottom: 16, boxSizing: "border-box" }} />

                {result && (
                  <div style={{ padding: "10px 14px", borderRadius: 8, background: "rgba(244,63,94,0.1)", color: "#F43F5E", fontSize: 13, marginBottom: 12, fontWeight: 500 }}>
                    {result.msg}
                  </div>
                )}

                <button type="submit" disabled={mutation.isPending || !url.trim()}
                  style={{ width: "100%", background: "#4F46E5", color: "white", border: "none", borderRadius: 12, padding: "13px", fontWeight: 700, fontSize: 15, cursor: mutation.isPending ? "not-allowed" : "pointer", opacity: mutation.isPending ? 0.7 : 1 }}>
                  {mutation.isPending ? "Enviando…" : "Enviar URL"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
