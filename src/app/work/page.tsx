'use client';

import React, { useState, useRef, useEffect } from 'react';
import MasonryGrid from '@/components/MasonryGrid';
import { projects, categories, type Category, type Project } from '@/data/projects';
import ProjectModal from '@/components/ProjectModal';

export default function WorkPage() {
    const [activeFilter, setActiveFilter] = useState<'All' | Category>('All');
    const [filteredProjects, setFilteredProjects] = useState(projects);
    const [isHeaderVisible, setIsHeaderVisible] = useState(false);
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const headerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setIsHeaderVisible(true);
    }, []);

    useEffect(() => {
        if (activeFilter === 'All') {
            setFilteredProjects(projects);
        } else {
            setFilteredProjects(projects.filter(p => p.category === activeFilter));
        }
    }, [activeFilter]);

    const filters: ('All' | Category)[] = ['All', ...categories];

    const handleProjectClick = (project: Project) => {
        setSelectedProject(project);
        setIsModalOpen(true);
    };

    const handleProjectChange = (projectId: string) => {
        const nextProject = projects.find(p => p.id === projectId);
        if (nextProject) {
            setSelectedProject(nextProject);
        }
    };

    return (
        <div className="min-h-screen bg-[#0b0b0b]">
            {/* Header */}
            <div
                ref={headerRef}
                className={`pt-28 md:pt-36 pb-12 md:pb-16 px-6 md:px-10 lg:px-16 max-w-[1800px] mx-auto transition-all duration-1000 ${isHeaderVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                    }`}
            >
                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#eaeaea] font-light tracking-[0.05em] mb-10 md:mb-14">
                    Work
                </h1>

                {/* Filters */}
                <div className="flex flex-wrap gap-6 md:gap-8">
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`text-xs tracking-[0.2em] uppercase font-sans font-light transition-all duration-500 pb-1 border-b whitespace-nowrap ${activeFilter === filter
                                ? 'text-white border-white/40'
                                : 'text-[#9a9a9a] border-transparent hover:text-white hover:border-white/20'
                                }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </div>

            {/* Gallery Grid */}
            <div className="pb-20 md:pb-28">
                <MasonryGrid projects={filteredProjects} onProjectClick={handleProjectClick} />
            </div>

            {/* Project Modal */}
            {selectedProject && (
                <ProjectModal
                    project={selectedProject}
                    allProjects={projects}
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onProjectChange={handleProjectChange}
                />
            )}

            {/* Results Count */}
            <div className="text-center pb-16">
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#9a9a9a]/50 font-sans font-light">
                    {filteredProjects.length} {filteredProjects.length === 1 ? 'Project' : 'Projects'}
                </p>
            </div>
        </div>
    );
}
