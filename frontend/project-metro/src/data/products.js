const IMG = (id) => `${import.meta.env.BASE_URL}images/${id}.jpg`;

const coffeeAllergen = "Mengandung susu. Dibuat di dapur yang juga mengolah kacang dan gluten.";
const base = (id, name, category, price, added, sales, desc, extra = {}) => ({
  id, name, category, price, added, sales, desc,
  image: IMG(id),
  gallery: [IMG(id), IMG(`${id}-2`), IMG(`${id}-3`)],
  sizes: category === "Dessert" ? [{ label: "Regular", extra: 0 }] : [{ label: "Regular", extra: 0 }, { label: "Large", extra: 4000 }],
  allergens: coffeeAllergen,
  bestSeller: false, nutFree: true, sugarFree: false, soldOut: false,
  ...extra,
});

export const PRODUCTS = [
  base("tiramisu-cup", "Tiramisu Cup", "Dessert", 35000, 12, 98, "Lapisan krim mascarpone lembut dengan kopi dan taburan kakao, disajikan dingin dalam cup.", { bestSeller: true, allergens: "Mengandung susu, telur, dan gluten." }),
  base("caffe-latte", "Caffe Latte", "Coffee", 28000, 5, 95, "Espresso dengan susu steamed yang lembut dan creamy. Pilihan klasik untuk memulai hari.", { bestSeller: true }),
  base("croissant-almond", "Croissant Almond", "Dessert", 30000, 6, 90, "Croissant berlapis renyah dengan isian krim almond dan taburan almond slice.", { bestSeller: true, nutFree: false, allergens: "Mengandung almond, susu, telur, dan gluten." }),
  base("caramel-macchiato", "Caramel Macchiato", "Coffee", 32000, 4, 85, "Susu vanila, espresso, dan saus karamel yang manis di atasnya."),
  base("cappuccino", "Cappuccino", "Coffee", 28000, 3, 80, "Espresso, susu, dan busa tebal yang seimbang. Hangat dan aromatik."),
  base("es-kopi-susu-gula-aren", "Es Kopi Susu Gula Aren", "Coffee", 25000, 2, 78, "Kopi susu dingin dengan gula aren asli. Manis legit, segar di siang hari."),
  base("americano", "Americano", "Coffee", 22000, 1, 60, "Espresso dengan air panas. Ringan, bersih, dan tanpa tambahan gula.", { sugarFree: true, allergens: "Tidak mengandung susu, kacang, maupun gluten." }),
  base("matcha-latte", "Matcha Latte", "Non-Coffee", 30000, 7, 70, "Matcha grade kafe dengan susu creamy. Earthy dan lembut."),
  base("choco-hazelnut", "Choco Hazelnut", "Non-Coffee", 30000, 8, 48, "Cokelat pekat dengan sirup hazelnut dan susu.", { nutFree: false, allergens: "Mengandung hazelnut dan susu." }),
  base("red-velvet-latte", "Red Velvet Latte", "Non-Coffee", 29000, 9, 65, "Minuman red velvet dengan susu dan cream cheese foam."),
  base("lychee-tea", "Lychee Tea", "Non-Coffee", 24000, 10, 40, "Teh segar dengan buah leci. Ringan dan wangi.", { allergens: "Tidak mengandung susu, kacang, maupun gluten.", sizes: [{ label: "Regular", extra: 0 }, { label: "Large", extra: 4000 }] }),
  base("taro-milk", "Taro Milk", "Non-Coffee", 28000, 11, 45, "Susu dengan talas ungu yang manis dan creamy."),
  base("pudding-karamel", "Pudding Karamel", "Dessert", 22000, 15, 55, "Puding lembut dengan saus karamel yang sedikit pahit manis.", { allergens: "Mengandung susu dan telur." }),
  base("cheesecake-berry", "Cheesecake Berry", "Dessert", 38000, 14, 50, "Cheesecake lembut dengan saus berry segar di atasnya.", { allergens: "Mengandung susu, telur, dan gluten." }),
  base("choco-lava-cake", "Choco Lava Cake", "Dessert", 36000, 13, 35, "Kue cokelat hangat dengan isian lava cair di tengahnya.", { soldOut: true, allergens: "Mengandung susu, telur, dan gluten." }),
];

export const CATEGORIES = ["Coffee", "Non-Coffee", "Dessert"];
export const sizePrice = (product, sizeLabel) =>
  product.price + (product.sizes.find((s) => s.label === sizeLabel)?.extra || 0);
