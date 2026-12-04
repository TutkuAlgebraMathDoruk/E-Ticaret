import y30 from "../assets/y30.png";
import {
  TwitterIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
} from "./SocialIcons";

export default function ContactHero() {
  return (
    <section className="w-full max-w-[90rem] mx-auto bg-white lg:min-h-[49.5rem] flex items-center overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-6 py-12 lg:py-0 flex flex-col lg:flex-row items-center justify-between gap-12">
        
        {/* Sol Sütun: İletişim Bilgileri ve Sosyal Medya İkonları */}
        <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left gap-8">
          <h5 className="text-base font-bold text-[#252B42] tracking-wider uppercase">
            CONTACT US
          </h5>

          <h1 className="text-4xl sm:text-[3.625rem] font-bold text-[#252B42] leading-[1.2] tracking-tight max-w-[24rem]">
            Get in touch today!
          </h1>

          <p className="text-xl font-normal text-[#737373] leading-8 max-w-[23.5rem]">
            We know how large objects will act, but things on a small scale
          </p>

          <div className="flex flex-col gap-4 text-2xl font-bold text-[#252B42]">
            <p>Phone ; +451 215 215</p>
            <p>Fax : +451 215 215</p>
          </div>

          {/* Koyu Lacivert (#252B42) Sosyal Medya İkonları */}
          <div className="flex items-center gap-8 text-[#252B42] pt-1">
            <a
              href="#twitter"
              aria-label="Twitter"
              className="hover:text-[#23A6F0] transition-colors"
            >
              <TwitterIcon className="w-7 h-7" />
            </a>
            <a
              href="#facebook"
              aria-label="Facebook"
              className="hover:text-[#23A6F0] transition-colors"
            >
              <FacebookIcon className="w-7 h-7" />
            </a>
            <a
              href="#instagram"
              aria-label="Instagram"
              className="hover:text-[#23A6F0] transition-colors"
            >
              <InstagramIcon className="w-7 h-7" />
            </a>
            <a
              href="#linkedin"
              aria-label="LinkedIn"
              className="hover:text-[#23A6F0] transition-colors"
            >
              <LinkedinIcon className="w-7 h-7" />
            </a>
          </div>
        </div>

        {/* Sağ Sütun: y30.png Görseli */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
          <img
            src={y30}
            alt="Family shopping together"
            className="w-full max-w-[35.75rem] h-auto object-contain"
          />
        </div>

      </div>
    </section>
  );
}