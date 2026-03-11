'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Project } from '@/data/projects';

interface ProjectCardProps {
  project: Project;
  index?: number;
  onClick?: () => void;
}

const aspectRatioMap = {
  default: 'aspect-[3/4]',
  tall: 'aspect-[2/3]',
  wide: 'aspect-[4/5]',
};

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index = 0, onClick }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // Unified aspect ratio
  const getAspectClass = () => 'aspect-[4/5]';

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { rootMargin: '100px', threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className={`transition-all duration-[1.2s] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      style={{ transitionDelay: `${(index % 6) * 120}ms` }}
    >
      <div
        onClick={onClick}
        className="block group relative overflow-hidden cursor-pointer"
      >
        {/* Image Container */}
        <div className="relative overflow-hidden bg-[#111111]">
          <div className={getAspectClass()}>
            {isVisible && (
              <Image
                src={project.thumbnail}
                alt={project.title}
                fill
                sizes="(max-width: 1024px) 50vw, 33vw"
                onLoad={() => setIsLoaded(true)}
                className={`object-cover transition-all duration-[1.4s] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-[1.05] ${isLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
              />
            )}

            {/* Placeholder */}
            {!isLoaded && (
              <div className="absolute inset-0 bg-[#111111]">
                <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent animate-pulse" />
              </div>
            )}
          </div>

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/0 opacity-0 group-hover:opacity-100 transition-all duration-700 ease-out" />

          {/* Hover Content */}
          <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-6 lg:p-7">
            <div className="transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-600 ease-out delay-75">
              <p className="text-[8px] md:text-[9px] lg:text-[10px] tracking-[0.3em] uppercase text-white/80 font-sans font-light mb-1.5 leading-none">
                {project.category}
              </p>
              <h3 className="font-serif text-base md:text-lg lg:text-xl text-white font-light tracking-[0.02em] leading-tight max-w-[90%]">
                {project.title}
              </h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
