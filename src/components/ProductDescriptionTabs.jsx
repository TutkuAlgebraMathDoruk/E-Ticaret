import { useState } from "react";
import { ChevronRight } from "lucide-react";

export default function ProductDescriptionTabs({ detailSection, reviewsCount = 0 }) {
  const [activeTab, setActiveTab] = useState("description");

  if (!detailSection) return null;

  return (
    /* 1440x572 px kapsayıcı: max-w-[90rem] (1440px) ve lg:min-h-[35.75rem] (572px) */
    <section className="w-full max-w-[90rem] mx-auto bg-white lg:min-h-[35.75rem]">
      {/* Üst Sekme (Tab) Başlıkları ve Gri Alt Çizgi */}
      <div className="w-full max-w-7xl mx-auto px-6">
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12 py-6 border-b border-[#ECECEC] text-sm font-bold text-[#737373]">
          <button
            type="button"
            onClick={() => setActiveTab("description")}
            className={`cursor-pointer transition-colors ${
              activeTab === "description"
                ? "text-[#737373] underline underline-offset-8 decoration-transparent"
                : "hover:text-[#252B42]"
            }`}
          >
            Description
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("additional")}
            className={`cursor-pointer transition-colors ${
              activeTab === "additional"
                ? "text-[#252B42]"
                : "hover:text-[#252B42]"
            }`}
          >
            Additional Information
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("reviews")}
            className={`flex items-center gap-1.5 cursor-pointer transition-colors ${
              activeTab === "reviews"
                ? "text-[#252B42]"
                : "hover:text-[#252B42]"
            }`}
          >
            <span>Reviews</span>
            <span className="text-[#23856D]">({reviewsCount})</span>
          </button>
        </div>
      </div>

      {/* Alt İçerik: 3 Sütunlu Flexbox Yapısı */}
      <div className="w-full max-w-7xl mx-auto px-6 py-10 lg:py-12">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-8">
          {/* 1. Sütun: Sol Görsel (data dosyasından gelen y21.png) */}
          <div className="w-full sm:w-[21rem] shrink-0 mx-auto lg:mx-0">
            <div className="relative rounded-[0.375rem] bg-[#C4C4C4]/20 pr-3 pb-3">
              <img
                src={detailSection.image}
                alt="Interior Room Detail"
                className="w-full h-[23.25rem] object-cover rounded-[0.375rem]"
              />
            </div>
          </div>

          {/* 2. Sütun: Orta Açıklama Paragrafları */}
          <div className="flex-1 max-w-[21rem] flex flex-col gap-5">
            <h2 className="text-2xl font-bold text-[#252B42] tracking-tight">
              {detailSection.heading}
            </h2>

            {detailSection.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-sm text-[#737373] leading-5">
                {paragraph}
              </p>
            ))}
          </div>

          {/* 3. Sütun: Sağ Liste Grupları */}
          <div className="flex-1 max-w-[21rem] flex flex-col gap-7">
            {/* Üst Liste Grubu (4 madde) */}
            <div className="flex flex-col gap-4">
              <h3 className="text-2xl font-bold text-[#252B42] tracking-tight">
                {detailSection.heading}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {detailSection.firstList.map((text, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-4 text-sm font-bold text-[#737373]"
                  >
                    <ChevronRight className="w-4 h-4 text-[#737373] shrink-0" />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Alt Liste Grubu (3 madde) */}
            <div className="flex flex-col gap-4">
              <h3 className="text-2xl font-bold text-[#252B42] tracking-tight">
                {detailSection.heading}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {detailSection.secondList.map((text, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-4 text-sm font-bold text-[#737373]"
                  >
                    <ChevronRight className="w-4 h-4 text-[#737373] shrink-0" />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}