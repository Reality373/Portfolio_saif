import Header from '@/components/Header';
import StudioHero from '@/components/StudioHero';
import SkillsSection from '@/components/SkillsSection';
import StoriesSection from '@/components/StoriesSection';
import InteractiveDemos from '@/components/InteractiveDemos';
import ProjectsSection from '@/components/ProjectsSection';
import Footer from '@/components/Footer';
import CommandPalette from '@/components/CommandPalette';
import SceneryToggle from '@/components/scene/SceneryToggle';
import World from '@/components/scene/World';

export default function Home() {
  return (
    <main className="storybook-page bg-ink-950 min-h-screen relative">
      <a className="studio-skip" href="#projects">Skip to selected work</a>
      <World />
      <SceneryToggle />
      <div className="studio-navigation"><Header /></div>
      <StudioHero />
      <ProjectsSection />
      <InteractiveDemos />
      <SkillsSection />
      <StoriesSection />
      <Footer />
      <CommandPalette />
    </main>
  );
}
