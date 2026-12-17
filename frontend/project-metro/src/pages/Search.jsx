import { Link, useSearchParams } from "react-router-dom";
import useFetch from "../hooks/useFetch.js";
import StatusView from "../components/StatusView.jsx";
import ProductCard from "../components/ProductCard.jsx";
import CtaBand from "../components/CtaBand.jsx";
import { CATEGORIES } from "../data/products.js";

export default function Search() {
  const q = (useSearchParams()[0].get("q") || "").trim();
  const { status, data, error, retry } = useFetch(`/products?q=${encodeURIComponent(q)}`, { isEmpty: (d) => !d?.data?.length });

  return (
    <div className="wrap">
      <header className="pagehead">
        <p className="eyebrow">Hasil pencarian</p>
        <h1>Hasil untuk '{q}'</h1>
        <p className="muted">{data ? (data.total ? `${data.total} menu ditemukan` : "0 menu ditemukan") : "Mencari…"}</p>
      </header>

      <StatusView status={status} error={error} onRetry={retry}
        empty={{ title: "Menu tidak ditemukan", text: "Coba kata kunci lain, atau lihat semua menu kami.", to: "/katalog", action: "Lihat semua menu" }}>
        <div className="grid grid--3">{data?.data.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </StatusView>

      <CtaBand title="Ingin rasa yang lain?">
        <div className="chips">
          {CATEGORIES.map((c) => <Link key={c} className="chip" to={`/katalog?kategori=${c}`}>{c}</Link>)}
          <Link className="btn btn--sm" to="/katalog">Lihat katalog lengkap</Link>
        </div>
      </CtaBand>
    </div>
  );
}
