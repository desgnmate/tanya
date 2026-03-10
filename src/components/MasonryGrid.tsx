import React from 'react';
import ProjectCard from './ProjectCard';
import type { Project } from '@/data/projects';

interface MasonryGridProps {
  projects: Project[];
  onProjectClick?: (project: Project) => void;
}

const MasonryGrid: React.FC<MasonryGridProps> = ({ projects, onProjectClick }) => {
  // Distribute projects into columns for true masonry effect
  const distributeToColumns = (items: Project[], numCols: number): Project[][] => {
    const columns: Project[][] = Array.from({ length: numCols }, () => []);
    items.forEach((item, i) => {
      columns[i % numCols].push(item);
    });
    return columns;
  };

  const columns1 = distributeToColumns(projects, 1);
  const columns2 = distributeToColumns(projects, 2);
  const columns3 = distributeToColumns(projects, 3);

  return (
    <>
      {/* Mobile: 1 column */}
      <div className="block sm:hidden px-4">
        <div className="space-y-4">
          {columns1[0]?.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onClick={() => onProjectClick?.(project)}
            />
          ))}
        </div>
      </div>

      {/* Tablet: 2 columns */}
      <div className="hidden sm:grid lg:hidden grid-cols-2 gap-4 px-6">
        {columns2.map((col, colIdx) => (
          <div key={colIdx} className="space-y-4">
            {col.map((project, rowIdx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={colIdx + rowIdx * 2}
                onClick={() => onProjectClick?.(project)}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Desktop: 3 columns (Grid for uniform look) */}
      <div className="hidden lg:grid grid-cols-3 gap-8 px-10 lg:px-16 max-w-[1800px] mx-auto">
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
