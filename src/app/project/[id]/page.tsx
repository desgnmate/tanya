'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { getProjectById, getAdjacentProjects } from '@/data/projects';
import Lightbox from '@/components/Lightbox';

export default function ProjectPage() {
    const params = useParams();
    const id = params.id as string;
    const router = useRouter();

    const project = getProjectById(id || '');
    const adjacent = getAdjacentProjects(id || '');

    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState(0);
    const [isHeaderVisible, setIsHeaderVisible] = useState(false);
    const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());
    const [visibleImages, setVisibleImages] = useState<Set<number>>(new Set());
    const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        window.scrollTo(0, 0);
        setIsHeaderVisible(false);
        setLoadedImages(new Set());
        setVisibleImages(new Set());
        const timer = setTimeout(() => setIsHeaderVisible(true), 100);
        return () => clearTimeout(timer);
    }, [id]);

    useEffect(() => {
        const observers: IntersectionObserver[] = [];

        imageRefs.current.forEach((el, idx) => {
            if (!el) return;
            const observer = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) {
                        setVisibleImages(prev => new Set([...prev, idx]));
                        observer.unobserve(el);
                    }
                },
                { rootMargin: '200px', threshold: 0.05 }
            );
            observer.observe(el);
            observers.push(observer);
        });

        return () => observers.forEach(o => o.disconnect());
    }, [id, project]);

    if (!project) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="text-center">
                    <h2 className="font-serif text-3xl text-foreground font-light mb-4">Project Not Found</h2>
                    <Link
                        href="/work"
                        className="text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground font-sans font-light transition-colors duration-300"
                    >
                        Back to Work
                    </Link>
                </div>
            </div>
        );
    }


    const openLightbox = (index: number) => {
        setLightboxIndex(index);
        setLightboxOpen(true);
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Back Button */}
            <div className="fixed top-28 left-6 md:left-10 lg:left-16 z-30">
                <button
                    onClick={() => router.push('/work')}
                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-300 group"
                >
                    <ArrowLeft size={16} strokeWidth={1} className="transition-transform duration-300 group-hover:-translate-x-1" />
                    <span className="text-xs tracking-[0.2em] uppercase font-sans font-light">Back</span>
                </button>
            </div>

            {/* Project Header */}
            <div
                className={`pt-32 md:pt-44 pb-12 md:pb-20 px-6 md:px-10 lg:px-16 max-w-[1200px] mx-auto transition-all duration-1000 ease-out ${isHeaderVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                    }`}
            >
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                    <div>
                        <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground font-sans font-light mb-4">
                            {project.category}
                        </p>
                        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground font-light tracking-[0.03em]">
                            {project.title}
                        </h1>
                    </div>
                    <div className="flex items-center gap-8 text-muted-foreground">
                        <span className="text-[11px] tracking-[0.2em] uppercase font-sans font-light">
                            {project.year}
                        </span>
                        <span className="text-[11px] tracking-[0.2em] uppercase font-sans font-light">
                            {project.images.length} Images
                        </span>
                    </div>
                </div>

                {/* Description */}
                <p className="mt-8 md:mt-10 text-muted-foreground text-sm md:text-base font-sans font-light leading-relaxed max-w-2xl">
                    {project.description}
                </p>
            </div>

            {/* Divider */}
            <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
                <div className="border-t border-foreground/[0.08]" />
            </div>

            {/* Vertical Editorial Gallery */}
            <div className="py-12 md:py-20 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
                <div className="flex flex-col gap-8 md:gap-12">
                    {project.images.map((image, i) => (
                        <div
                            key={i}
                            ref={(el) => { imageRefs.current[i] = el; }}
                            className={`relative group cursor-pointer transition-all duration-1000 ease-out ${visibleImages.has(i) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                                }`}
                            style={{ transitionDelay: `${i * 150}ms` }}
                            onClick={() => openLightbox(i)}
                        >
                            <div className="relative overflow-hidden bg-card">
                                {visibleImages.has(i) && (
                                    <div className="aspect-[3/4] relative">
                                        <Image
                                            src={image.url}
                                            alt={image.alt}
                                            fill
                                            sizes="(max-width: 1200px) 100vw, 1200px"
                                            onLoad={() => setLoadedImages(prev => new Set([...prev, i]))}
                                            className={`object-cover transition-all duration-700 ${loadedImages.has(i) ? 'opacity-100' : 'opacity-0'
                                                }`}
                                        />
                                    </div>
                                )}
                                {!loadedImages.has(i) && (
                                    <div className="aspect-[3/4] bg-card animate-pulse" />
                                )}

                                {/* Expand icon on hover */}
                                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <Maximize2 size={18} strokeWidth={1} className="text-white/70" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Project Navigation */}
            <div className="border-t border-foreground/[0.08]">
                <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 py-16 md:py-20">
                    <div className="flex items-center justify-between">
                        {/* Prev */}
                        {adjacent.prev ? (
                            <Link
                                href={`/project/${adjacent.prev.id}`}
                                className="flex items-center gap-3 group"
                            >
                                <ChevronLeft size={16} strokeWidth={1} className="text-muted-foreground group-hover:text-foreground transition-all duration-300 group-hover:-translate-x-1" />
                                <div>
                                    <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground font-sans font-light mb-1">
                                        Previous
                                    </p>
                                    <p className="font-serif text-lg text-foreground font-light group-hover:text-foreground transition-colors duration-300">
                                        {adjacent.prev.title}
                                    </p>
                                </div>
                            </Link>
                        ) : (
                            <div />
                        )}

                        {/* Return to gallery */}
                        <Link
                            href="/work"
                            className="hidden md:block text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground font-sans font-light transition-colors duration-300"
                        >
                            All Work
                        </Link>

                        {/* Next */}
                        {adjacent.next ? (
                            <Link
                                href={`/project/${adjacent.next.id}`}
                                className="flex items-center gap-3 group text-right"
                            >
                                <div>
                                    <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground font-sans font-light mb-1">
                                        Next
                                    </p>
                                    <p className="font-serif text-lg text-foreground font-light group-hover:text-foreground transition-colors duration-300">
                                        {adjacent.next.title}
                                    </p>
                                </div>
                                <ChevronRight size={16} strokeWidth={1} className="text-muted-foreground group-hover:text-foreground transition-all duration-300 group-hover:translate-x-1" />
                            </Link>
                        ) : (
                            <div />
                        )}
                    </div>
                </div>
            </div>

            {/* Lightbox */}
            <Lightbox
                images={project.images}
                initialIndex={lightboxIndex}
                isOpen={lightboxOpen}
                onClose={() => setLightboxOpen(false)}
            />
        </div>
    );
}
