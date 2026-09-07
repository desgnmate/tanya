'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { ProjectImage } from '@/data/projects';


interface LightboxProps {
  images: ProjectImage[];
  initialIndex?: number;
  isOpen: boolean;
  onClose: () => void;
}

const Lightbox: React.FC<LightboxProps> = ({ images, initialIndex = 0, isOpen, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isAnimating, setIsAnimating] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(initialIndex);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, initialIndex]);

  const goNext = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % images.length);
    setTimeout(() => setIsAnimating(false), 400);
  }, [images.length, isAnimating]);

  const goPrev = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    setTimeout(() => setIsAnimating(false), 400);
  }, [images.length, isAnimating]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, goNext, goPrev]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goNext();
      else goPrev();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image gallery lightbox"
      data-lenis-prevent
      className="fixed inset-0 z-[200] bg-background/95 backdrop-blur-sm flex items-center justify-center"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-10 p-3 text-muted-foreground hover:text-foreground transition-colors duration-300"
        aria-label="Close lightbox"
      >
        <X size={20} strokeWidth={1} />
      </button>

      {/* Counter */}
      <div className="absolute top-7 left-6 z-10">
        <span className="text-[11px] tracking-[0.2em] uppercase text-muted-foreground font-sans font-light">
          {currentIndex + 1} / {images.length}
        </span>
      </div>

      {/* Prev */}
      <button
        onClick={goPrev}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-10 p-3 text-muted-foreground hover:text-foreground transition-colors duration-300"
        aria-label="Previous image"
      >
        <ChevronLeft size={28} strokeWidth={1} />
      </button>

      {/* Next */}
      <button
        onClick={goNext}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-10 p-3 text-muted-foreground hover:text-foreground transition-colors duration-300"
        aria-label="Next image"
      >
        <ChevronRight size={28} strokeWidth={1} />
      </button>

      {/* Image */}
      <div className="relative w-full h-full flex items-center justify-center px-8 md:px-24 py-16 md:py-20">
        <div className="relative w-full h-full max-w-6xl max-h-[85vh]">
          <Image
            key={currentIndex}
            src={images[currentIndex].url}
            alt={images[currentIndex].alt || 'Photograph by Tanya Ewen'}
            fill
            sizes="100vw"
            priority
            className="object-contain animate-fade-in"
          />
        </div>
      </div>
    </div>
  );
};

export default Lightbox;

