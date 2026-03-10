import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import ProjectCard from './ProjectCard';
import type { Project } from '@/data/projects';

interface MasonryGridProps {
  projects: Project[];
  onProjectClick?: (project: Project) => void;
}

const MasonryGrid: React.FC<MasonryGridProps> = ({ projects, onProjectClick }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
    dragFree: false
  });
  const [scrollProgress, setScrollProgress] = React.useState(0);

  const onScroll = React.useCallback((emblaApi: any) => {
    const progress = Math.max(0, Math.min(1, emblaApi.scrollProgress()));
    setScrollProgress(progress * 100);
  }, []);

  React.useEffect(() => {
    if (!emblaApi) return;
    onScroll(emblaApi);
    emblaApi.on('reInit', onScroll);
    emblaApi.on('scroll', onScroll);
  }, [emblaApi, onScroll]);

  // Distribute projects into columns for true masonry effect
  const distributeToColumns = (items: Project[], numCols: number): Project[][] => {
    const columns: Project[][] = Array.from({ length: numCols }, () => []);
    items.forEach((item, i) => {
      columns[i % numCols].push(item);
    });
    return columns;
  };

  const columns2 = distributeToColumns(projects, 2);

  return (
    <>
      {/* Mobile: Horizontal Slider */}
      <div className="block sm:hidden">
        <div className="overflow-hidden px-4" ref={emblaRef}>
          <div className="flex gap-4">
            {projects.map((project, i) => (
              <div key={project.id} className="flex-[0_0_85%] min-w-0">
                <ProjectCard
                  project={project}
                  index={i}
                  onClick={() => onProjectClick?.(project)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Indicator (Progress Bar) */}
        <div className="mt-8 px-4 flex justify-center">
          <div className="w-32 h-[1px] bg-white/10 relative overflow-hidden">
            <div
              className="absolute top-0 left-0 h-full bg-white/60 transition-transform duration-150 ease-out"
              style={{
                width: '100%',
                transform: `translateX(${scrollProgress - 100}%)`
              }}
            />
          </div>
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
