import z3 from "../assets/z3.png";
import z4 from "../assets/z4.png";
import z5 from "../assets/z5.png";

const teamMembers = [
  { id: 1, image: z3, username: "Username", profession: "Profession" },
  { id: 2, image: z4, username: "Username", profession: "Profession" },
  { id: 3, image: z5, username: "Username", profession: "Profession" },
];

export default function AboutTeam() {
  return (
    <section className="w-full bg-white py-16 lg:py-28">
      <div className="w-full max-w-5xl mx-auto px-6 flex flex-col items-center">
        {/* Üst Başlık ve Açıklama */}
        <div className="max-w-md text-center mb-16 lg:mb-24">
          <h2 className="text-[2.5rem] font-bold leading-[3.125rem] tracking-[0.2px] text-[#252B42] mb-3">
            Meet Our Team
          </h2>
          <p className="text-sm font-normal leading-5 tracking-[0.2px] text-[#737373]">
            Problems trying to resolve the conflict between{" "}
            <br className="hidden sm:inline" />
            the two major realms of Classical physics: Newtonian mechanics
          </p>
        </div>

        {/* 3'lü Ekip Kartları (Mobile-first Flex) */}
        <div className="w-full flex flex-col md:flex-row items-center justify-center gap-8">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="w-full max-w-[19.75rem] bg-white flex flex-col items-center"
            >
              {/* Kart Görseli */}
              <div className="w-full h-[14.4375rem] overflow-hidden">
                <img
                  src={member.image}
                  alt={member.username}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Kart Alt Bilgileri ve Sosyal İkonlar */}
              <div className="w-full py-7 px-6 flex flex-col items-center text-center">
                <h3 className="text-base font-bold leading-6 tracking-[0.1px] text-[#252B42]">
                  {member.username}
                </h3>
                <p className="text-sm font-bold leading-6 tracking-[0.2px] text-[#737373] mt-2">
                  {member.profession}
                </p>

                <div className="flex items-center justify-center gap-5 mt-3 text-[#23A6F0]">
                  {/* Facebook SVG */}
                  <a
                    href="#facebook"
                    aria-label="Facebook"
                    className="hover:opacity-80 transition-opacity"
                  >
                    <svg
                      className="w-6 h-6 fill-current"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                    </svg>
                  </a>

                  {/* Instagram SVG */}
                  <a
                    href="#instagram"
                    aria-label="Instagram"
                    className="hover:opacity-80 transition-opacity"
                  >
                    <svg
                      className="w-6 h-6 fill-current"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>

                  {/* Twitter SVG */}
                  <a
                    href="#twitter"
                    aria-label="Twitter"
                    className="hover:opacity-80 transition-opacity"
                  >
                    <svg
                      className="w-6 h-6 fill-current"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}