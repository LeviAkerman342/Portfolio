import { ProjectsGrid } from "@/entities/project/ui/ProjectsGrid";

export function ProjectsSection() {
  return (
    <section id="projects" className="py-32">
      <h2 className="text-center text-6xl mb-20 bg-gradient-to-r from-accent to-accent-dark bg-clip-text text-transparent font-black">
        ПРОЕКТЫ
      </h2>
      <ProjectsGrid />
    </section>
  );
}