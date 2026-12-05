import TeamHero from "../components/TeamHero";
import TeamGallery from "../components/TeamGallery";
import TeamMembers from "../components/TeamMembers";
import TeamCta from "../components/TeamCta";

export default function TeamPage() {
  return (
    <div className="w-full bg-white">
      <TeamHero />
      <TeamGallery />
      <TeamMembers />
      <TeamCta />
    </div>
  );
}