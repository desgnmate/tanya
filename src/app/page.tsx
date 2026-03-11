'use client';

import React, { useState, useEffect, useRef } from 'react';
import MasonryGrid from '@/components/MasonryGrid';
import InstagramSection from '@/components/InstagramSection';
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
            <div className="pt-32 md:pt-35 px-6 md:px-10 lg:px-16 max-w-[1800px] mx-auto flex flex-row items-center justify-between mb-8 pb-4 border-b border-white/[0.05] relative gap-4">
                <div className="flex items-center gap-2 shrink-0">
                    <h2 className="text-xs tracking-[0.3em] uppercase font-sans font-light whitespace-nowrap">
                        Selected Works
                    </h2>
                    <span className="text-[9px] opacity-40 translate-y-[-4px]">
                        ({filteredProjects.length})
                    </span>
                </div>

                {/* Mobile Filter Button */}
                <div className="md:hidden relative flex-1 flex justify-end min-w-0" ref={dropdownRef}>
                    <button
                        onClick={() => setIsFilterOpen(!isFilterOpen)}
                        className="flex items-center gap-1.5 text-[10px] tracking-[0.2em] uppercase font-sans bg-white/[0.03] px-4 py-2 rounded-full border border-white/10 max-w-full"
                    >
                        <span className="shrink-0 text-[#9a9a9a]">Filter:</span>
                        <span className="text-white opacity-100 truncate">{activeFilter}</span>
                        <ChevronDown className={cn("w-3 h-3 shrink-0 transition-transform duration-300 ml-1", isFilterOpen && "rotate-180")} />
                    </button>

                    {isFilterOpen && (
                        <div className="absolute top-full right-0 mt-2 bg-[#0b0b0b] border border-white/10 rounded-lg shadow-2xl z-50 min-w-[200px] py-2 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-300">
                            {currentFilters.map((filter) => (
                                <button
                                    key={filter}
                                    onClick={() => {
                                        setActiveFilter(filter);
                                        setIsFilterOpen(false);
                                    }}
                                    className={cn(
                                        "w-full text-left px-5 py-3 text-[10px] tracking-[0.15em] uppercase font-sans transition-colors",
                                        activeFilter === filter ? "bg-white text-black font-medium" : "text-[#9a9a9a] hover:bg-white/5"
                                    )}
                                >
                                    {filter}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Desktop Tabs */}
                <div className="hidden md:flex flex-wrap gap-x-6 gap-y-3">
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
