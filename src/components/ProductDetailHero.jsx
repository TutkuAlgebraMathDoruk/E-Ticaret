import { useState } from "react";
import { Link, useHistory } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Heart,
  ShoppingCart,
  Eye,
} from "lucide-react";

export default function ProductDetailHero({ product }) {
  const history = useHistory();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedColor, setSelectedColor] = useState(
    product?.colors?.[0] || "#23A6F0"
  );

  if (!product) return null;

  const handleSlideChange = (nextIndex) => {
    if (nextIndex === 1) {
      if (product.id === 0) {
        // Sarı koltuktayken 2. resme (y27 ahşap sandalye) geçilirse Modern Wood Chair ($95.00) ürününü aç
        history.push("/shop/6");
        return;
      } else {
        // Diğer ürünlerdeyken 2. resme (y18 sarı koltuk) geçilirse Floating Phone ($1,139.33) ürününü aç
        history.push("/shop/0");
        return;
      }
    }
    setCurrentSlide(nextIndex);
  };
  const prevSlide = () => {
    const nextIndex =
      currentSlide === 0 ? product.mainImages.length - 1 : currentSlide - 1;
    handleSlideChange(nextIndex);
  };

  const nextSlide = () => {
    const nextIndex =
      currentSlide === product.mainImages.length - 1 ? 0 : currentSlide + 1;
    handleSlideChange(nextIndex);
  };

  return (
    <div className="w-full bg-[#FAFAFA]">
      {/* Breadcrumb: Home > Shop */}
      <div className="w-full max-w-[90rem] mx-auto">
        <div className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-center sm:justify-start gap-3 text-sm font-bold">
          <Link to="/" className="text-[#252B42] hover:text-[#23A6F0]">
            Home
          </Link>
          <ChevronRight className="w-4 h-4 text-[#BDBDBD]" />
          <Link to="/shop" className="text-[#BDBDBD] hover:text-[#252B42]">
            Shop
          </Link>
        </div>
      </div>

      {/* 1440x598 px kapsayıcı */}
      <section className="w-full max-w-[90rem] mx-auto bg-[#FAFAFA] pb-12 lg:min-h-[37.375rem]">
        <div className="w-full max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-start gap-8 lg:gap-14">
          {/* SOL SÜTUN: Karusel + Küçük Önizleme Resimleri */}
          <div className="w-full lg:w-[31.625rem] shrink-0 flex flex-col gap-5">
            <div className="relative w-full h-[20rem] sm:h-[28.125rem] bg-white overflow-hidden">
              <img
                src={product.mainImages[currentSlide]}
                alt={product.title}
                className="w-full h-full object-cover transition-all duration-300"
              />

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

            <div className="flex items-center gap-5">
              {product.thumbnails.map((thumbSrc, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() =>
                    handleSlideChange(
                      index < product.mainImages.length ? index : 0
                    )
                  }
                  className={`w-[6.25rem] h-[4.6875rem] overflow-hidden transition-opacity cursor-pointer ${
                    currentSlide === index
                      ? "opacity-100 ring-2 ring-[#23A6F0]"
                      : "opacity-50 hover:opacity-80"
                  }`}
                >
                  <img
                    src={thumbSrc}
                    alt={`${product.title} thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* SAĞ SÜTUN: Ürün Bilgileri ve Aksiyon Butonları */}
          <div className="flex-1 pt-2 lg:pt-3 flex flex-col items-start">
            <h1 className="text-xl font-normal text-[#252B42]">
              {product.title}
            </h1>

            <div className="flex items-center gap-2.5 mt-3">
              <div className="flex items-center gap-1 text-[#F3CD03]">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-5 h-5 text-[#F3CD03] ${
                      star <= Math.round(product.rating)
                        ? "fill-current"
                        : "fill-none"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-bold text-[#737373]">
                {product.reviewsCount} Reviews
              </span>
            </div>

            <p className="text-2xl font-bold text-[#252B42] mt-5">
              {product.price}
            </p>

            <div className="flex items-center gap-1.5 text-sm font-bold mt-1.5">
              <span className="text-[#737373]">Availability :</span>
              <span
                className={product.inStock ? "text-[#23A6F0]" : "text-red-500"}
              >
                {product.inStock ? "In Stock" : "Out of Stock"}
              </span>
            </div>

            <p className="text-sm text-[#858585] leading-6 mt-8 max-w-[29rem]">
              {product.description}
            </p>

            <hr className="w-full max-w-[27.8125rem] border-t border-[#BDBDBD] my-7" />

            <div className="flex items-center gap-2.5">
              {product.colors.map((hex) => (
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
    </div>
  );
}