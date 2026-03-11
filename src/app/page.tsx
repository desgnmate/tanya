'use client';

import React, { useState, useEffect } from 'react';
import MasonryGrid from '@/components/MasonryGrid';
import InstagramSection from '@/components/InstagramSection';
import { projects, categories, type Category, type Project } from '@/data/projects';
import ProjectModal from '@/components/ProjectModal';
import { cn } from '@/lib/utils';

export default function HomePage() {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [view, setView] = useState<'works' | 'services'>('works');
    const [activeFilter, setActiveFilter] = useState<'All' | Category>('All');
    const [filteredProjects, setFilteredProjects] = useState(projects);

    const workCategories: Category[] = ['Editorial', 'Beauty', 'Fashion', 'Portrait', 'Campaign'];
    const serviceCategories: Category[] = ['Creative Direction', 'Ecommerce', 'Campaign', 'Editorial', 'Runway', 'Event Dressing'];

    useEffect(() => {
        // Reset filter when switching views
        setActiveFilter('All');
    }, [view]);

    useEffect(() => {
        let baseProjects = projects;

        // If in services view and a specific filter is NOT selected, 
        // we might want to only show projects that fall into service categories
        if (view === 'services' && activeFilter === 'All') {
            baseProjects = projects.filter(p => serviceCategories.includes(p.category));
        } else if (view === 'works' && activeFilter === 'All') {
            baseProjects = projects.filter(p => workCategories.includes(p.category));
        }

        if (activeFilter === 'All') {
            setFilteredProjects(baseProjects);
        } else {
            setFilteredProjects(projects.filter(p => p.category === activeFilter));
        }
    }, [activeFilter, view]);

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

    const currentFilters: ('All' | Category)[] = ['All', ...(view === 'works' ? workCategories : serviceCategories)];

    return (
        <div className="min-h-screen bg-[#0b0b0b] text-[#eaeaea]">
            {/* Minimalist Hero Section */}
            <header className="pt-32 md:pt-48 pb-20 px-6 md:px-10 lg:px-16 max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20">
                <div className="flex flex-col gap-6">
                    <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl tracking-[-0.02em] font-light leading-[0.9]">
                        Genesis <span className="align-top text-3xl md:text-4xl">©</span>
                    </h1>
                    <p className="text-xs uppercase tracking-[0.3em] font-sans font-light opacity-60">
                        Creative Studio
                    </p>
                </div>

                <div className="flex flex-col justify-end gap-10 md:items-end md:text-right">
                    <p className="max-w-md text-sm md:text-base font-sans font-light leading-relaxed text-[#9a9a9a]">
                        THE STYLIST GENESIS is a premier fashion styling house dedicated to elevated visual storytelling. Based in the Philippines, Genesis specializes in high-fashion editorials, commercial styling, and creative direction that challenges the boundaries of contemporary aesthetic.
                    </p>
                    <div className="flex gap-8 text-[10px] tracking-[0.3em] uppercase font-sans font-medium opacity-60">
                        <a href="https://linkedin.com" target="_blank" className="hover:opacity-100 transition-opacity">Linkedin</a>
                        <a href="https://instagram.com" target="_blank" className="hover:opacity-100 transition-opacity">Instagram</a>
                    </div>
                </div>
            </header>

            {/* Selection Header */}
            <div className="px-6 md:px-10 lg:px-16 max-w-[1800px] mx-auto flex flex-col md:flex-row items-baseline justify-between mb-8 pb-4 border-b border-white/[0.05]">
                <div className="flex items-center gap-10">
                    <button
                        onClick={() => setView('works')}
                        className={cn(
                            "flex items-center gap-2 transition-all duration-300",
                            view === 'works' ? "opacity-100" : "opacity-30 hover:opacity-100"
                        )}
                    >
                        <h2 className="text-xs tracking-[0.3em] uppercase font-sans font-light">
                            Selected Works
                        </h2>
                        {view === 'works' && (
                            <span className="text-[9px] opacity-40 translate-y-[-4px]">
                                ({filteredProjects.length})
                            </span>
                        )}
                    </button>

                    <button
                        onClick={() => setView('services')}
                        className={cn(
                            "flex items-center gap-2 transition-all duration-300",
                            view === 'services' ? "opacity-100" : "opacity-30 hover:opacity-100"
                        )}
                    >
                        <h2 className="text-xs tracking-[0.3em] uppercase font-sans font-light">
                            Services
                        </h2>
                        {view === 'services' && (
                            <span className="text-[9px] opacity-40 translate-y-[-4px]">
                                ({filteredProjects.length})
                            </span>
                        )}
                    </button>
                </div>

                <div className="flex flex-wrap gap-x-6 gap-y-3 mt-6 md:mt-0">
                    {currentFilters.map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={cn(
                                "text-[10px] tracking-[0.2em] uppercase font-sans transition-all duration-300",
                                activeFilter === filter ? "text-white opacity-100" : "text-[#9a9a9a] opacity-40 hover:opacity-100"
                            )}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </div>

            {/* Gallery Grid */}
            <div className="pb-28">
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

            {/* Instagram Section */}
            <InstagramSection />
        </div>
    );
}
