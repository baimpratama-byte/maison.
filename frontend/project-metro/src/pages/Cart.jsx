import { Link } from "react-router-dom";
import useFetch from "../hooks/useFetch.js";
import StatusView from "../components/StatusView.jsx";
import ProductImage from "../components/ProductImage.jsx";
import { useShop } from "../context/ShopContext.jsx";
import { rupiah, whatsappLink } from "../utils/format.js";
import { sizePrice } from "../data/products.js";

export default function Cart() {
  const { cart, status: shopStatus, reload, updateQty, removeItem } = useShop();
  const catalog = useFetch("/products");

  let status = catalog.status, error = catalog.error, retry = catalog.retry;
  if (shopStatus === "loading") status = "loading";
  else if (shopStatus === "error") { status = "error"; error = "Gagal memuat keranjangmu."; retry = reload; }
  else if (status === "success" && cart.length === 0) status = "empty";

  const byId = Object.fromEntries((catalog.data?.data || []).map((p) => [p.id, p]));
  const lines = cart.map((i) => ({ ...i, product: byId[i.productId] })).filter((l) => l.product);
  const itemCount = lines.reduce((s, l) => s + l.qty, 0);
  const total = lines.reduce((s, l) => s + sizePrice(l.product, l.size) * l.qty, 0);
  const wa = whatsappLink(
    "Halo maison., saya ingin memesan:\n" +
      lines.map((l) => `- ${l.product.name} (${l.size}) x${l.qty}`).join("\n") +
      `\nEstimasi total: ${rupiah(total)}`
  );

  return (
    <div className="wrap">
      <header className="pagehead">
        <p className="eyebrow">Tinggal selangkah lagi</p>
        <h1>Keranjang manismu.</h1>
        <p className="muted">Periksa pilihanmu, lalu lanjutkan pesanan melalui WhatsApp.</p>
      </header>

      <StatusView status={status} error={error} onRetry={retry}
        empty={{ title: "Keranjangmu masih kosong", text: "Yuk, pilih menu favoritmu dulu.", to: "/katalog", action: "Lihat menu" }}>
        <div className="cart">
          <div className="cart__list">
            {lines.map((l) => (
              <article key={l.id} className="card cartitem">
                <ProductImage src={l.product.image} alt={l.product.name} category={l.product.category} />
                <div className="cartitem__info">
                  <h3>{l.product.name}</h3>
                  <p className="small muted">Ukuran: {l.size}</p>
                  <p className="price">{rupiah(sizePrice(l.product, l.size))}</p>
                  <div className="stepper">
                    <button onClick={() => updateQty(l.id, l.qty - 1)} disabled={l.qty <= 1} aria-label="Kurangi">−</button>
                    <span>{l.qty}</span>
                    <button onClick={() => updateQty(l.id, l.qty + 1)} aria-label="Tambah">+</button>
                  </div>
                </div>
                <button className="btn btn--outline btn--sm" onClick={() => removeItem(l.id)}>Hapus</button>
              </article>
            ))}
            <Link className="btn btn--outline btn--sm" to="/katalog">Lanjut pilih menu</Link>
          </div>

          <aside className="summary">
            <h3>Ringkasan pesanan</h3>
            <div className="summary__row"><span>Subtotal ({itemCount} item)</span><span>{rupiah(total)}</span></div>
            <div className="summary__row"><strong>Estimasi total</strong><strong>{rupiah(total)}</strong></div>
            <p className="small muted">Harga akhir dan ketersediaan dikonfirmasi oleh tim kami melalui WhatsApp.</p>
            {wa
              ? <a className="btn btn--block" href={wa} target="_blank" rel="noreferrer">Pesan via WhatsApp</a>
              : <><button className="btn btn--block" disabled>Pesan via WhatsApp</button><p className="small muted center">Nomor WhatsApp toko belum diatur.</p></>}
          </aside>
        </div>
      </StatusView>
    </div>
  );
}
