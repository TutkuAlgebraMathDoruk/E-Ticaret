import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import ShopCategoryCards from "../components/ShopCategoryCards";
import FilterBar from "../components/FilterBar";
import CatalogShowcase from "../components/CatalogShowcase";
import BrandLogos from "../components/BrandLogos";

export default function ShopPage() {
  return (
    <div className="w-full bg-white">
      {/* Üst Başlık ve Breadcrumb (Home > Shop) */}
      <section className="w-full max-w-[90rem] mx-auto bg-[#FAFAFA] py-6">
        <div className="w-full max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <h1 className="text-2xl font-bold text-[#252B42]">Shop</h1>
          <nav className="flex items-center gap-2 text-sm font-bold">
            <Link to="/" className="text-[#252B42] hover:text-[#23A6F0]">
              Home
            </Link>
            <ChevronRight className="w-4 h-4 text-[#BDBDBD]" />
            <span className="text-[#BDBDBD]">Shop</span>
          </nav>
        </div>
      </section>

      {/* 1440x271 px 5'li Kategori Kartları */}
      <ShopCategoryCards />

      {/* 1440x98 px Filtreleme Çubuğu */}
      <FilterBar />

      {/* 1440x1778 px 12'li Ürün Vitrini ve Sayfalama */}
      <CatalogShowcase />

      {/* Marka Logoları */}
      <BrandLogos />
    </div>
  );
}