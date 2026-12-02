import { Link } from "react-router-dom";
import y22 from "../assets/y22.png";
import y23 from "../assets/y23.png";
import y24 from "../assets/y24.png";
import y25 from "../assets/y25.png";
import y26 from "../assets/y26.png";
import y27 from "../assets/y27.png";
import y28 from "../assets/y28.png";
import y29 from "../assets/y29.png";

const detailBestsellers = [
  { id: 1, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", price: "$6.48", image: y22 },
  { id: 2, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", price: "$6.48", image: y23 },
  { id: 3, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", price: "$6.48", image: y24 },
  { id: 4, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", price: "$6.48", image: y25 },
  { id: 5, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", price: "$6.48", image: y26 },
  { id: 6, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", price: "$6.48", image: y27 },
  { id: 7, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", price: "$6.48", image: y28 },
  { id: 8, title: "Graphic Design", department: "English Department", oldPrice: "$16.48", price: "$6.48", image: y29 },
];

export default function DetailBestsellerProducts() {
  return (
    /* 1440x1086 px kapsayıcı: max-w-[90rem] (1440px) ve lg:min-h-[67.875rem] (1086px) */
    <section className="w-full max-w-[90rem] mx-auto bg-[#FAFAFA] py-12 lg:min-h-[67.875rem] flex items-center">
      <div className="w-full max-w-7xl mx-auto px-6">
        
        {/* Üst Başlık ve İnce Gri Ayırıcı Çizgi */}
        <div className="pb-6 mb-6 border-b border-[#ECECEC] text-center sm:text-left">
          <h2 className="text-2xl font-bold text-[#252B42] tracking-tight uppercase">
            BESTSELLER PRODUCTS
          </h2>
        </div>

        {/* 4x2 Flexbox Ürün Kartları */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap justify-center gap-x-[1.875rem] gap-y-6">
          {detailBestsellers.map((product) => (
            <Link
              key={product.id}
              to={`/shop/${product.id}`}
              className="w-full sm:w-[calc(50%-0.9375rem)] lg:w-[calc(25%-1.40625rem)] bg-white flex flex-col group"
            >
              {/* Ürün Görseli (280px -> h-[17.5rem]) */}
              <div className="w-full h-[17.5rem] overflow-hidden bg-white">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Sola Hizalı Kart Alt Bilgileri */}
              <div className="px-6 pt-6 pb-9 flex flex-col items-start gap-2.5">
                <h3 className="text-base font-bold text-[#252B42]">
                  {product.title}
                </h3>
                <p className="text-sm font-bold text-[#737373]">
                  {product.department}
                </p>
                <div className="flex items-center gap-1.5 pt-1 text-base font-bold">
                  <span className="text-[#BDBDBD]">{product.oldPrice}</span>
                  <span className="text-[#23856D]">{product.price}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}