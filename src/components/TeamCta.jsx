import {
  TwitterIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
} from "./SocialIcons";

export default function TeamCta() {
  return (
    /* 1440x442 px kapsayıcı: max-w-[90rem] (1440px) ve lg:min-h-[27.625rem] (442px) */
    <section className="w-full max-w-[90rem] mx-auto bg-white py-16 lg:py-20 lg:min-h-[27.625rem] flex items-center justify-center">
      <div className="w-full max-w-6xl mx-auto px-6 flex flex-col items-center text-center gap-7">
        
        <h2 className="text-3xl sm:text-[2.5rem] font-bold text-[#252B42] leading-tight tracking-tight">
          Start your 14 days free trial
        </h2>

        <p className="text-sm font-normal text-[#737373] leading-5 max-w-[26rem]">
          Met minim Mollie non desert Alamo est sit cliquey dolor do met sent.
          RELIT official consequent.
        </p>

        <button
          type="button"
          className="px-10 py-4 bg-[#23A6F0] hover:bg-[#1b8fd4] text-white text-sm font-bold rounded-[0.3125rem] transition-colors cursor-pointer"
        >
          Try it free now
        </button>

        {/* Orijinal Marka Renkleriyle Sosyal Medya İkonları */}
        <div className="flex items-center justify-center gap-8 pt-1">
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Twitter"
            className="text-[#55ACEE] hover:opacity-80 transition-opacity"
          >
            <TwitterIcon className="w-7 h-7" />
          </a>

          <a
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className="text-[#395185] hover:opacity-80 transition-opacity"
          >
            <FacebookIcon className="w-7 h-7" />
          </a>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="text-[#000000] hover:opacity-80 transition-opacity"
          >
            <InstagramIcon className="w-7 h-7" />
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-[#0A66C2] hover:opacity-80 transition-opacity"
          >
            <LinkedinIcon className="w-7 h-7" />
          </a>
        </div>

      </div>
    </section>
  );
}