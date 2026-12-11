import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Phone,
  Mail,
  User,
  Search,
  ShoppingCart,
  Heart,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import {
  InstagramIcon,
  YoutubeIcon,
  FacebookIcon,
  TwitterIcon,
} from "../components/SocialIcons";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isShopPage =
    location.pathname.startsWith("/shop") ||
    location.pathname.startsWith("/pages");

  return (
    <header className="w-full max-w-[90rem] mx-auto bg-white border-b border-slate-100 md:sticky md:top-0 z-50">
      {/* /shop ve /pages sayfalarındayken görünen 1440x58 yeşil üst çubuk */}
      {isShopPage && (
        <div className="hidden md:block w-full bg-[#23856D] text-white text-xs lg:text-sm">
          <div className="w-full max-w-7xl mx-auto px-6 h-[3.625rem] flex items-center justify-between">
            <div className="flex items-center gap-5">
              <a
                href="tel:2255550118"
                className="flex items-center gap-1.5 font-semibold hover:opacity-80 transition-opacity"
              >
                <Phone className="w-4 h-4" />
                <span>(225) 555-0118</span>
              </a>
              <a
                href="mailto:michelle.rivera@example.com"
                className="flex items-center gap-1.5 font-semibold hover:opacity-80 transition-opacity"
              >
                <Mail className="w-4 h-4" />
                <span>michelle.rivera@example.com</span>
              </a>
            </div>

            <p className="hidden lg:block font-bold tracking-wide">
              Follow Us &nbsp;and get a chance to win 80% off
            </p>

            <div className="flex items-center gap-3 font-bold">
              <span>Follow Us &nbsp;:</span>
              <div className="flex items-center gap-3.5 ml-1">
                <a href="#instagram" aria-label="Instagram" className="hover:opacity-80">
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a href="#youtube" aria-label="YouTube" className="hover:opacity-80">
                  <YoutubeIcon className="w-4 h-4" />
                </a>
                <a href="#facebook" aria-label="Facebook" className="hover:opacity-80">
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a href="#twitter" aria-label="Twitter" className="hover:opacity-80">
                  <TwitterIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Beyaz Ana Navigasyon Çubuğu */}
      <div className="w-full max-w-7xl mx-auto px-6 py-5 md:py-0 md:h-[5.6875rem] flex flex-col md:flex-row md:items-center md:justify-between">
        <div className="flex items-center justify-between w-full md:w-auto">
          <Link
            to="/"
            className="text-2xl font-bold text-slate-800 tracking-tight"
          >
            Bandage
          </Link>

          <div className="flex items-center gap-5 text-slate-700 md:hidden">
            <button type="button" aria-label="Ara">
              <Search className="w-5 h-5" />
            </button>
            <Link to="/cart" aria-label="Sepet">
              <ShoppingCart className="w-5 h-5" />
            </Link>
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Menüyü Aç veya Kapat"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobil Açılır Menü */}
        {isMenuOpen && (
          <nav className="flex flex-col items-center gap-6 py-10 text-2xl font-medium text-slate-500 md:hidden">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="hover:text-slate-800">
              Home
            </Link>
            <Link to="/shop" onClick={() => setIsMenuOpen(false)} className="hover:text-slate-800">
              Shop
            </Link>
            <Link to="/about" onClick={() => setIsMenuOpen(false)} className="hover:text-slate-800">
              About
            </Link>
            <Link to="/blog" onClick={() => setIsMenuOpen(false)} className="hover:text-slate-800">
              Blog
            </Link>
            <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="hover:text-slate-800">
              Contact
            </Link>
            <Link to="/pages" onClick={() => setIsMenuOpen(false)} className="hover:text-slate-800">
              Pages
            </Link>
            <Link to="/team" onClick={() => setIsMenuOpen(false)} className="hover:text-slate-800">
              Team
            </Link>

            <div className="flex items-center gap-2 pt-2 text-xl font-semibold text-sky-500">
              <User className="w-5 h-5" />
              <Link
                to="/login"
                onClick={() => setIsMenuOpen(false)}
                className="hover:text-sky-600 hover:underline"
              >
                Login
              </Link>
              <span>/</span>
              <Link
                to="/signup"
                onClick={() => setIsMenuOpen(false)}
                className="hover:text-sky-600 hover:underline"
              >
                Register
              </Link>
            </div>
          </nav>
        )}

        {/* Masaüstü Navigasyon Menüsü */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-500">
          <Link to="/" className="hover:text-slate-900 transition-colors">
            Home
          </Link>
          <Link
            to="/shop"
            className="flex items-center gap-1 text-slate-800 hover:text-slate-900 transition-colors"
          >
            <span>Shop</span>
            <ChevronDown className="w-4 h-4" />
          </Link>
          <Link to="/about" className="hover:text-slate-900 transition-colors">
            About
          </Link>
          <Link to="/blog" className="hover:text-slate-900 transition-colors">
            Blog
          </Link>
          <Link to="/contact" className="hover:text-slate-900 transition-colors">
            Contact
          </Link>
          <Link to="/pages" className="hover:text-slate-900 transition-colors">
            Pages
          </Link>
          <Link to="/team" className="hover:text-slate-900 transition-colors">
            Team
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-5 text-sky-500 text-sm font-semibold">
          <div className="flex items-center gap-1.5">
            <User className="w-4 h-4" />
            <Link to="/login" className="hover:text-sky-600 hover:underline">
              Login
            </Link>
            <span>/</span>
            <Link to="/signup" className="hover:text-sky-600 hover:underline">
              Register
            </Link>
          </div>
          <button type="button" aria-label="Ara" className="hover:text-sky-600">
            <Search className="w-4 h-4" />
          </button>
          <Link to="/cart" className="flex items-center gap-1 hover:text-sky-600">
            <ShoppingCart className="w-4 h-4" />
            <span className="text-xs font-normal">1</span>
          </Link>
          <Link to="/wishlist" className="flex items-center gap-1 hover:text-sky-600">
            <Heart className="w-4 h-4" />
            <span className="text-xs font-normal">1</span>
          </Link>
        </div>
      </div>
    </header>
  );
}