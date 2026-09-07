'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { projects, type Project } from '@/data/projects';
import ProjectCard from '@/components/ProjectCard';
import ProjectModal from '@/components/ProjectModal';

type FurFilter = 'All' | string;
const BATCH_SIZE = 24;

export default function FurHeartPage() {
    const [isVisible, setIsVisible] = useState(false);
    const [activeFilter, setActiveFilter] = useState<FurFilter>('All');
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);

    useEffect(() => {
        window.scrollTo(0, 0);
        const timer = setTimeout(() => setIsVisible(true), 100);
        return () => clearTimeout(timer);
    }, []);

    const furProjects = useMemo(() => projects.filter(p => p.category === 'Fur project'), []);

    const filteredProjects = useMemo(() => {
        return activeFilter === 'All'
            ? furProjects
            : furProjects.filter(p => p.id === activeFilter);
    }, [activeFilter, furProjects]);

    const filters: FurFilter[] = ['All', ...furProjects.map(p => p.id)];

    const flatImages: Project[] = useMemo(() => {
        return filteredProjects.flatMap(project =>
            project.images.map((image, i) => ({
                id: `${project.id}-${i}`,
                title: project.title,
                category: project.category,
                year: project.year,
                description: project.description,
                thumbnail: image.url,
                images: project.images,
                featured: project.featured,
            }))
        );
    }, [filteredProjects]);

    // Reset pagination when active filter changes
    useEffect(() => {
        setVisibleCount(BATCH_SIZE);
    }, [activeFilter]);

    const handleImageClick = (virtualProject: Project) => {
        const parts = virtualProject.id.split('-');
        const projectId = parts.slice(0, -1).join('-');
        const realProject = furProjects.find(p => p.id === projectId);
        if (realProject) {
            setSelectedProject(realProject);
            setIsModalOpen(true);
        }
    };

    const handleProjectChange = (projectId: string) => {
        const nextProject = furProjects.find(p => p.id === projectId);
        if (nextProject) {
            setSelectedProject(nextProject);
        }
    };

    const totalImages = filteredProjects.reduce((sum, p) => sum + p.images.length, 0);
    const displayedImages = flatImages.slice(0, visibleCount);

    return (
        <div className="min-h-screen bg-background text-foreground selection:bg-foreground selection:text-background">
            {/* Header Section */}
            <header className="pt-32 md:pt-40 pb-12 md:pb-14 px-6 md:px-10 lg:px-16 max-w-[1800px] mx-auto border-b border-foreground/[0.05]">
                <div
                    className={`flex flex-col md:flex-row md:items-end justify-between gap-12 md:gap-8 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                >
                    <div>
                        <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground font-sans font-light mb-4 md:mb-6">
                            Special Project
                        </p>
                        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground font-light tracking-[0.03em] uppercase leading-[1.1]">
                            FUR HEART.
                        </h1>
                    </div>

                    <div className="max-w-md md:pb-2">
                        <p className="text-muted-foreground text-sm font-sans font-light leading-relaxed text-left md:text-left">
                            A Curated Regional Portrait Project honouring the bond between people and their animals. Fur Heart will culminate in a Coffee Table Book and a Gallery Night, celebrating the animals who shape our lives and the stories behind them.
                        </p>
                    </div>
                </div>
            </header>

            {/* Filters */}
            <div className="pt-10 md:pt-12 pb-8 md:pb-10 px-6 md:px-10 lg:px-16 max-w-[1800px] mx-auto">
                <div className="flex flex-wrap gap-6 md:gap-8">
                    {filters.map((filter) => {
                        const label = filter === 'All' ? 'All' : (furProjects.find(p => p.id === filter)?.title ?? filter);
                        return (
                            <button
                                key={filter}
                                onClick={() => setActiveFilter(filter)}
                                className={`text-[11px] tracking-[0.2em] uppercase font-sans font-medium transition-all duration-500 pb-1 border-b whitespace-nowrap ${activeFilter === filter
                                    ? 'text-foreground border-foreground'
                                    : 'text-foreground/60 border-transparent hover:text-foreground hover:border-foreground/20'
                                    }`}
                            >
                                {label}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Content Section */}
            <main>
                {/* Single Responsive Gallery Grid */}
                <div className="pt-2 md:pt-4 pb-12 md:pb-16">
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6 px-4 sm:px-6 lg:px-16 max-w-[1800px] mx-auto">
                        {displayedImages.map((imageProject, i) => (
                            <ProjectCard
                                key={imageProject.id}
                                project={imageProject}
                                index={i}
                                onClick={() => handleImageClick(imageProject)}
                            />
                        ))}
                    </div>
                </div>

                {/* Load More Button */}
                {visibleCount < flatImages.length && (
                    <div className="flex justify-center pb-12">
                        <button
                            onClick={() => setVisibleCount(prev => prev + BATCH_SIZE)}
                            className="inline-flex items-center gap-3 px-8 py-3.5 border border-foreground/20 hover:border-foreground text-[11px] tracking-[0.25em] uppercase font-sans font-medium hover:bg-foreground hover:text-background transition-all duration-300"
                        >
                            <span>Load More Stories ({flatImages.length - visibleCount} remaining)</span>
                            <ChevronDown size={14} strokeWidth={1.5} />
                        </button>
                    </div>
                )}

                {/* Image Count */}
                <div className="text-center pb-16">
                    <p className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground/50 font-sans font-light">
                        Showing {Math.min(visibleCount, totalImages)} of {totalImages} {totalImages === 1 ? 'Image' : 'Images'} • {filteredProjects.length} {filteredProjects.length === 1 ? 'Story' : 'Stories'}
                    </p>
                </div>
            </main>

            {/* Project Modal */}
            {selectedProject && (
                <ProjectModal
                    project={selectedProject}
                    allProjects={furProjects}
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onProjectChange={handleProjectChange}
                />
            )}

            {/* Floating CTA Widget (Positioned at bottom-left to avoid colliding with Footer Back-to-Top widget) */}
            <div className={`fixed bottom-8 left-6 md:left-10 z-30 transition-all duration-1000 ease-out delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <Link
                    href="/contact"
                    className="flex items-center gap-3 px-5 py-3 md:px-6 md:py-3.5 bg-foreground text-background text-[10px] tracking-[0.25em] uppercase font-sans font-bold hover:bg-foreground/80 transition-all duration-500 shadow-lg shadow-foreground/20 rounded-full"
                >
                    <span>Book Session</span>
                    <ArrowRight size={13} strokeWidth={2} />
                </Link>
            </div>
        </div>
    );
}
