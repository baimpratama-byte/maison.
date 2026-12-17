import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import useFetch from "../hooks/useFetch.js";
import StatusView from "../components/StatusView.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { CATEGORIES } from "../data/products.js";

const SORTS = [["terlaris", "Terlaris"], ["termurah", "Harga terendah"], ["termahal", "Harga tertinggi"], ["terbaru", "Terbaru"]];

export default function Catalog() {
  const [params, setParams] = useSearchParams();
  const kategori = params.get("kategori") || "Semua";
  const urut = params.get("urut") || "terlaris";
  const best = params.get("best") === "1";
  const kacang = params.get("kacang") === "1";
  const gula = params.get("gula") === "1";
  const [min, setMin] = useState(params.get("min") || "");
  const [max, setMax] = useState(params.get("max") || "");

  useEffect(() => { setMin(params.get("min") || ""); setMax(params.get("max") || ""); }, [params]);

  function setParam(updates) {
    const next = new URLSearchParams(params);
    Object.entries(updates).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    setParams(next);
  }

  const q = new URLSearchParams({ category: kategori, sort: urut });
  if (best) q.set("bestSeller", "1");
  if (kacang) q.set("nutFree", "1");
  if (gula) q.set("sugarFree", "1");
  if (params.get("min")) q.set("min", params.get("min"));
  if (params.get("max")) q.set("max", params.get("max"));

  const { status, data, error, retry } = useFetch(`/products?${q}`, { isEmpty: (d) => !d?.data?.length });

  return (
    <div className="wrap">
      <header className="pagehead">
        <p className="eyebrow">Katalog menu</p>
        <h1>Temukan rasa favoritmu.</h1>
        <p className="muted">{data ? `${data.total} menu · ${kategori === "Semua" ? "Semua menu" : kategori}` : "Memuat menu…"}</p>
      </header>

      <div className="catalog">
        <aside className="filter card">
          <h3>Filter menu</h3>
          <fieldset>
            <legend>Kategori</legend>
            {["Semua", ...CATEGORIES].map((c) => (
              <label key={c} className="check"><input type="radio" name="kategori" checked={kategori === c} onChange={() => setParam({ kategori: c === "Semua" ? "" : c })} /> {c}</label>
            ))}
          </fieldset>
          <fieldset>
            <legend>Preferensi</legend>
            <label className="check"><input type="checkbox" checked={best} onChange={(e) => setParam({ best: e.target.checked ? "1" : "" })} /> Best Seller</label>
            <label className="check"><input type="checkbox" checked={kacang} onChange={(e) => setParam({ kacang: e.target.checked ? "1" : "" })} /> Bebas kacang</label>
            <label className="check"><input type="checkbox" checked={gula} onChange={(e) => setParam({ gula: e.target.checked ? "1" : "" })} /> Tanpa gula</label>
          </fieldset>
          <fieldset>
            <legend>Rentang harga</legend>
            <label>Minimum<input inputMode="numeric" value={min} onChange={(e) => setMin(e.target.value.replace(/\D/g, ""))} placeholder="Rp 0" /></label>
            <label>Maksimum<input inputMode="numeric" value={max} onChange={(e) => setMax(e.target.value.replace(/\D/g, ""))} placeholder="Rp 50.000" /></label>
          </fieldset>
          <button className="btn btn--block btn--sm" onClick={() => setParam({ min, max })}>Terapkan Filter</button>
          <button className="link small" onClick={() => setParams({})}>Reset filter</button>
        </aside>

        <section>
          <div className="sortbar">
            <label className="small muted">Urutkan:&nbsp;
              <select value={urut} onChange={(e) => setParam({ urut: e.target.value === "terlaris" ? "" : e.target.value })}>
                {SORTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </label>
          </div>
          <StatusView status={status} error={error} onRetry={retry}
            empty={{ title: "Menu tidak ditemukan", text: "Coba ubah atau reset filter-mu.", to: "/katalog", action: "Lihat semua menu" }}>
            <div className="grid grid--3">{data?.data.map((p) => <ProductCard key={p.id} product={p} />)}</div>
          </StatusView>
        </section>
      </div>
    </div>
  );
}
