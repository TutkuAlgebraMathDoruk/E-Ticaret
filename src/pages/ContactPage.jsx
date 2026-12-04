import ContactHero from "../components/ContactHero";
import ContactOffice from "../components/ContactOffice";
import ContactCta from "../components/ContactCta";

export default function ContactPage() {
  return (
    <div className="w-full bg-white">
      <ContactHero />
      <ContactOffice />
      <ContactCta />
    </div>
  );
}