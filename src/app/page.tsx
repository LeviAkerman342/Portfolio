import { CustomCursor } from '../app/features/cursor/CustomCursor';
import { LoadingScanner } from './features/scanner/LoadingScanner';
import { CyberPlayer } from './features/player/CyberPlayer';
import { ThemeToggle } from './features/theme/ThemeToggle';
import { Header } from './features/widgets/Header/Header';
import { TechCube } from './features/widgets/TechCube/TechCube';
import { Timeline } from './features/widgets/Timeline/Timeline';
import { ProjectsSection } from './features/widgets/ProjectsSection/ProjectsSection';
import { SkillRadar } from '@/entities/skill/SkillRadar';
import { Orb } from './shared/ui/Orb';

export default function Home() {
  return (
    <>
      <LoadingScanner />
      <CustomCursor />
      <Orb size="500px" top="5%" left="5%" />
      <Orb size="700px" bottom="5%" right="5%" delay={-12} />
      <ThemeToggle />
      <CyberPlayer />

      <main className="relative">
        <Header />
        <TechCube />
        <Timeline />
        <ProjectsSection />
        
        {/* <section id="skills" className="py-32">
          <h2 className="text-6xl text-center mb-20 bg-gradient-to-r from-accent to-accent-dark bg-clip-text text-transparent">Навыки</h2>
          <SkillRadar />
        </section> */}
      </main>
    </>
  );
}