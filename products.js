// ============================================================
//  09 BASIC — MAĞAZA AYARLARI
//  Yalnız bu faylı dəyişmək kifayətdir.
//  Sayt dili: Azərbaycan türkcəsi
// ============================================================

const SITE = {
  storeName: "09 BASIC",

  // WhatsApp nömrəsi: ölkə kodu + nömrə, boşluq və "+" OLMADAN.
  whatsapp: "994555922592",

  currency: "₼",

  // Səbətdə və sifarişdə görünən çatdırılma məlumatı.
  deliveryNote: "Bakı, 9-cu mikrorayon və ətrafı • Qapıda ödəniş",

  // Instagram istifadəçi adı (@ olmadan). Boş olsa, link görünmür.
  instagram: "",
};

// ============================================================
//  MƏHSULLAR — USA Hudi
//  Bir model, üç rəng. Alış ~20 ₼, satış 27 ₼.
//  Yeni rəng əlavə etmək üçün eyni formada kopyala.
// ============================================================

const PRODUCTS = [
  {
    id: 1,
    name: "Ağ USA Hudi",
    category: "Hudi",
    price: 27,
    tone: "light",
    color: "#f7f4ec",
    deep: "#e9e3d4",
    hoodInner: "#ded7c6",
    image: "images/usa-hoodie-white.jpg",
    sizes: ["S", "M", "L", "XL"],
    desc: "Fermuarlı, kapüşonlu USA hudi. Yumşaq pambıqlı parça, rahat gündəlik kəsim. Ağ rəng — hər kombinə uyğun.",
    isNew: true,
    label: "01 / Ağ",
  },
  {
    id: 2,
    name: "Boz USA Hudi",
    category: "Hudi",
    price: 27,
    tone: "gray",
    color: "#d4d2ca",
    deep: "#bcbab2",
    hoodInner: "#b2b0a8",
    image: "images/usa-hoodie-gray.jpg",
    sizes: ["S", "M", "L", "XL"],
    desc: "Fermuarlı, kapüşonlu USA hudi. Yumşaq pambıqlı parça, rahat gündəlik kəsim. Boz rəng — hər kombinə uyğun.",
    isNew: true,
    label: "02 / Boz",
  },
  {
    id: 3,
    name: "Qara USA Hudi",
    category: "Hudi",
    price: 27,
    tone: "dark",
    color: "#20201b",
    deep: "#171713",
    hoodInner: "#121210",
    image: "images/usa-hoodie-black.jpg",
    sizes: ["S", "M", "L", "XL"],
    desc: "Fermuarlı, kapüşonlu USA hudi. Yumşaq pambıqlı parça, rahat gündəlik kəsim. Qara rəng — hər gün rahat.",
    isNew: true,
    label: "03 / Qara",
  },
];
