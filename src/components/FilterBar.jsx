import { useState } from "react";
import { LayoutGrid, ListChecks, ChevronDown } from "lucide-react";

export default function FilterBar() {
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("popularity");

  return (
    /* 1440x98 px kapsayıcı: max-w-[90rem] (1440px) ve md:h-[6.125rem] (98px) */
    <section className="w-full max-w-[90rem] mx-auto bg-white py-6 md:py-0 md:h-[6.125rem] flex items-center">
      <div className="w-full max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Sol: Sonuç Sayısı */}
        <p className="text-sm font-bold text-[#737373]">
          Showing all 12 results
        </p>

        {/* Orta: Görünüm Seçenekleri (Views: Grid / List) */}
        <div className="flex items-center gap-3.5">
          <span className="text-sm font-bold text-[#737373]">Views:</span>
          
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            aria-label="Grid View"
            className={`w-[2.875rem] h-[2.875rem] flex items-center justify-center rounded-[0.3125rem] border border-[#ECECEC] transition-colors ${
              viewMode === "grid"
                ? "text-[#252B42]"
                : "text-[#737373] hover:text-[#252B42]"
            }`}
          >
            <LayoutGrid className="w-4 h-4 fill-current" />
          </button>

          <button
            type="button"
            onClick={() => setViewMode("list")}
            aria-label="List View"
            className={`w-[2.875rem] h-[2.875rem] flex items-center justify-center rounded-[0.3125rem] border border-[#ECECEC] transition-colors ${
              viewMode === "list"
                ? "text-[#252B42]"
                : "text-[#737373] hover:text-[#252B42]"
            }`}
          >
            <ListChecks className="w-4 h-4" />
          </button>
        </div>

        {/* Sağ: Sıralama Seçimi (Popularity) ve Filter Butonu */}
        <div className="flex items-center gap-3.5">
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="appearance-none h-[3.125rem] pl-4 pr-10 bg-[#F9F9F9] border border-[#DDDDDD] rounded-[0.3125rem] text-sm font-normal text-[#737373] focus:outline-none focus:border-[#23A6F0] cursor-pointer"
            >
              <option value="popularity">Popularity</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Best Rating</option>
            </select>
            <ChevronDown className="w-4 h-4 text-[#737373] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <button
            type="button"
            className="h-[3.125rem] px-7 bg-[#23A6F0] hover:bg-[#1b8fd4] text-white text-sm font-bold rounded-[0.3125rem] transition-colors cursor-pointer"
          >
            Filter
          </button>
        </div>

      </div>
    </section>
  );
}