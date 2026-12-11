import z1 from "../assets/z1.png";

export default function AboutHero() {
  return (
    <section className="w-full bg-white overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-6 pt-10 pb-12 lg:py-16 flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* SOL SÜTUN: Metinler ve Buton (Mobilde ortalı, masaüstünde sola hizalı) */}
        <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left z-10">
          <span className="hidden lg:inline-block text-base font-bold tracking-[0.1px] text-[#252B42] uppercase mb-9">
            ABOUT COMPANY
          </span>

          <h1 className="text-[2.5rem] lg:text-[3.625rem] font-bold leading-[3.125rem] lg:leading-[5rem] tracking-[0.2px] text-[#252B42] mb-9">
            ABOUT US
          </h1>

          <p className="text-xl font-normal leading-[1.875rem] tracking-[0.2px] text-[#737373] max-w-[23.5rem] mb-9">
            We know how large objects will act, but things on a small scale
          </p>

          <button
            type="button"
            className="px-10 py-4 bg-[#23A6F0] hover:bg-[#1b8fd4] text-white text-sm font-bold leading-[1.375rem] tracking-[0.2px] rounded-[0.3125rem] transition-colors cursor-pointer"
          >
            Get Quote Now
          </button>
        </div>

        {/* SAĞ SÜTUN: Görsel ve Dekoratif Pembe/Mor Daireler */}
        <div className="w-full lg:w-1/2 relative flex items-center justify-center">
          {/* EĞER z1.png İÇİNDE PEMBE DAİRELER ZATEN VARSA AŞAĞIDAKİ 5 SATIRI SİLEBİLİRSİN */}
          <div className="absolute w-[18rem] h-[18rem] sm:w-[28rem] sm:h-[28rem] lg:w-[30.25rem] lg:h-[30.25rem] rounded-full bg-[#FFE9EA] -z-0" />
          <div className="hidden sm:block absolute -top-4 left-4 lg:left-6 w-[4.8125rem] h-[4.8125rem] rounded-full bg-[#FFE9EA]" />
          <div className="hidden sm:block absolute bottom-16 left-2 lg:left-4 w-3.5 h-3.5 rounded-full bg-[#977DF4]" />
          <div className="hidden sm:block absolute top-28 right-4 lg:right-6 w-3.5 h-3.5 rounded-full bg-[#977DF4]" />
          <div className="hidden sm:block absolute top-1/2 right-2 lg:right-4 w-[1.875rem] h-[1.875rem] rounded-full bg-[#FFE9EA]" />

          <img
            src={z1}
            alt="About Us Shopping Woman"
            className="relative z-10 w-full max-w-[24rem] sm:max-w-[32rem] lg:max-w-[35.6875rem] h-auto object-contain"
          />
        </div>
      </div>
    </section>
  );
}