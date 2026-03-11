import React from 'react';
import ProjectCard from './ProjectCard';
import type { Project } from '@/data/projects';

interface MasonryGridProps {
  projects: Project[];
  onProjectClick?: (project: Project) => void;
}

const MasonryGrid: React.FC<MasonryGridProps> = ({ projects, onProjectClick }) => {
  return (
    <>
      {/* Mobile & Tablet: 2 columns */}
      <div className="grid lg:hidden grid-cols-2 gap-3 sm:gap-4 px-4 sm:px-6">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={i}
            onClick={() => onProjectClick?.(project)}
          />
        ))}
      </div>

      {/* Desktop: 5 columns (matching the requested design) */}
      <div className="hidden lg:grid grid-cols-5 gap-4 px-10 lg:px-16 max-w-[1800px] mx-auto">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={i}
            onClick={() => onProjectClick?.(project)}
          />
        ))}
      </div>
    </>
  );
};

export default MasonryGrid;
