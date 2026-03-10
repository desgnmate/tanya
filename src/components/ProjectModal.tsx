'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { X, ArrowLeft, ArrowRight } from 'lucide-react';
import { useLenis } from 'lenis/react';
import useEmblaCarousel from 'embla-carousel-react';
import type { Project } from '@/data/projects';

interface ProjectModalProps {
    project: Project;
    allProjects: Project[];
    isOpen: boolean;
    onClose: () => void;
    onProjectChange: (projectId: string) => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({
    project,
    allProjects,
    isOpen,
    onClose,
    onProjectChange,
}) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [hoverSide, setHoverSide] = useState<'left' | 'right' | null>(null);
    const [isFullScreen, setIsFullScreen] = useState(false);
    const lenis = useLenis();

    // Embla for mobile/swipe support
    const [emblaRef, emblaApi] = useEmblaCarousel({
        align: 'center',
        containScroll: 'trimSnaps',
        dragFree: false,
        skipSnaps: false,
        loop: false
    });

    const onSelect = useCallback(() => {
        if (!emblaApi) return;
        setCurrentImageIndex(emblaApi.selectedScrollSnap());
    }, [emblaApi]);

    useEffect(() => {
        if (!emblaApi) return;
        onSelect();
        emblaApi.on('select', onSelect);
        emblaApi.on('reInit', onSelect);
    }, [emblaApi, onSelect]);

    // Update Embla when images change or index is reset
    useEffect(() => {
        if (emblaApi) {
            emblaApi.scrollTo(0, true);
        }
        setCurrentImageIndex(0);
        setIsFullScreen(false);
    }, [project.id, emblaApi]);

    // Lock body scroll
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            lenis?.stop();
        } else {
            document.body.style.overflow = '';
            lenis?.start();
        }
        return () => {
            document.body.style.overflow = '';
            lenis?.start();
        };
    }, [isOpen, lenis]);

    const handleNext = useCallback(() => {
        if (currentImageIndex < project.images.length - 1) {
            if (emblaApi) emblaApi.scrollNext();
            else setCurrentImageIndex((prev) => prev + 1);
        } else {
            const currentIndex = allProjects.findIndex((p) => p.id === project.id);
            const nextIndex = (currentIndex + 1) % allProjects.length;
            onProjectChange(allProjects[nextIndex].id);
        }
    }, [currentImageIndex, project.id, project.images.length, allProjects, onProjectChange, emblaApi]);

    const handlePrev = useCallback(() => {
        if (currentImageIndex > 0) {
            if (emblaApi) emblaApi.scrollPrev();
            else setCurrentImageIndex((prev) => prev - 1);
        } else {
            const currentIndex = allProjects.findIndex((p) => p.id === project.id);
            const prevIndex = (currentIndex - 1 + allProjects.length) % allProjects.length;
            onProjectChange(allProjects[prevIndex].id);
        }
    }, [currentImageIndex, project.id, allProjects, onProjectChange, emblaApi]);

    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight') handleNext();
            if (e.key === 'ArrowLeft') handlePrev();
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, handleNext, handlePrev, onClose]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        setMousePos({ x, y });
        if (x < rect.width / 2) {
            setHoverSide('left');
        } else {
            setHoverSide('right');
        }
    };

    if (!isOpen) return null;

    const isLastImage = currentImageIndex === project.images.length - 1;
    const isFirstImage = currentImageIndex === 0;

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0b0b0b] md:bg-[#0b0b0b]/90 md:backdrop-blur-lg overflow-hidden"
            data-lenis-prevent
        >
            {/* Close Button */}
            <button
                onClick={onClose}
                className="absolute top-6 right-6 md:top-10 md:right-10 z-[110] text-[#9a9a9a] hover:text-white transition-colors duration-300 pointer-events-auto"
            >
                <X size={24} strokeWidth={1} />
            </button>

            <div className="relative w-full h-full flex flex-col md:flex-row">
                {/* Image Canvas */}
                <div
                    className="relative flex-1 bg-transparent flex items-center justify-center p-0 md:p-12 lg:p-20 overflow-hidden md:cursor-none"
                    onMouseMove={handleMouseMove}
                    onMouseLeave={() => setHoverSide(null)}
                >
                    {/* Custom Cursor with Progress Ring (Desktop only) */}
                    <div className="hidden md:block absolute inset-0 z-50 pointer-events-none">
                        {hoverSide && (() => {
                            const progress = (currentImageIndex + 1) / project.images.length;
                            const size = 52;
                            const strokeWidth = 2;
                            const radius = (size - strokeWidth) / 2;
                            const circumference = 2 * Math.PI * radius;
                            const dashOffset = circumference * (1 - progress);
                            const isEnd = currentImageIndex === project.images.length - 1;

                            return (
                                <div
                                    className="fixed pointer-events-none z-[120] flex flex-col items-center gap-3 transition-transform duration-300 ease-out"
                                    style={{
                                        left: mousePos.x,
                                        top: mousePos.y,
                                        transform: 'translate(-50%, -50%)'
                                    }}
                                >
                                    <div className="relative w-[52px] h-[52px] flex items-center justify-center">
                                        <svg
                                            className="absolute inset-0 z-10"
                                            width={size}
                                            height={size}
                                            viewBox={`0 0 ${size} ${size}`}
                                        >
                                            <circle
                                                cx={size / 2} cy={size / 2} r={radius}
                                                fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth={strokeWidth}
                                            />
                                            <circle
                                                cx={size / 2} cy={size / 2} r={radius}
                                                fill="none" stroke={isEnd ? "#ffffff" : "rgba(255,255,255,0.6)"}
                                                strokeWidth={strokeWidth} strokeDasharray={circumference}
                                                strokeDashoffset={dashOffset} strokeLinecap="round"
                                                className="transition-all duration-500 ease-out"
                                                style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
                                            />
                                        </svg>
                                        <div className="absolute inset-0 rounded-full bg-black/20 backdrop-blur-sm" />
                                        {hoverSide === 'left' ? <ArrowLeft size={18} className="text-white relative z-20" /> : <ArrowRight size={18} className="text-white relative z-20" />}
                                    </div>
                                    <span className={`text-[10px] tracking-[0.3em] uppercase font-sans font-medium transition-colors duration-300 ${isEnd ? 'text-white' : 'text-white/60'}`}>
                                        {hoverSide === 'left' ? (isFirstImage ? 'PREV PROJECT' : 'PREV') : (isLastImage ? 'NEXT PROJECT' : 'NEXT')}
                                    </span>
                                </div>
                            );
                        })()}
                    </div>

                    {/* Image Area - Interactive on Desktop for click-to-slide, tap-to-fullscreen on mobile */}
                    <div
                        className="absolute inset-0 z-10 md:hidden"
                        onClick={() => setIsFullScreen(!isFullScreen)}
                    />
                    <div
                        className="absolute inset-0 z-10 hidden md:block"
                        onClick={hoverSide === 'left' ? handlePrev : handleNext}
                    />

                    {/* Embla Slider Container */}
                    <div className="relative w-full h-full max-w-[900px] overflow-hidden" ref={emblaRef}>
                        <div className="flex w-full h-full h-full items-center">
                            {project.images.map((img, idx) => (
                                <div key={`${project.id}-img-${idx}`} className="relative flex-[0_0_100%] min-w-0 h-full flex items-center justify-center p-4 md:p-0">
                                    <div className="relative w-full h-full">
                                        <Image
                                            src={img.url}
                                            alt={img.alt}
                                            fill
                                            className="object-contain"
                                            sizes="(max-width: 768px) 100vw, 80vw"
                                            priority={idx === currentImageIndex}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Mobile Swipe Pagination Indicator */}
                    <div className="md:hidden absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-1.5 z-50">
                        {project.images.map((_, i) => (
                            <div
                                key={i}
                                className={`h-1 transition-all duration-500 ${i === currentImageIndex ? 'w-4 bg-white/80' : 'w-1 bg-white/20'}`}
                            />
                        ))}
                    </div>
                </div>

                {/* Info Panel - Transitions out on mobile fullscreen */}
                <div className={`w-full md:w-[450px] lg:w-[550px] bg-[#0b0b0b] md:bg-[#0b0b0b]/40 md:backdrop-blur-md p-8 md:p-12 lg:p-16 flex flex-col justify-between border-t md:border-t-0 md:border-l border-white/[0.05] transition-all duration-700 ease-in-out z-20 ${isFullScreen ? 'translate-y-full opacity-0' : 'translate-y-0 opacity-100'}`}>
                    <div className="relative">
                        {/* Mobile Toggle Handle (Visual cue) */}
                        <div className="md:hidden w-8 h-1 bg-white/10 mx-auto -mt-4 mb-8 rounded-full" />

                        <div className="flex items-center justify-between mb-6 md:mb-8">
                            <p className="text-[10px] tracking-[0.3em] uppercase text-[#9a9a9a] font-sans font-light">
                                {project.category}
                            </p>
                            <span className="text-[10px] tracking-[0.3em] uppercase text-[#9a9a9a]/40 font-sans font-light">
                                {project.year}
                            </span>
                        </div>

                        <h2 className="font-serif text-2xl md:text-4xl lg:text-5xl text-[#eaeaea] font-light tracking-[0.02em] mb-6 md:mb-8 leading-tight">
                            {project.title}
                        </h2>

                        <p className="text-[#9a9a9a] text-xs md:text-sm font-sans font-light leading-relaxed mb-8 md:mb-12 max-w-md">
                            {project.description}
                        </p>

                        <div className="flex items-center gap-4 mb-4 md:mb-16">
                            <div className="h-[1px] w-8 md:w-12 bg-white/20" />
                            <p className="text-[10px] tracking-[0.4em] uppercase text-[#eaeaea] font-sans font-medium">
                                {String(currentImageIndex + 1).padStart(2, '0')} / {String(project.images.length).padStart(2, '0')}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center justify-between mt-auto pt-6 md:pt-8 border-t border-white/[0.05]">
                        <button
                            onClick={() => {
                                const currentIndex = allProjects.findIndex((p) => p.id === project.id);
                                const prevIndex = (currentIndex - 1 + allProjects.length) % allProjects.length;
                                onProjectChange(allProjects[prevIndex].id);
                            }}
                            className="flex flex-col items-start gap-1 group"
                        >
                            <div className="flex items-center gap-2 text-[#9a9a9a] group-hover:text-white transition-colors">
                                <ArrowLeft size={14} strokeWidth={1} />
                                <span className="text-[9px] tracking-[0.2em] uppercase font-sans font-light">PREV</span>
                            </div>
                        </button>

                        <button
                            onClick={() => {
                                const currentIndex = allProjects.findIndex((p) => p.id === project.id);
                                const nextIndex = (currentIndex + 1) % allProjects.length;
                                onProjectChange(allProjects[nextIndex].id);
                            }}
                            className="flex flex-col items-end gap-1 group"
                        >
                            <div className="flex items-center gap-2 text-[#9a9a9a] group-hover:text-white transition-colors">
                                <span className="text-[9px] tracking-[0.2em] uppercase font-sans font-light">NEXT</span>
                                <ArrowRight size={14} strokeWidth={1} />
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectModal;
