const BASE_URL = import.meta.env.VITE_API_URL;
export const isMock = false; 

// Semua request ke Back-End disini letaknya
export async function request(path, { method = "GET", body, token } = {}) {
  let res;
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      method,
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("Tidak dapat terhubung ke server. Periksa koneksi internetmu.");
  }
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.message || `Permintaan gagal (${res.status})`);
  return data;
}