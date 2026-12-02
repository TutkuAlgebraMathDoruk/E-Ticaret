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

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isShopPage = location.pathname.startsWith("/shop");

  return (
    <header className="w-full max-w-[90rem] mx-auto bg-white border-b border-slate-100 md:sticky md:top-0 z-50">
      {/* SADECE /shop sayfasındayken görünen 1440x58 yeşil üst çubuk */}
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
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 2A3.75 3.75 0 0 0 4 7.75v8.5A3.75 3.75 0 0 0 7.75 20h8.5A3.75 3.75 0 0 0 20 16.25v-8.5A3.75 3.75 0 0 0 16.25 4h-8.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.25-3.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z" />
                  </svg>
                </a>
                <a href="#youtube" aria-label="YouTube" className="hover:opacity-80">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                  </svg>
                </a>
                <a href="#facebook" aria-label="Facebook" className="hover:opacity-80">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />
                  </svg>
                </a>
                <a href="#twitter" aria-label="Twitter" className="hover:opacity-80">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.38 8.59 8.59 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.3 3.9A12.14 12.14 0 0 1 3.15 4.9a4.28 4.28 0 0 0 1.32 5.71 4.24 4.24 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.43 4.2 4.3 4.3 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.97A8.6 8.6 0 0 1 2 19.14a12.12 12.12 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.72 8.72 0 0 0 24 6.1a8.5 8.5 0 0 1-1.54.42z" />
                  </svg>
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

        {isMenuOpen && (
          <nav className="flex flex-col items-center gap-6 py-10 text-2xl font-medium text-slate-500 md:hidden">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="hover:text-slate-800">
              Home
            </Link>
            <Link to="/shop" onClick={() => setIsMenuOpen(false)} className="hover:text-slate-800">
              Product
            </Link>
            <Link to="/pricing" onClick={() => setIsMenuOpen(false)} className="hover:text-slate-800">
              Pricing
            </Link>
            <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="hover:text-slate-800">
              Contact
            </Link>
          </nav>
        )}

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
        </nav>

        <div className="hidden md:flex items-center gap-5 text-sky-500 text-sm font-semibold">
          <Link to="/login" className="flex items-center gap-1.5 hover:text-sky-600">
            <User className="w-4 h-4" />
            <span>Login / Register</span>
          </Link>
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