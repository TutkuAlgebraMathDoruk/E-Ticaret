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

export const productDetailData = {
  id: 1,
  title: "Floating Phone",
  rating: 4,
  reviewsCount: 10,
  tabReviewsCount: 0,
  price: "$1,139.33",
  inStock: true,
  description:
    "Met minim Mollie non desert Alamo est sit cliquey dolor do met sent. RELIT official consequent door ENIM RELIT Mollie. Excitation venial consequent sent nostrum met.",
  colors: ["#23A6F0", "#2DC071", "#E77C40", "#252B42"],
  mainImages: [y18, y19],
  thumbnails: [y19, y20],
  detailSection: {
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
  },
  bestsellerProducts: [
    { id: 1, image: y22, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", newPrice: "$6.48" },
    { id: 2, image: y23, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", newPrice: "$6.48" },
    { id: 3, image: y24, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", newPrice: "$6.48" },
    { id: 4, image: y25, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", newPrice: "$6.48" },
    { id: 5, image: y26, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", newPrice: "$6.48" },
    { id: 6, image: y27, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", newPrice: "$6.48" },
    { id: 7, image: y28, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", newPrice: "$6.48" },
    { id: 8, image: y29, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", newPrice: "$6.48" },
  ],
};