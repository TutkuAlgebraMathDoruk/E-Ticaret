import { Link } from "react-router-dom";

export default function ProductBestsellers({ products = [] }) {
  return (
    <section className="w-full bg-[#FAFAFA]">
      <div className="w-full max-w-[90rem] mx-auto md:min-h-[67.875rem] py-12 flex items-center">
        <div className="w-full max-w-[65.625rem] mx-auto px-6">
          <h3 className="text-2xl font-bold text-[#252B42] tracking-tight uppercase pb-6 border-b border-[#ECECEC] text-center sm:text-left">
            BESTSELLER PRODUCTS
          </h3>

          <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-8">
            {products.map((item) => (
              <Link
                key={item.id}
                to={`/shop/${item.id}`}
                className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)] bg-white flex flex-col hover:shadow-md transition-shadow"
              >
                <div className="w-full h-[17.5rem] overflow-hidden bg-neutral-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="px-6 pt-6 pb-8 flex flex-col items-start gap-2.5">
                  <h4 className="text-base font-bold text-[#252B42]">
                    {item.title}
                  </h4>
                  <span className="text-sm font-bold text-[#737373]">
                    {item.department}
                  </span>
                  <div className="flex items-center gap-1.5 pt-1 text-base font-bold">
                    <span className="text-[#BDBDBD]">{item.oldPrice}</span>
                    <span className="text-[#23856D]">{item.newPrice}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}