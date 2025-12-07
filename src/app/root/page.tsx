
import { ProjectCard } from "@/entities/project/ui/ProjectCard";
import { useProjects } from "@/entities/project/model/useProjects";
import { Header } from "../features/widgets/Header/Header";
import { TechCube } from "../features/widgets/TechCube/TechCube";
import { Timeline } from "../features/widgets/Timeline/Timeline";
import { SkillRadar } from "@/entities/skill/SkillRadar";


export default function Home() {
  const { projects } = useProjects();

  return (
    <main className="min-h-screen">
      <Header />
      <TechCube />
      <Timeline />

      <section className="py-32 bg-black/30">
        <h2 className="text-center text-7xl mb-24 bg-gradient-to-r from-accent to-accent-dark bg-clip-text text-transparent font-black tracking-widest">
          ПРОЕКТЫ
        </h2>

        <div className="max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.slice(0, 6).map((repo) => (
              <div
                key={repo.id}
                className="w-full"
                style={{ maxWidth: "380px" }} // ЖЁСТКАЯ ШИРИНА — НЕ БОЛЬШЕ!
              >
                <ProjectCard {...repo} owner={repo.owner.login} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-40">
        <h2 className="text-center text-7xl mb-20 bg-gradient-to-r from-accent to-accent-dark bg-clip-text text-transparent font-black">
          НАВЫКИ
        </h2>
        {/* <div className="max-w-4xl mx-auto">
          <SkillRadar />
        </div> */}
      </section>
    </main>
  );
}