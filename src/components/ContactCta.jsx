export default function ContactCta() {
  return (
    /* 1440x348 px kapsayıcı: max-w-[90rem] (1440px) ve lg:min-h-[21.75rem] (348px) */
    <section className="w-full max-w-[90rem] mx-auto bg-white py-16 lg:py-0 lg:min-h-[21.75rem] flex items-center justify-center">
      <div className="w-full max-w-6xl mx-auto px-6 flex flex-col items-center text-center gap-4">
        
        {/* Kıvrımlı Mavi Aşağı Ok İkonu */}
        <svg
          className="w-16 h-16 text-[#23A6F0] -mt-4 mb-1"
          viewBox="0 0 72 72"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 12 C 42 12, 50 28, 50 54" />
          <polyline points="38 44 50 56 62 44" />
        </svg>

        <h6 className="text-base font-bold text-[#252B42] tracking-wide">
          WE Can&apos;t WAIT TO MEET YOU
        </h6>

        <h2 className="text-5xl sm:text-[3.625rem] font-bold text-[#252B42] leading-tight tracking-tight">
          Let’s Talk
        </h2>

        <button
          type="button"
          className="mt-2 px-10 py-4 bg-[#23A6F0] hover:bg-[#1b8fd4] text-white text-sm font-bold rounded-[0.3125rem] transition-colors cursor-pointer"
        >
          Try it free now
        </button>

      </div>
    </section>
  );
}