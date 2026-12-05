import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function TeamHero() {
  return (
    /* 1440px genişlik (max-w-[90rem]), Header (~91px) ile birlikte toplam ~384px yükseklik */
    <section className="w-full max-w-[90rem] mx-auto bg-white py-12 lg:py-0 lg:min-h-[18.3125rem] flex items-center justify-center">
      <div className="w-full max-w-6xl mx-auto px-6 flex flex-col items-center text-center gap-4">
        
        <h5 className="text-base font-bold text-[#737373] tracking-wider uppercase">
          WHAT WE DO
        </h5>

        <h1 className="text-4xl sm:text-[3.625rem] font-bold text-[#252B42] leading-tight tracking-tight">
          Innovation tailored for you
        </h1>

        {/* Breadcrumb: Home > Team */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-3.5 pt-2 text-sm font-bold"
        >
          <Link
            to="/"
            className="text-[#252B42] hover:text-[#23A6F0] transition-colors"
          >
            Home
          </Link>
          <ChevronRight className="w-4 h-4 text-[#BDBDBD]" />
          <span className="text-[#737373]">Team</span>
        </nav>

      </div>
    </section>
  );
}