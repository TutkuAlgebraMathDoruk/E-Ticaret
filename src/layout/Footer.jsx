import { Link, useLocation } from "react-router-dom";
import { Phone, MapPin, Mail } from "lucide-react";
import social1 from "../assets/Vector.png";
import social2 from "../assets/Vector (1).png";
import social3 from "../assets/Vector (2).png";

const footerColumns = [
  {
    title: "Company Info",
    links: ["About Us", "Carrier", "We are hiring", "Blog"],
  },
  {
    title: "Legal",
    links: ["About Us", "Carrier", "We are hiring", "Blog"],
  },
  {
    title: "Features",
    links: [
      "Business Marketing",
      "User Analytic",
      "Live Chat",
      "Unlimited Support",
    ],
  },
  {
    title: "Resources",
    links: ["IOS & Android", "Watch a Demo", "Customers", "API"],
  },
];

const socialLinks = [
  { id: 1, name: "Facebook", url: "https://facebook.com", icon: social1 },
  { id: 2, name: "Instagram", url: "https://instagram.com", icon: social2 },
  { id: 3, name: "Twitter", url: "https://twitter.com", icon: social3 },
];

export default function Footer() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  const handleSubscribe = (e) => {
    e.preventDefault();
  };

  // 1) HOMEPAGE ("/") İÇİN SENİN MEVCUT KOYU LACİVERT FOOTER KODUN
  if (isHomePage) {
    return (
      <footer className="w-full max-w-[90rem] lg:h-[30.5rem] mx-auto bg-[#252B42] text-white py-12 lg:py-0 flex items-center">
        <div className="w-full max-w-6xl mx-auto px-6 h-full flex flex-col justify-between py-10 gap-10 lg:gap-0">
          {/* Üst Satır: Başlık + Contact Us Butonu */}
          <div className="w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-bold tracking-tight text-white">
                Consulting Agency For Your Business
              </h2>
              <p className="text-sm font-normal text-neutral-300">
                the quick fox jumps over the lazy dog
              </p>
            </div>

            <Link
              to="/contact"
              className="bg-sky-500 hover:bg-sky-600 text-white text-sm font-bold px-10 py-3.5 rounded-[0.3125rem] transition-colors"
            >
              Contact Us
            </Link>
          </div>

          {/* Orta Satır: 5 Sütunlu Linkler ve İletişim Bilgileri */}
          <div className="w-full flex flex-col md:flex-row flex-wrap lg:flex-nowrap items-start justify-between gap-8">
            {footerColumns.map((col) => (
              <div key={col.title} className="flex flex-col gap-4 min-w-[8.75rem]">
                <h3 className="text-base font-bold text-white">{col.title}</h3>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((item) => (
                    <li key={item}>
                      <Link
                        to="/"
                        className="text-sm font-bold text-neutral-300 hover:text-sky-400 transition-colors"
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* 5. Sütun: Get In Touch */}
            <div className="flex flex-col gap-4">
              <h3 className="text-base font-bold text-white">Get In Touch</h3>
              <ul className="flex flex-col gap-3 text-sm font-bold text-neutral-300">
                <li className="flex items-center gap-2.5">
                  <Phone className="w-5 h-5 text-sky-400 shrink-0" />
                  <span>(480) 555-0103</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <MapPin className="w-6 h-6 text-sky-400 shrink-0" />
                  <span>4517 Washington Ave.</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-5 h-5 text-sky-400 shrink-0" />
                  <span>debra.holt@example.com</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Alt Satır: Telif Yazısı ve Sosyal Medya Görselleri */}
          <div className="w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
            <p className="text-sm font-bold text-neutral-300">
              Made With Love By Finland All Right Reserved
            </p>

            <div className="flex items-center gap-5">
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="hover:opacity-80 transition-opacity flex items-center justify-center"
                >
                  <img
                    src={social.icon}
                    alt={social.name}
                    className="w-6 h-6 object-contain select-none"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    );
  }

  // 2) SHOPPAGE ("/shop") VE DİĞER SAYFALAR İÇİN BEYAZ BANDAGE FOOTER
  return (
    <footer className="w-full max-w-[90rem] lg:min-h-[30.5rem] mx-auto bg-white font-sans flex flex-col justify-between">
      {/* Üst Satır: Bandage Logosu + Sosyal Medya İkonları */}
      <div className="w-full bg-white">
        <div className="w-full max-w-7xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-b border-[#E6E6E6]">
          <Link
            to="/"
            className="text-2xl font-bold text-[#252B42] tracking-tight"
          >
            Bandage
          </Link>

          <div className="flex items-center gap-5">
            {socialLinks.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                aria-label={social.name}
                className="hover:opacity-80 transition-opacity flex items-center justify-center"
              >
                <img
                  src={social.icon}
                  alt={social.name}
                  className="w-6 h-6 object-contain select-none"
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Orta Satır: 4 Link Sütunu + Get In Touch (Subscribe Input) */}
      <div className="w-full max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row flex-wrap lg:flex-nowrap items-start justify-between gap-8">
          {footerColumns.map((col) => (
            <div key={col.title} className="flex flex-col gap-3 min-w-[8.75rem]">
              <h3 className="text-base font-bold text-[#252B42] mb-2">
                {col.title}
              </h3>
              <ul className="flex flex-col gap-2.5">
                {col.links.map((item) => (
                  <li key={item}>
                    <Link
                      to="/"
                      className="text-sm font-bold text-[#737373] hover:text-[#252B42] transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* 5. Sütun: Get In Touch (Your Email + Subscribe) */}
          <div className="flex flex-col gap-3 w-full md:w-[20rem]">
            <h3 className="text-base font-bold text-[#252B42] mb-2">
              Get In Touch
            </h3>
            <form
              onSubmit={handleSubscribe}
              className="flex w-full h-[3.625rem] rounded-[0.3125rem] overflow-hidden border border-[#E6E6E6] bg-[#F9F9F9]"
            >
              <input
                type="email"
                placeholder="Your Email"
                aria-label="Your Email"
                className="flex-1 min-w-0 px-5 bg-transparent text-sm text-[#737373] placeholder-[#737373] focus:outline-none"
              />
              <button
                type="submit"
                className="px-6 bg-[#23A6F0] hover:bg-[#1b8fd4] text-white text-sm font-normal transition-colors cursor-pointer shrink-0"
              >
                Subscribe
              </button>
            </form>
            <p className="text-xs text-[#737373]">Lore imp sum dolor Amit</p>
          </div>
        </div>
      </div>

      {/* Alt Satır: Açık Gri Telif Çubuğu */}
      <div className="w-full bg-[#FAFAFA] py-6">
        <div className="w-full max-w-7xl mx-auto px-6">
          <p className="text-sm font-bold text-[#737373]">
            Made With Love By Finland All Right Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}