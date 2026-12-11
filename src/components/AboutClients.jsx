import BrandLogos from "./BrandLogos";

export default function AboutClients() {
  return (
    <section className="w-full bg-[#FAFAFA] pt-16 lg:pt-20">
      <div className="w-full max-w-5xl mx-auto px-6 flex flex-col items-center text-center">
        <h2 className="text-[2.5rem] font-bold leading-[3.125rem] tracking-[0.2px] text-[#252B42] mb-7">
          Big Companies Are Here
        </h2>
        <p className="text-sm font-normal leading-5 tracking-[0.2px] text-[#737373] max-w-[34.1875rem]">
          Problems trying to resolve the conflict between{" "}
          <br className="hidden sm:inline" />
          the two major realms of Classical physics: Newtonian mechanics
        </p>
      </div>

      {/* Projede zaten mevcut olan 6'lı marka logoları bileşeni */}
      <BrandLogos />
    </section>
  );
}