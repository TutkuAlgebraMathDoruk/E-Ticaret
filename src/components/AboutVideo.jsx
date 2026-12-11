import { Play } from "lucide-react";
import z2 from "../assets/z2.png";

export default function AboutVideo() {
  return (
    <section className="w-full bg-white py-12 lg:py-24">
      <div className="w-full max-w-5xl mx-auto px-6">
        <div className="relative w-full h-[19.75rem] sm:h-[26rem] lg:h-[33.75rem] rounded-[1.25rem] overflow-hidden">
          <img
            src={z2}
            alt="Company Video Preview"
            className="w-full h-full object-cover"
          />

          {/* Mavi Yuvarlak Video Oynat Butonu */}
          <button
            type="button"
            aria-label="Play Video"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 sm:w-[5.8125rem] sm:h-[5.8125rem] rounded-full bg-[#23A6F0] hover:bg-[#1b8fd4] hover:scale-105 transition-all flex items-center justify-center text-white shadow-lg cursor-pointer"
          >
            <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-current ml-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}