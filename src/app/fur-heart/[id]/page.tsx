'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { getProjectById } from '@/data/projects';
import { useParams } from 'next/navigation';

export default function FurHeartProjectPage() {
  const params = useParams();
  const id = params.id as string;
  const project = getProjectById(id);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  if (!project) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Project not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-background/95 backdrop-blur-sm border-b border-foreground/[0.05]">
        <div className="max-w-[1800px] mx-auto px-6 md:px-10 lg:px-16 py-5 flex items-center justify-between">
          <div>
            <Link
              href="/fur-heart"
              className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground hover:text-foreground font-sans font-light transition-colors duration-300"
            >
              ← Fur Heart
            </Link>
            <h1 className="font-serif text-2xl md:text-3xl text-foreground font-light mt-1">
              {project.title}
            </h1>
          </div>
          <p className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground font-sans font-light">
            {project.images.length} images
          </p>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="pt-8 pb-24 px-4 md:px-6 lg:px-10 max-w-[1800px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 lg:gap-6">
          {project.images.map((image, index) => (
            <motion.div
              key={image.url}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
              transition={{ duration: 0.5, delay: index * 0.015 }}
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
                className="object-cover transition-all duration-1000 ease-out group-hover:scale-105"
                loading={index < 12 ? 'eager' : 'lazy'}
                priority={index < 6}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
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
    </div>
  );
}
