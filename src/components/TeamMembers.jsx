import y36 from "../assets/y36.png";
import y37 from "../assets/y37.png";
import y38 from "../assets/y38.png";
import y39 from "../assets/y39.png";
import y40 from "../assets/y40.png";
import y41 from "../assets/y41.png";
import y42 from "../assets/y42.png";
import y43 from "../assets/y43.png";
import y44 from "../assets/y44.png";

import social1 from "../assets/Vector.png";
import social2 from "../assets/Vector (1).png";
import social3 from "../assets/Vector (2).png";

const teamMembers = [
  { id: 1, username: "Username", profession: "Profession", image: y36 },
  { id: 2, username: "Username", profession: "Profession", image: y37 },
  { id: 3, username: "Username", profession: "Profession", image: y38 },
  { id: 4, username: "Username", profession: "Profession", image: y39 },
  { id: 5, username: "Username", profession: "Profession", image: y40 },
  { id: 6, username: "Username", profession: "Profession", image: y41 },
  { id: 7, username: "Username", profession: "Profession", image: y42 },
  { id: 8, username: "Username", profession: "Profession", image: y43 },
  { id: 9, username: "Username", profession: "Profession", image: y44 },
];

const memberSocials = [
  { id: 1, name: "Facebook", url: "https://facebook.com", icon: social1 },
  { id: 2, name: "Instagram", url: "https://instagram.com", icon: social2 },
  { id: 3, name: "Twitter", url: "https://twitter.com", icon: social3 },
];

export default function TeamMembers() {
  return (
    /* 1440x1759 px kapsayıcı: max-w-[90rem] (1440px) ve lg:min-h-[109.9375rem] (1759px) */
    <section className="w-full max-w-[90rem] mx-auto bg-white py-16 lg:py-28 lg:min-h-[109.9375rem] flex items-center">
      <div className="w-full max-w-[66rem] mx-auto px-6 flex flex-col items-center gap-16 lg:gap-24">
        
        {/* Üst Başlık */}
        <h2 className="text-4xl sm:text-[2.5rem] font-bold text-[#252B42] tracking-tight text-center">
          Meet Our Team
        </h2>

        {/* 3x3 Flexbox Ekip Kartları */}
        <div className="w-full flex flex-col sm:flex-row sm:flex-wrap justify-center gap-x-[1.875rem] gap-y-12 lg:gap-y-24">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="w-full sm:w-[calc(50%-0.9375rem)] lg:w-[calc(33.333%-1.25rem)] bg-white flex flex-col items-center"
            >
              {/* Üye Fotoğrafı */}
              <div className="w-full h-[14.5rem] overflow-hidden bg-[#FAFAFA]">
                <img
                  src={member.image}
                  alt={member.username}
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* İsim, Meslek ve Sosyal Medya İkonları */}
              <div className="p-7 flex flex-col items-center text-center gap-2.5">
                <h5 className="text-base font-bold text-[#252B42]">
                  {member.username}
                </h5>
                <h6 className="text-sm font-bold text-[#737373]">
                  {member.profession}
                </h6>

                <div className="flex items-center justify-center gap-5 pt-1">
                  {memberSocials.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.name}
                      className="hover:opacity-80 transition-opacity flex items-center justify-center"
                    >
                      <img
                        src={social.icon}
                        alt={social.name}
                        className="w-6 h-6 object-contain select-none"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}