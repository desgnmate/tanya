'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import MasonryGrid from '@/components/MasonryGrid';
import InstagramSection from '@/components/InstagramSection';
import { projects, type Project } from '@/data/projects';
import ProjectModal from '@/components/ProjectModal';

export default function HomePage() {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const homeProjects = projects.slice(0, 12);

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
            {/* Gallery Grid - starts immediately after navbar */}
            <div className="pt-28 md:pt-32 pb-20 md:pb-28">
                <MasonryGrid projects={homeProjects} onProjectClick={handleProjectClick} />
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

            {/* View All Work CTA */}
            <div className="text-center pb-20 md:pb-28">
                <Link
                    href="/work"
                    className="inline-block text-xs tracking-[0.3em] uppercase text-[#9a9a9a] hover:text-white font-sans font-light border-b border-white/[0.15] hover:border-white/40 pb-2 transition-all duration-500"
                >
                    View All Work
                </Link>
            </div>

            {/* Instagram Section */}
            <InstagramSection />
        </div>
    );
}
