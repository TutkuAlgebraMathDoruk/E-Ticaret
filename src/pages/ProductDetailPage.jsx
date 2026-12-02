import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import ProductDetailHero from "../components/ProductDetailHero";
import ProductDescriptionTabs from "../components/ProductDescriptionTabs";
import DetailBestsellerProducts from "../components/DetailBestsellerProducts";
import BrandLogos from "../components/BrandLogos";

export default function ProductDetailPage() {
  return (
    <div className="w-full bg-white">
      {/* Üst Breadcrumb Alanı (Home > Shop) */}
      <section className="w-full max-w-[90rem] mx-auto bg-[#FAFAFA] py-6">
        <div className="w-full max-w-7xl mx-auto px-6 flex items-center justify-center sm:justify-start">
          <nav className="flex items-center gap-3 text-sm font-bold">
            <Link to="/" className="text-[#252B42] hover:text-[#23A6F0]">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 text-[#BDBDBD]" />
            <Link to="/shop" className="text-[#BDBDBD] hover:text-[#252B42]">
              Shop
            </Link>
          </nav>
        </div>
      </section>

      {/* 1440x598 px Karuselli Ürün Detay Kartı */}
      <ProductDetailHero />

      {/* 1440x572 px Sekmeli Ürün Açıklama Bölümü */}
      <ProductDescriptionTabs />

      {/* 1440x1086 px Bestseller Products (y22 - y29) */}
      <DetailBestsellerProducts />

      {/* Marka Logoları */}
      <BrandLogos />
    </div>
  );
}