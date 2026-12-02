import { useState } from "react";
import { Link } from "react-router-dom";
import y6 from "../assets/y6.png";
import y7 from "../assets/y7.png";
import y8 from "../assets/y8.png";
import y9 from "../assets/y9.png";
import y10 from "../assets/y10.png";
import y11 from "../assets/y11.png";
import y12 from "../assets/y12.png";
import y13 from "../assets/y13.png";
import y14 from "../assets/y14.png";
import y15 from "../assets/y15.png";
import y16 from "../assets/y16.png";
import y17 from "../assets/y17.png";

const catalogItems = [
  { id: 1, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", price: "$6.48", image: y6 },
  { id: 2, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", price: "$6.48", image: y7 },
  { id: 3, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", price: "$6.48", image: y8 },
  { id: 4, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", price: "$6.48", image: y9 },
  { id: 5, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", price: "$6.48", image: y10 },
  { id: 6, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", price: "$6.48", image: y11 },
  { id: 7, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", price: "$6.48", image: y12 },
  { id: 8, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", price: "$6.48", image: y13 },
  { id: 9, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", price: "$6.48", image: y14 },
  { id: 10, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", price: "$6.48", image: y15 },
  { id: 11, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", price: "$6.48", image: y16 },
  { id: 12, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", price: "$6.48", image: y17 },
];

const variantColors = ["#23A6F0", "#23856D", "#E77C40", "#252B42"];

export default function CatalogShowcase() {
  const [activePage, setActivePage] = useState(2);

  return (
    /* 1440x1778 px kapsayıcı: max-w-[90rem] (1440px) ve lg:min-h-[111.125rem] (1778px) */
    <section className="w-full max-w-[90rem] mx-auto bg-white py-12 lg:min-h-[111.125rem] flex flex-col justify-between">
      <div className="w-full max-w-7xl mx-auto px-6">
        
        {/* 4x3 Flexbox Ürün Kartları Listesi */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap justify-center gap-x-[1.875rem] gap-y-12">
          {catalogItems.map((item) => (
            <div
              key={item.id}
              className="w-full sm:w-[calc(50%-0.9375rem)] lg:w-[calc(25%-1.40625rem)] flex flex-col items-center bg-white group"
            >
              {/* Ürün Görseli */}
              <Link
                to={`/shop/${item.id}`}
                className="w-full h-[22.5rem] sm:h-[18.75rem] overflow-hidden bg-[#F9F9F9]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
              </Link>

              {/* Kart Alt Bilgileri */}
              <div className="w-full pt-6 pb-9 px-4 flex flex-col items-center text-center gap-2.5">
                <h3 className="text-base font-bold text-[#252B42]">
                  {item.title}
                </h3>
                <p className="text-sm font-bold text-[#737373]">
                  {item.department}
                </p>

                {/* Fiyatlar */}
                <div className="flex items-center justify-center gap-1.5 py-1 text-base font-bold">
                  <span className="text-[#BDBDBD]">{item.oldPrice}</span>
                  <span className="text-[#23856D]">{item.price}</span>
                </div>

                {/* Renkli Toplar */}
                <div className="flex items-center justify-center gap-1.5">
                  {variantColors.map((hex, index) => (
                    <span
                      key={index}
                      style={{ backgroundColor: hex }}
                      className="w-4 h-4 rounded-full cursor-pointer hover:scale-110 transition-transform"
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* En Alttaki Sayfalama (First | 1 | 2 | 3 | Next) */}
        <div className="mt-12 flex justify-center">
          <nav
            aria-label="Pagination"
            className="inline-flex items-stretch rounded-[0.4375rem] border border-[#BDBDBD] shadow-sm overflow-hidden bg-white text-sm font-bold"
          >
            <button
              type="button"
              onClick={() => setActivePage(1)}
              disabled={activePage === 1}
              className={`px-6 py-6 border-r border-[#E9E9E9] transition-colors ${
                activePage === 1
                  ? "bg-[#F3F3F3] text-[#BDBDBD] cursor-not-allowed"
                  : "bg-[#F3F3F3] text-[#BDBDBD] hover:text-[#23A6F0] cursor-pointer"
              }`}
            >
              First
            </button>

            {[1, 2, 3].map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setActivePage(page)}
                className={`px-5 py-6 border-r border-[#E9E9E9] transition-colors cursor-pointer ${
                  activePage === page
                    ? "bg-[#23A6F0] text-white"
                    : "bg-white text-[#23A6F0] hover:bg-[#F3F3F3]"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setActivePage((prev) => Math.min(prev + 1, 3))}
              className="px-6 py-6 bg-white text-[#23A6F0] hover:bg-[#F3F3F3] transition-colors cursor-pointer"
            >
              Next
            </button>
          </nav>
        </div>

      </div>
    </section>
  );
}