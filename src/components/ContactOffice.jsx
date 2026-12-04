import { Phone, MapPin, Mail } from "lucide-react";

const officeCards = [
  {
    id: 1,
    icon: Phone,
    emails: ["georgia.young@example.com", "georgia.young@ple.com"],
    dark: false,
  },
  {
    id: 2,
    icon: MapPin,
    emails: ["georgia.young@example.com", "georgia.young@ple.com"],
    dark: true,
  },
  {
    id: 3,
    icon: Mail,
    emails: ["georgia.young@example.com", "georgia.young@ple.com"],
    dark: false,
  },
];

export default function ContactOffice() {
  return (
    /* 1440x814 px kapsayıcı: max-w-[90rem] (1440px) ve lg:min-h-[50.875rem] (814px) */
    <section className="w-full max-w-[90rem] mx-auto bg-white py-16 lg:py-24 lg:min-h-[50.875rem] flex items-center">
      <div className="w-full max-w-6xl mx-auto px-6 flex flex-col items-center gap-16">
        
        {/* Üst Başlık Alanı */}
        <div className="flex flex-col items-center text-center gap-3 max-w-[38rem]">
          <h6 className="text-sm font-bold text-[#252B42] tracking-wider uppercase">
            VISIT OUR OFFICE
          </h6>
          <h2 className="text-3xl sm:text-[2.5rem] font-bold text-[#252B42] leading-tight">
            We help small businesses <br className="hidden sm:block" />
            with big ideas
          </h2>
        </div>

        {/* 3'lü Kart Yapısı (Ortadaki Kart Koyu Lacivert ve Daha Uzun) */}
        <div className="w-full flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-0">
          {officeCards.map((card) => {
            const IconComponent = card.icon;
            return (
              <div
                key={card.id}
                className={`w-full max-w-[20.5rem] flex flex-col items-center text-center gap-4 px-10 transition-all ${
                  card.dark
                    ? "bg-[#252B42] text-white py-20"
                    : "bg-white text-[#252B42] py-12"
                }`}
              >
                <IconComponent className="w-16 h-16 text-[#23A6F0] stroke-[1.75] mb-1" />

                <div className="flex flex-col gap-1 text-sm font-bold">
                  {card.emails.map((email) => (
                    <p key={email}>{email}</p>
                  ))}
                </div>

                <h5 className="text-base font-bold mt-1">Get Support</h5>

                <button
                  type="button"
                  className="mt-1 px-9 py-3.5 rounded-full border border-[#23A6F0] text-[#23A6F0] text-sm font-bold hover:bg-[#23A6F0] hover:text-white transition-colors cursor-pointer"
                >
                  Submit Request
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}