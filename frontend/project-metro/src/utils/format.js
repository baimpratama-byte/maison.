export const rupiah = (n) => "Rp " + Number(n).toLocaleString("id-ID");

// Link WhatsApp; null kalau nomor toko belum diatur (.env VITE_WA_NUMBER)
export function whatsappLink(text) {
  const number = import.meta.env.VITE_WA_NUMBER;
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
