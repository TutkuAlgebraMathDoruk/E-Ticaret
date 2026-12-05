import p1 from "../assets/P-1.png";
import p2 from "../assets/P-2.png";
import p3 from "../assets/P-3.png";
import p4 from "../assets/P-4.png";
import p5 from "../assets/P-5.png";
import p6 from "../assets/P-6.png";

const logos = [
  { id: 1, src: p1, name: "Hooli" },
  { id: 2, src: p2, name: "Lyft" },
  { id: 3, src: p3, name: "Pied Piper Hat" },
  { id: 4, src: p4, name: "Stripe" },
  { id: 5, src: p5, name: "AWS" },
  { id: 6, src: p6, name: "Reddit" },
];

export default function BrandLogos() {
  return (
    <section className="w-full bg-[#FAFAFA]">
      <div className="w-full max-w-[90rem] mx-auto md:h-[10.9375rem] py-12 md:py-0 flex items-center">
        <div className="w-full max-w-[65.625rem] mx-auto px-6 flex flex-col sm:flex-row flex-wrap items-center justify-between gap-12 sm:gap-8">
          {logos.map((logo) => (
            <div key={logo.id} className="flex items-center justify-center">
              <img
                src={logo.src}
                alt={logo.name}
                className="h-9 md:h-12 w-auto object-contain grayscale opacity-75 hover:opacity-100 transition-opacity"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}