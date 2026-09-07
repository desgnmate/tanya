'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight, ArrowLeft, ArrowRight, Maximize2, Minimize2 } from 'lucide-react';
import { useLenis } from 'lenis/react';
import type { Project } from '@/data/projects';
import { cn } from '@/lib/utils';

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
    const [isAnimating, setIsAnimating] = useState(false);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [hoverSide, setHoverSide] = useState<'left' | 'right' | null>(null);
    const [skipTransition, setSkipTransition] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [isFullScreen, setIsFullScreen] = useState(false);
    const [dragX, setDragX] = useState(0);
    const [touchStartX, setTouchStartX] = useState<number | null>(null);
    const lenis = useLenis();

    // Detect mobile
    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // Reset index when project changes — skip transition to avoid reverse slide
    useEffect(() => {
        setSkipTransition(true);
        setCurrentImageIndex(0);
        setIsFullScreen(false);
        // Re-enable transition on next frame
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                setSkipTransition(false);
            });
        });
    }, [project.id]);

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
        if (isAnimating) return;

        if (currentImageIndex < project.images.length - 1) {
            setIsAnimating(true);
            setCurrentImageIndex((prev) => prev + 1);
            setTimeout(() => setIsAnimating(false), 250);
        } else {
            // Last image reached, go to next project
            const currentIndex = allProjects.findIndex((p) => p.id === project.id);
            const nextIndex = (currentIndex + 1) % allProjects.length;
            onProjectChange(allProjects[nextIndex].id);
        }
    }, [currentImageIndex, project.id, project.images.length, allProjects, onProjectChange, isAnimating]);

    const handlePrev = useCallback(() => {
        if (isAnimating) return;

        if (currentImageIndex > 0) {
            setIsAnimating(true);
            setCurrentImageIndex((prev) => prev - 1);
            setTimeout(() => setIsAnimating(false), 250);
        } else {
            // First image reached, go to previous project
            const currentIndex = allProjects.findIndex((p) => p.id === project.id);
            const prevIndex = (currentIndex - 1 + allProjects.length) % allProjects.length;
            onProjectChange(allProjects[prevIndex].id);
        }
    }, [currentImageIndex, project.id, allProjects, onProjectChange, isAnimating]);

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
        if (isMobile) return;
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

    const handleTouchStart = (e: React.TouchEvent) => {
        if (!isMobile) return;
        setTouchStartX(e.targetTouches[0].clientX);
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        if (!isMobile || touchStartX === null) return;
        const currentX = e.targetTouches[0].clientX;
        setDragX(currentX - touchStartX);
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        if (!isMobile || touchStartX === null) return;

        const deltaX = dragX;
        const absDeltaX = Math.abs(deltaX);

        if (absDeltaX > 50) {
            if (deltaX > 0) handlePrev();
            else handleNext();
        } else if (absDeltaX < 10) {
            // It's a tap
            setIsFullScreen(!isFullScreen);
        }

        setTouchStartX(null);
        setDragX(0);
    };

    if (!isOpen) return null;

    const isLastImage = currentImageIndex === project.images.length - 1;
    const isFirstImage = currentImageIndex === 0;

    const trackTransition = skipTransition ? 'none' : 'transform 1000ms cubic-bezier(0.23, 1, 0.32, 1)';
    const imageTransition = skipTransition ? 'none' : 'transform 1200ms cubic-bezier(0.23, 1, 0.32, 1)';

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-background/90 backdrop-blur-lg overflow-hidden"
            data-lenis-prevent
        >
            {/* Close Button */}
            <button
                onClick={onClose}
                className="absolute top-6 right-6 md:top-10 md:right-10 z-[110] text-white/50 hover:text-white transition-colors duration-300 mix-blend-difference"
            >
                <X size={24} strokeWidth={1} />
            </button>

            <div className="relative w-full h-full flex flex-col md:flex-row">
                {/* Left: Image Canvas */}
                <div
                    className={cn(
                        "relative flex-1 bg-transparent flex items-center justify-center p-6 md:p-12 lg:p-20 overflow-hidden transition-all duration-500",
                        isMobile ? "cursor-default" : "cursor-none",
                        isFullScreen && isMobile && "fixed inset-0 z-[150] bg-background p-0"
                    )}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={() => setHoverSide(null)}
                    onClick={() => {
                        if (isMobile) return;
                        if (hoverSide === 'left') {
                            handlePrev();
                        } else {
                            handleNext();
                        }
                    }}
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                >
                    {/* Fullscreen Pagination & Close for Mobile */}
                    {isFullScreen && isMobile && (
                        <div className="absolute top-0 left-0 right-0 z-[160] p-6 flex items-center justify-between pointer-events-none">
                            <p className="text-[11px] tracking-[0.4em] uppercase text-foreground font-sans font-medium">
                                {String(currentImageIndex + 1).padStart(2, '0')} / {String(project.images.length).padStart(2, '0')}
                            </p>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setIsFullScreen(false);
                                }}
                                className="p-2 text-white/60 hover:text-white pointer-events-auto transition-colors"
                            >
                                <Minimize2 size={20} strokeWidth={1} />
                            </button>
                        </div>
                    )}

                    {/* Maximize Button for Mobile */}
                    {isMobile && !isFullScreen && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setIsFullScreen(true);
                            }}
                            className="absolute bottom-6 right-6 z-[120] p-3 bg-background/40 backdrop-blur-md rounded-full text-foreground/70 border border-foreground/10 active:scale-95 transition-transform"
                        >
                            <Maximize2 size={18} strokeWidth={1.5} />
                        </button>
                    )}

                    {/* Custom Cursor with Progress Ring */}
                    {hoverSide && (() => {
                        const progress = (currentImageIndex + 1) / project.images.length;
                        const size = 52;
                        const strokeWidth = 2; // Unified width for a solid border look
                        const radius = (size - strokeWidth) / 2;
                        const circumference = 2 * Math.PI * radius;
                        const dashOffset = circumference * (1 - progress);
                        const isEnd = currentImageIndex === project.images.length - 1;

                        return (
                            <div
                                className="fixed pointer-events-none z-[120] flex flex-col items-center gap-3 transition-transform duration-300 ease-out mix-blend-difference"
                                style={{
                                    left: mousePos.x,
                                    top: mousePos.y,
                                    transform: 'translate(-50%, -50%)'
                                }}
                            >
                                <div className="relative w-[52px] h-[52px] flex items-center justify-center">
                                    {/* SVG Progress Ring */}
                                    <svg
                                        className="absolute inset-0 z-10"
                                        width={size}
                                        height={size}
                                        viewBox={`0 0 ${size} ${size}`}
                                        shapeRendering="geometricPrecision"
                                    >
                                        {/* Background track */}
                                        <circle
                                            cx={size / 2}
                                            cy={size / 2}
                                            r={radius}
                                            fill="none"
                                            stroke="white"
                                            strokeWidth={strokeWidth}
                                            className="opacity-20"
                                        />
                                        {/* Progress arc */}
                                        <circle
                                            cx={size / 2}
                                            cy={size / 2}
                                            r={radius}
                                            fill="none"
                                            stroke="white"
                                            strokeWidth={strokeWidth}
                                            strokeDasharray={circumference}
                                            strokeDashoffset={dashOffset}
                                            strokeLinecap="round"
                                            className={cn(
                                                "transition-all duration-500 ease-out",
                                                isEnd ? "opacity-100" : "opacity-60"
                                            )}
                                            style={{
                                                transform: 'rotate(-90deg)',
                                                transformOrigin: '50% 50%',
                                            }}
                                        />
                                    </svg>
                                    {/* Arrow */}
                                    {hoverSide === 'left' ? (
                                        <ArrowLeft size={18} className="text-white relative z-20" strokeWidth={1.5} />
                                    ) : (
                                        <ArrowRight size={18} className="text-white relative z-20" strokeWidth={1.5} />
                                    )}
                                </div>
                                <span className={cn(
                                    "text-[10px] tracking-[0.3em] uppercase font-sans font-medium transition-colors duration-300",
                                    isEnd ? "text-white" : "text-white/60"
                                )}>
                                    {hoverSide === 'left'
                                        ? (isFirstImage ? 'PREV PROJECT' : 'PREV')
                                        : (isLastImage ? 'NEXT PROJECT' : 'NEXT')}
                                </span>
                            </div>
                        );
                    })()}

                    <div className={cn(
                        "relative w-full h-full pointer-events-none overflow-hidden",
                        !isFullScreen && "max-w-[900px]"
                    )}>
                        {/* Track: all slides side-by-side */}
                        <div
                            className="absolute inset-0 will-change-transform"
                            style={{
                                transform: dragX !== 0
                                    ? `translateX(calc(-${currentImageIndex * 110}% + ${dragX}px))`
                                    : `translateX(-${currentImageIndex * 110}%)`,
                                transition: dragX !== 0 ? 'none' : trackTransition,
                                width: '100%',
                            }}
                        >
                            {project.images.map((img, idx) => {
                                const offset = idx - currentImageIndex;
                                // Increase buffer to 2 to ensure next image is primed before transition starts
                                const isVisible = Math.abs(offset) <= 2;
                                return (
                                    <div
                                        key={`${project.id}-img-${idx}`}
                                        className="absolute top-0 h-full overflow-hidden will-change-transform"
                                        style={{
                                            left: `${idx * 110}%`,
                                            width: '100%',
                                            visibility: isVisible ? 'visible' : 'hidden',
                                            transform: 'translateZ(0)',
                                            WebkitBackfaceVisibility: 'hidden',
                                            backfaceVisibility: 'hidden',
                                        }}
                                    >
                                        <div
                                            className="relative w-[120%] h-full -left-[10%]"
                                            style={{ transform: 'translateZ(0)' }}
                                        >
                                            <Image
                                                src={img.url}
                                                alt={img.alt}
                                                fill
                                                className="object-contain"
                                                style={{
                                                    transform: `translateX(${offset * -40}%) translateZ(0)`,
                                                    transition: dragX !== 0 ? 'none' : imageTransition,
                                                }}
                                                sizes="(max-width: 768px) 100vw, 80vw"
                                                priority={isVisible}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Right: Info Panel */}
                <div className={cn(
                    "w-full md:w-[450px] lg:w-[550px] bg-card/40 backdrop-blur-md p-8 md:p-12 lg:p-16 flex flex-col justify-between border-l border-foreground/[0.05] transition-all duration-500",
                    isFullScreen && isMobile && "opacity-0 pointer-events-none translate-y-10"
                )}>
                    <div>
                        <div className="flex items-center justify-between mb-8">
                            <p className="text-[10px] tracking-[0.3em] uppercase text-foreground/60 font-sans font-medium">
                                {project.category}
                            </p>
                             <span className="text-[10px] tracking-[0.3em] uppercase text-foreground/30 font-sans font-medium">
                                {project.year}
                            </span>
                        </div>

                        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground font-medium tracking-[0.02em] mb-8 leading-tight">
                            {project.title}
                        </h2>

                        <p className="text-foreground/70 text-sm md:text-base font-sans font-medium leading-relaxed mb-12 max-w-md">
                            {project.description}
                        </p>

                        {/* Pagination Indicator */}
                        <div className="flex items-center gap-4 mb-16">
                            <div className="h-[1px] w-12 bg-foreground/20" />
                            <p className="text-[11px] tracking-[0.4em] uppercase text-foreground font-sans font-medium">
                                {String(currentImageIndex + 1).padStart(2, '0')} / {String(project.images.length).padStart(2, '0')}
                            </p>
                        </div>
                    </div>

                    {/* Footer Navigation (Project to Project) */}
                    <div className="flex items-center justify-between mt-auto pt-8 border-t border-foreground/[0.05]">
                        <button
                            onClick={() => {
                                const currentIndex = allProjects.findIndex((p) => p.id === project.id);
                                const prevIndex = (currentIndex - 1 + allProjects.length) % allProjects.length;
                                onProjectChange(allProjects[prevIndex].id);
                            }}
                            className="flex flex-col items-start gap-2 group transition-all duration-300"
                        >
                             <div className="flex items-center gap-2 text-foreground/60 group-hover:text-foreground transition-colors">
                                <ArrowLeft size={16} strokeWidth={1.5} />
                                <span className="text-[10px] tracking-[0.2em] uppercase font-sans font-medium">
                                    PREV PROJECT
                                </span>
                            </div>
                            <span className="text-[11px] text-foreground/50 font-medium truncate max-w-[150px] group-hover:text-foreground/80 transition-colors">
                                {allProjects[(allProjects.findIndex(p => p.id === project.id) - 1 + allProjects.length) % allProjects.length].title}
                            </span>
                        </button>

                        <button
                            onClick={() => {
                                const currentIndex = allProjects.findIndex((p) => p.id === project.id);
                                const nextIndex = (currentIndex + 1) % allProjects.length;
                                onProjectChange(allProjects[nextIndex].id);
                            }}
                            className="flex flex-col items-end gap-2 group transition-all duration-300"
                        >
                             <div className="flex items-center gap-2 text-foreground/60 group-hover:text-foreground transition-colors">
                                <span className="text-[10px] tracking-[0.2em] uppercase font-sans font-medium">
                                    NEXT PROJECT
                                </span>
                                <ArrowRight size={16} strokeWidth={1.5} />
                            </div>
                            <span className="text-[11px] text-foreground/50 font-medium truncate max-w-[150px] group-hover:text-foreground/80 transition-colors">
                                {allProjects[(allProjects.findIndex(p => p.id === project.id) + 1) % allProjects.length].title}
                            </span>
                        </button>
                    </div>
                </div>
            </div>
        </div >
    );
};

export default ProjectModal;
