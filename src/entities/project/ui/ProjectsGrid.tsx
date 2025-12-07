// src/entities/project/ui/ProjectsGrid.tsx
'use client';

import { useState } from 'react';
import { ProjectCard } from './ProjectCard';
import { useProjects } from '../model/useProjects';

export function ProjectsGrid() {
  const { projects, loading } = useProjects();
  const [filter, setFilter] = useState('Все');

  const filtered = filter === 'Все'
    ? projects
    : projects.filter(p => p.language === filter);

  if (loading) return <div className="text-center py-40 text-4xl text-accent">LOADING...</div>;

  return (
    <div className="w-full">
     

      {/* ЖЁСТКАЯ СЕТКА 3×2 — БЕЗ ВСЯКИХ УСЛОВИЙ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto px-6">
        {filtered.slice(0, 6).map((repo) => (
          <div
            key={repo.id}
            className="opacity-100 transition-all duration-700 hover:-translate-y-4"
          >
            <ProjectCard {...repo} owner={repo.owner.login} />
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-40 text-3xl text-accent/50">
          Ничего не найдено по фильтру «{filter}»
        </div>
      )}
    </div>
  );
}