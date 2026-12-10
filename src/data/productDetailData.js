// Görsel isimlerini kendi ProductDetailPage dosyanın üstündeki importlara göre eşleştir:
import y18 from "../assets/y18.png";
import y19 from "../assets/y19.png";
import y20 from "../assets/y20.png";
import y21 from "../assets/y21.png";
import y22 from "../assets/y22.png";
import y23 from "../assets/y23.png";
import y24 from "../assets/y24.png";
import y25 from "../assets/y25.png";
import y26 from "../assets/y26.png";
import y27 from "../assets/y27.png";
import y28 from "../assets/y28.png";
import y29 from "../assets/y29.png";

const commonDetailSection = {
  image: y21,
  heading: "the quick fox jumps over",
  paragraphs: [
    "Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RELIT official consequent door ENIM RELIT Mollie. Excitation venial consequent sent nostrum met.",
    "Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RELIT official consequent door ENIM RELIT Mollie. Excitation venial consequent sent nostrum met.",
    "Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RELIT official consequent door ENIM RELIT Mollie. Excitation venial consequent sent nostrum met.",
  ],
  firstList: [
    "the quick fox jumps over the lazy dog",
    "the quick fox jumps over the lazy dog",
    "the quick fox jumps over the lazy dog",
    "the quick fox jumps over the lazy dog",
  ],
  secondList: [
    "the quick fox jumps over the lazy dog",
    "the quick fox jumps over the lazy dog",
    "the quick fox jumps over the lazy dog",
  ],
};

export const bestsellerProductsData = [
  { id: 1, image: y22, title: "Pink Plate Set", department: "English Department", oldPrice: "$16.48", newPrice: "$6.48", rating: 4, reviewsCount: 10, inStock: true },
  { id: 2, image: y23, title: "Ceramic Bowl", department: "English Department", oldPrice: "$24.00", newPrice: "$12.50", rating: 5, reviewsCount: 18, inStock: true },
  { id: 3, image: y24, title: "Silver Cutlery", department: "English Department", oldPrice: "$19.90", newPrice: "$9.90", rating: 3, reviewsCount: 6, inStock: true },
  { id: 4, image: y25, title: "Stoneware Cups", department: "English Department", oldPrice: "$32.00", newPrice: "$18.00", rating: 5, reviewsCount: 25, inStock: false },
  { id: 5, image: y26, title: "Turquoise Dish", department: "English Department", oldPrice: "$21.00", newPrice: "$11.48", rating: 4, reviewsCount: 14, inStock: true },
  { id: 6, image: y27, title: "Modern Wood Chair", department: "English Department", oldPrice: "$140.00", newPrice: "$95.00", rating: 5, reviewsCount: 31, inStock: true },
  { id: 7, image: y28, title: "Rose Gold Set", department: "English Department", oldPrice: "$16.48", newPrice: "$6.48", rating: 2, reviewsCount: 4, inStock: true },
  { id: 8, image: y29, title: "Matte Black Bowl", department: "English Department", oldPrice: "$28.00", newPrice: "$14.90", rating: 4, reviewsCount: 9, inStock: true },
];

// Varsayılan vitrin ürünü (Floating Phone) + Bestseller ürünlerinden türetilen detay listesi
// Varsayılan vitrin ürünü (Floating Phone) + Bestseller ürünlerinden türetilen detay listesi
export const productsDetailList = [
  {
    id: 0,
    title: "Floating Phone",
    rating: 4,
    reviewsCount: 10,
    tabReviewsCount: 0,
    price: "$1,139.33",
    inStock: true,
    description:
      "Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RELIT official consequent door ENIM RELIT Mollie. Excitation venial consequent sent nostrum met.",
    colors: ["#23A6F0", "#2DC071", "#E77C40", "#252B42"],
    // Bulanık y19 ve küçük y20 yerine yüksek çözünürlüklü net görseller (y18: sarı koltuk, y27: ahşap/gri sandalye veya y21: oda detayı)
    mainImages: [y18, y27],
    thumbnails: [y18, y27],
    detailSection: commonDetailSection,
    bestsellerProducts: bestsellerProductsData,
  },
  ...bestsellerProductsData.map((item) => ({
    id: item.id,
    title: item.title,
    rating: item.rating,
    reviewsCount: item.reviewsCount,
    tabReviewsCount: item.reviewsCount,
    price: item.newPrice,
    inStock: item.inStock,
    description:
      "Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RELIT official consequent door ENIM RELIT Mollie. Excitation venial consequent sent nostrum met.",
    colors: ["#23A6F0", "#2DC071", "#E77C40", "#252B42"],
    // Seçilen ürünün kendi net resmi + 2. sırada net sarı koltuk (y18)
    mainImages: [item.image, y18],
    thumbnails: [item.image, y18],
    detailSection: commonDetailSection,
    bestsellerProducts: bestsellerProductsData,
  })),
];