export default function AboutContent() {
  return (
    <section className="w-full bg-white py-12 lg:py-16">
      <div className="w-full max-w-5xl mx-auto px-6 flex flex-col lg:flex-row items-center lg:items-center justify-between gap-8 lg:gap-16">
        {/* SOL SÜTUN: Kırmızı üst başlık ve ana başlık (Mobilde ortalı, masaüstünde sola hizalı) */}
        <div className="w-full lg:w-[24.625rem] flex flex-col items-center lg:items-start text-center lg:text-left">
          <p className="text-sm font-normal leading-5 tracking-[0.2px] text-[#E74040] mb-6">
            Problems trying
          </p>
          <h2 className="text-2xl font-bold leading-8 tracking-[0.1px] text-[#252B42]">
            Met minim Mollie non desert Alamo est sit cliquey dolor do met sent.
          </h2>
        </div>

        {/* SAĞ SÜTUN: Açıklama paragrafı (Mobilde ve masaüstünde sola hizalı) */}
        <div className="w-full lg:flex-1 max-w-[33rem]">
          <p className="text-sm font-normal leading-5 tracking-[0.2px] text-[#737373] text-left">
            Problems trying to resolve the conflict between the two major realms
            of Classical physics: Newtonian mechanics
          </p>
        </div>
      </div>
    </section>
  );
}