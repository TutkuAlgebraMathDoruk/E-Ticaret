import z6 from "../assets/z6.png";

export default function AboutWorkWithUs() {
  return (
    <section className="w-full bg-[#2A7CC7] flex flex-col lg:flex-row lg:min-h-[39.75rem]">
      {/* SOL SÜTUN: Mavi zemin üzerindeki metinler ve çerçeveli buton */}
      <div className="w-full lg:w-[59%] flex items-center justify-center lg:justify-end px-6 py-24 lg:py-16 lg:pr-24 xl:pr-36">
        <div className="w-full max-w-[27.5rem] flex flex-col items-center lg:items-start text-center lg:text-left text-white">
          <span className="text-base font-bold leading-6 tracking-[0.1px] uppercase mb-6">
            WORK WITH US
          </span>

          <h2 className="text-[2.5rem] font-bold leading-[3.125rem] tracking-[0.2px] mb-6">
            Now Let’s grow Yours
          </h2>

          <p className="text-sm font-normal leading-5 tracking-[0.2px] text-white/90 mb-8">
            The gradual accumulation of information about atomic and small-scale
            behavior during the first quarter of the 20th
          </p>

          <button
            type="button"
            className="px-10 py-3.5 border border-[#FAFAFA] text-[#FAFAFA] hover:bg-white hover:text-[#2A7CC7] text-sm font-bold leading-[1.375rem] tracking-[0.2px] rounded-[0.3125rem] transition-colors cursor-pointer"
          >
            Button
          </button>
        </div>
      </div>

      {/* SAĞ SÜTUN: z6.png görseli (Figma mobil şablonuna uygun olarak masaüstünde görünür) */}
      <div className="hidden lg:block lg:w-[41%] relative overflow-hidden">
        <img
          src={z6}
          alt="Work With Us Model"
          className="w-full h-full object-cover object-top"
        />
      </div>
    </section>
  );
}