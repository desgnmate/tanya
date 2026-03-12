'use client';

import React, { useState, useEffect, useRef } from 'react';
import MasonryGrid from '@/components/MasonryGrid';
import { projects, categories, type Category, type Project } from '@/data/projects';
import ProjectModal from '@/components/ProjectModal';
import { cn } from '@/lib/utils';
import { ChevronDown } from 'lucide-react';

export default function HomePage() {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeFilter, setActiveFilter] = useState<'ALL' | Category>('ALL');
    const [filteredProjects, setFilteredProjects] = useState(projects);
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (activeFilter === 'ALL') {
            setFilteredProjects(projects);
        } else {
            setFilteredProjects(projects.filter(p => p.category === activeFilter));
        }
    }, [activeFilter]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsFilterOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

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

    const currentFilters: ('ALL' | Category)[] = ['ALL', ...categories];

    return (
        <div className="min-h-screen bg-[#0b0b0b] text-[#eaeaea]">
            {/* Selection Header */}
            <div className="pt-32 md:pt-35 px-6 md:px-10 lg:px-16 max-w-[1800px] mx-auto mb-8 pb-4 border-b border-white/[0.06]">
                <div className="flex flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3 shrink-0">
                        <span className="w-1 h-1 bg-white/40 rounded-full" />
                        <h2 className="text-[11px] tracking-[0.35em] uppercase font-sans font-light text-white/70">
                            Selected Works
                        </h2>
                        <span className="text-[10px] font-sans font-light text-white/30">
                            {filteredProjects.length}
                        </span>
                    </div>

                    {/* Desktop Tabs */}
                    <div className="hidden md:flex flex-wrap gap-x-8 gap-y-3">
                        {currentFilters.map((filter) => (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={cn(
                                    "text-[10px] tracking-[0.2em] uppercase font-sans transition-all duration-300 whitespace-nowrap",
                                    activeFilter === filter ? "text-white opacity-100" : "text-[#9a9a9a] opacity-40 hover:opacity-100"
                                )}
                            >
                                {filter}
                                {activeFilter === filter && (
                                    <span className="absolute -bottom-3 left-0 right-0 h-[1px] bg-white/40" />
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Mobile Filter Dropdown */}
                    <div className="md:hidden relative flex-1 flex justify-end min-w-0" ref={dropdownRef}>
                        <button
                            onClick={() => setIsFilterOpen(!isFilterOpen)}
                            className="flex items-center gap-1.5 text-[10px] tracking-[0.2em] uppercase font-sans bg-white/[0.03] px-4 py-2 rounded-full border border-white/10 max-w-[150px] sm:max-w-[200px]"
                        >
                            <span className="shrink-0 text-[#9a9a9a]">FILTER:</span>
                            <span className="text-white opacity-100 truncate inline-block">{activeFilter}</span>
                            <ChevronDown className={cn("w-3 h-3 shrink-0 transition-transform duration-300 ml-1", isFilterOpen && "rotate-180")} />
                        </button>

                        {isFilterOpen && (
                            <div className="absolute top-full right-0 mt-2 bg-[#0f0f0f] border border-white/[0.08] rounded-sm shadow-2xl shadow-black/40 z-50 min-w-[180px] py-1 overflow-hidden">
                                {currentFilters.map((filter) => (
                                    <button
                                        key={filter}
                                        onClick={() => {
                                            setActiveFilter(filter);
                                            setIsFilterOpen(false);
                                        }}
                                        className={cn(
                                            "w-full text-left px-5 py-3 text-[10px] tracking-[0.15em] uppercase font-sans transition-colors whitespace-nowrap",
                                            activeFilter === filter ? "bg-white text-black font-medium" : "text-[#9a9a9a] hover:bg-white/5"
                                        )}
                                    >
                                        {filter}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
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

        </div>
    );
}
