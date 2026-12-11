import AboutHero from "../components/AboutHero";
import AboutContent from "../components/AboutContent";
import AboutStats from "../components/AboutStats";
import AboutVideo from "../components/AboutVideo";
import AboutTeam from "../components/AboutTeam";
import AboutClients from "../components/AboutClients";
import AboutWorkWithUs from "../components/AboutWorkWithUs";

export default function AboutPage() {
  return (
    <div className="w-full flex flex-col">
      <AboutHero />
      <AboutContent />
      <AboutStats />
      <AboutVideo />
      <AboutTeam />
      <AboutClients />
      <AboutWorkWithUs />
    </div>
  );
}