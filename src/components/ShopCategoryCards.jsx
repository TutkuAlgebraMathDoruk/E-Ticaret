import { Link } from "react-router-dom";
import y1 from "../assets/y1.png";
import y2 from "../assets/y2.png";
import y3 from "../assets/y3.png";
import y4 from "../assets/y4.png";
import y5 from "../assets/y5.png";

const categories = [
  { id: 1, title: "CLOTHS", count: "5 Items", image: y1 },
  { id: 2, title: "CLOTHS", count: "5 Items", image: y2 },
  { id: 3, title: "CLOTHS", count: "5 Items", image: y3 },
  { id: 4, title: "CLOTHS", count: "5 Items", image: y4 },
  { id: 5, title: "CLOTHS", count: "5 Items", image: y5 },
];

export default function ShopCategoryCards() {
  return (
    /* 1440x271 px kapsayıcı: max-w-[90rem] (1440px) ve lg:h-[16.9375rem] (271px) */
    <section className="w-full max-w-[90rem] mx-auto bg-[#FAFAFA] pb-12 lg:h-[16.9375rem]">
      <div className="w-full max-w-7xl mx-auto px-6">
        {/* 5'li Flexbox satırı: kartlar 223px (13.9375rem) + alt boşluk 48px (pb-12) = 271px */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap justify-center gap-[0.9375rem]">
          {categories.map((item) => (
            <Link
              key={item.id}
              to="/shop"
              className="relative w-full sm:w-[calc(50%-0.5rem)] lg:w-1/5 h-[18.75rem] lg:h-[13.9375rem] overflow-hidden group"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
              />

              {/* Resimleri yazısız (saf fotoğraf olarak) indirdiyseniz bu katman kalmalı */}
              <div className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors flex flex-col items-center justify-center text-white">
                <h2 className="text-base font-bold tracking-wide uppercase">
                  {item.title}
                </h2>
                <p className="text-sm font-normal mt-1">{item.count}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}