import y31 from "../assets/y31.png";
import y32 from "../assets/y32.png";
import y33 from "../assets/y33.png";
import y34 from "../assets/y34.png";
import y35 from "../assets/y35.png";

const rightGalleryImages = [
  { id: 1, src: y32, alt: "Team gallery item 2" },
  { id: 2, src: y33, alt: "Team gallery item 3" },
  { id: 3, src: y34, alt: "Team gallery item 4" },
  { id: 4, src: y35, alt: "Team gallery item 5" },
];

export default function TeamGallery() {
  return (
    /* 1440x530 px kapsayıcı: max-w-[90rem] (1440px) ve lg:h-[33.125rem] (530px) */
    <section className="w-full max-w-[90rem] mx-auto bg-white lg:h-[33.125rem]">
      <div className="w-full h-full flex flex-col lg:flex-row gap-2.5">
        
        {/* Sol Sütun: Büyük Tek Görsel (y31) */}
        <div className="w-full lg:w-1/2 h-[22rem] sm:h-[28rem] lg:h-full overflow-hidden">
          <img
            src={y31}
            alt="Team featured fashion"
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* Sağ Sütun: 2x2 Küçük Görseller (y32 - y35) */}
        <div className="w-full lg:w-1/2 h-full flex flex-wrap gap-2.5">
          {rightGalleryImages.map((item) => (
            <div
              key={item.id}
              className="w-[calc(50%-0.3125rem)] h-[12.5rem] sm:h-[16rem] lg:h-[calc(50%-0.3125rem)] overflow-hidden"
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover object-top"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}