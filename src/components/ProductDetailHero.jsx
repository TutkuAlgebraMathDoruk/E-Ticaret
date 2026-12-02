import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Heart,
  ShoppingCart,
  Eye,
} from "lucide-react";
import y18 from "../assets/y18.png";

// Kendi görsellerini indirdiğinde üstten import edip bu dizideki URL'lerin yerine yazabilirsin:
// import yellowSofa from "../assets/yellow-sofa.png";
// import greyChair from "../assets/grey-chair.png";
const productImages = [
  {
    id: 1,
    alt: "Yellow Sofa",
    src:y18,
  },
  {
    id: 2,
    alt: "Grey Chair",
    src: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=1000&q=80",
  },
];

const colorOptions = ["#23A6F0", "#2DC071", "#E77C40", "#252B42"];

export default function ProductDetailHero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedColor, setSelectedColor] = useState(colorOptions[0]);

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? productImages.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentSlide((prev) =>
      prev === productImages.length - 1 ? 0 : prev + 1
    );
  };

  return (
    /* 1440x598 px kapsayıcı: max-w-[90rem] (1440px) ve lg:min-h-[37.375rem] (598px) */
    <section className="w-full max-w-[90rem] mx-auto bg-[#FAFAFA] pb-12 lg:min-h-[37.375rem]">
      <div className="w-full max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-start gap-8 lg:gap-14">
        
        {/* SOL SÜTUN: Karusel + Küçük Önizleme (Thumbnail) Resimleri */}
        <div className="w-full lg:w-[31.625rem] shrink-0 flex flex-col gap-5">
          {/* Büyük Görsel Alanı (506x450 px -> h-[28.125rem]) */}
          <div className="relative w-full h-[20rem] sm:h-[28.125rem] bg-white overflow-hidden">
            <img
              src={productImages[currentSlide].src}
              alt={productImages[currentSlide].alt}
              className="w-full h-full object-cover transition-all duration-300"
            />

            {/* Sol / Sağ Karusel Okları */}
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous Image"
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2 text-white drop-shadow-md hover:scale-110 transition-transform cursor-pointer"
            >
              <ChevronLeft className="w-10 h-10 stroke-[2]" />
            </button>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next Image"
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-white drop-shadow-md hover:scale-110 transition-transform cursor-pointer"
            >
              <ChevronRight className="w-10 h-10 stroke-[2]" />
            </button>
          </div>

          {/* Alttaki Küçük Resimler (Thumbnails: Tıklanınca üstteki büyük resmi değiştirir) */}
          <div className="flex items-center gap-5">
            {productImages.map((img, index) => (
              <button
                key={img.id}
                type="button"
                onClick={() => setCurrentSlide(index)}
                className={`w-[6.25rem] h-[4.6875rem] overflow-hidden transition-opacity cursor-pointer ${
                  currentSlide === index
                    ? "opacity-100 ring-2 ring-[#23A6F0]"
                    : "opacity-50 hover:opacity-80"
                }`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* SAĞ SÜTUN: Ürün Bilgileri ve Aksiyon Butonları */}
        <div className="flex-1 pt-2 lg:pt-3 flex flex-col items-start">
          <h1 className="text-xl font-normal text-[#252B42]">
            Floating Phone
          </h1>

          {/* Yıldızlar ve Yorum Sayısı (4 Dolu + 1 Boş Yıldız) */}
          <div className="flex items-center gap-2.5 mt-3">
            <div className="flex items-center gap-1 text-[#F3CD03]">
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 text-[#F3CD03]" />
            </div>
            <span className="text-sm font-bold text-[#737373]">10 Reviews</span>
          </div>

          {/* Fiyat ve Stok Durumu */}
          <p className="text-2xl font-bold text-[#252B42] mt-5">$1,139.33</p>

          <div className="flex items-center gap-1.5 text-sm font-bold mt-1.5">
            <span className="text-[#737373]">Availability :</span>
            <span className="text-[#23A6F0]">In Stock</span>
          </div>

          {/* Ürün Açıklaması */}
          <p className="text-sm text-[#858585] leading-6 mt-8 max-w-[29rem]">
            Met minim Mollie non desert Alamo est sit cliquey dolor do met sent.
            RELIT official consequent door ENIM RELIT Mollie. Excitation venial
            consequent sent nostrum met.
          </p>

          {/* Gri Ayırıcı Çizgi */}
          <hr className="w-full max-w-[27.8125rem] border-t border-[#BDBDBD] my-7" />

          {/* Renk Seçenekleri (30x30 px -> w-[1.875rem] h-[1.875rem]) */}
          <div className="flex items-center gap-2.5">
            {colorOptions.map((hex) => (
              <button
                key={hex}
                type="button"
                onClick={() => setSelectedColor(hex)}
                aria-label={`Select color ${hex}`}
                style={{ backgroundColor: hex }}
                className={`w-[1.875rem] h-[1.875rem] rounded-full cursor-pointer transition-transform ${
                  selectedColor === hex
                    ? "scale-110 ring-2 ring-offset-2 ring-slate-400"
                    : "hover:scale-105"
                }`}
              />
            ))}
          </div>

          {/* Alt Aksiyon Butonları */}
          <div className="flex flex-wrap items-center gap-2.5 mt-12">
            <button
              type="button"
              className="px-5 py-2.5 bg-[#23A6F0] hover:bg-[#1b8fd4] text-white text-sm font-bold rounded-[0.3125rem] transition-colors cursor-pointer"
            >
              Select Options
            </button>

            <button
              type="button"
              aria-label="Add to Wishlist"
              className="w-10 h-10 rounded-full bg-white border border-[#E8E8E8] flex items-center justify-center text-[#252B42] hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <Heart className="w-5 h-5" />
            </button>

            <button
              type="button"
              aria-label="Add to Cart"
              className="w-10 h-10 rounded-full bg-white border border-[#E8E8E8] flex items-center justify-center text-[#252B42] hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <ShoppingCart className="w-5 h-5" />
            </button>

            <button
              type="button"
              aria-label="Quick View"
              className="w-10 h-10 rounded-full bg-white border border-[#E8E8E8] flex items-center justify-center text-[#252B42] hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <Eye className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}