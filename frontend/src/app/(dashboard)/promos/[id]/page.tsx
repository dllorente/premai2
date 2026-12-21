import { Suspense } from "react";
import PromoDetail from "./PromoDetail";

// La ficha lee el id con useParams(): con Cache Components tiene que ir dentro de <Suspense>
export default function PromoDetailPage() {
  return (
    <Suspense fallback={<div className="promo-hero promo-skeleton" style={{ borderRadius: 0 }} />}>
      <PromoDetail />
    </Suspense>
  );
}
