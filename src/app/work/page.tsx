'use client';

import React, { useState, useRef, useEffect } from 'react';
import MasonryGrid from '@/components/MasonryGrid';
import { projects, categories, type Category, type Project } from '@/data/projects';
import ProjectModal from '@/components/ProjectModal';

const workCategories = categories.filter(c => c !== 'Fur project');
const workProjects = projects.filter(p => p.category !== 'Fur project' && p.id !== 'portraits-womanhood');

export default function WorkPage() {
    const [activeFilter, setActiveFilter] = useState<'All' | Category>('All');
    const [filteredProjects, setFilteredProjects] = useState(workProjects);
    const [isHeaderVisible, setIsHeaderVisible] = useState(false);
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const headerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setIsHeaderVisible(true);
    }, []);

    useEffect(() => {
        if (activeFilter === 'All') {
            setFilteredProjects(workProjects);
        } else {
            setFilteredProjects(workProjects.filter(p => p.category === activeFilter));
        }
    }, [activeFilter]);

    const filters: ('All' | Category)[] = ['All', ...workCategories];

    const handleProjectClick = (project: Project) => {
        setSelectedProject(project);
        setIsModalOpen(true);
    };

    const handleProjectChange = (projectId: string) => {
        const nextProject = workProjects.find(p => p.id === projectId);
        if (nextProject) {
            setSelectedProject(nextProject);
        }
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <div
                ref={headerRef}
                className={`pt-28 md:pt-36 pb-12 md:pb-16 px-6 md:px-10 lg:px-16 max-w-[1800px] mx-auto transition-all duration-1000 ${isHeaderVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                    }`}
            >
                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground font-medium tracking-[0.05em] mb-10 md:mb-14">
                    Work
                </h1>

                {/* Filters */}
                <div className="flex flex-wrap gap-6 md:gap-8">
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`text-[11px] tracking-[0.2em] uppercase font-sans font-medium transition-all duration-500 pb-1 border-b whitespace-nowrap ${activeFilter === filter
                                ? 'text-foreground border-foreground'
                                : 'text-foreground/60 border-transparent hover:text-foreground hover:border-foreground/20'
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
                    allProjects={workProjects}
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onProjectChange={handleProjectChange}
                />
            )}

            {/* Results Count */}
            <div className="text-center pb-16">
                <p className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground/50 font-sans font-light">
                    {filteredProjects.length} {filteredProjects.length === 1 ? 'Project' : 'Projects'}
                </p>
            </div>
        </div>
    );
}
