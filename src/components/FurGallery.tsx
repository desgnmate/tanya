'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useLenis } from 'lenis/react';
import type { Project } from '@/data/projects';

interface FurGalleryProps {
  project: Project;
  onClose: () => void;
}

export default function FurGallery({ project, onClose }: FurGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const galleryRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    lenis?.stop();
    window.scrollTo(0, 0);
    return () => {
      lenis?.start();
    };
  }, [lenis]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  useEffect(() => {
    const galleryEl = galleryRef.current;
    if (!galleryEl) return;

    const handleScroll = () => {
      setShowBackToTop(galleryEl.scrollTop > 400);
    };

    galleryEl.addEventListener('scroll', handleScroll, { passive: true });
    return () => galleryEl.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = useCallback(() => {
    galleryRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      {/* Overlay background */}
      <div className="fixed inset-0 z-50 bg-background" />
      
      {/* Scrollable container */}
      <motion.div
        ref={galleryRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed inset-0 z-50 overflow-y-auto"
        data-lenis-prevent
      >
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-foreground/[0.05]">
        <div className="max-w-[1800px] mx-auto px-6 md:px-10 lg:px-16 py-4 flex items-center justify-between">
          <div>
            <p className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground font-sans font-light">
              {project.category}
            </p>
            <h2 className="font-serif text-2xl md:text-3xl text-foreground font-light">
              {project.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-xs tracking-[0.2em] uppercase text-foreground/60 hover:text-foreground font-sans font-light transition-colors duration-300"
          >
            Close
          </button>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="pt-12 pb-20 px-4 md:px-6 lg:px-10 max-w-[1800px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 lg:gap-6">
          {project.images.map((image, index) => (
            <motion.div
              key={image.url}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.02 }}
              className="relative aspect-[4/5] group cursor-pointer overflow-hidden bg-[#1a1a1a] focus:outline-none focus:ring-2 focus:ring-accent"
              role="button"
              tabIndex={0}
              aria-label={`View photo ${index + 1}: ${image.alt}`}
              onClick={() => setSelectedImage(index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedImage(index);
                }
              }}
            >
              <Image
                src={image.url}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="object-cover transition-all duration-1000 ease-out group-hover:scale-105 relative z-10"
                loading={index < 12 ? 'eager' : 'lazy'}
                priority={index < 6}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center"
            role="dialog"
            aria-modal="true"
            aria-label="Image lightbox"
            data-lenis-prevent
            onClick={() => setSelectedImage(null)}
          >
            <button
              onClick={() => setSelectedImage(null)}
              aria-label="Close image lightbox"
              className="absolute top-6 right-6 text-white/60 hover:text-white text-sm uppercase tracking-wider z-10 p-2"
            >
              Close
            </button>
            
            <div className="relative w-full h-full max-w-7xl max-h-screen p-8 flex items-center justify-center">
              <Image
                src={project.images[selectedImage].url}
                alt={project.images[selectedImage].alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
                onClick={(e) => e.stopPropagation()}
              />
            </div>

            {/* Navigation */}
            {selectedImage > 0 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImage(selectedImage - 1);
                }}
                aria-label="Previous image"
                className="absolute left-6 top-1/2 -translate-y-1/2 text-white/60 hover:text-white text-4xl font-light z-10 p-4"
              >
                ‹
              </button>
            )}
            {selectedImage < project.images.length - 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedImage(selectedImage + 1);
                }}
                aria-label="Next image"
                className="absolute right-6 top-1/2 -translate-y-1/2 text-white/60 hover:text-white text-4xl font-light z-10 p-4"
              >
                ›
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-[70] bg-foreground/90 backdrop-blur-sm text-background px-4 py-3 text-[10px] tracking-[0.25em] uppercase font-sans font-light hover:bg-foreground transition-colors duration-300"
          >
            ↑ Back to Top
          </motion.button>
        )}
      </AnimatePresence>
      </motion.div>
    </>
  );
}
