'use client';

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { instagramPosts } from '@/data/projects';

const InstagramSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-28 border-t border-white/[0.08]">
      <div className="max-w-[1800px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#9a9a9a] font-sans font-light mb-3">
              Follow Along
            </p>
            <h2 className="font-serif text-2xl md:text-3xl text-[#eaeaea] font-light tracking-[0.05em]">
              Latest from Instagram
            </h2>
          </div>
          <a
            href="https://www.instagram.com/the.stylistgenesis/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs tracking-[0.2em] uppercase text-[#9a9a9a] hover:text-white transition-colors duration-300 font-sans font-light hidden md:block"
          >
            @the.stylistgenesis
          </a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {instagramPosts.map((post, i) => (
            <a
              key={i}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`block relative group overflow-hidden aspect-square bg-[#111111] transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <Image
                src={post.image}
                alt={`Instagram post ${i + 1}`}
                fill
                sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 16vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-500 flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
                </svg>
              </div>
            </a>
          ))}
        </div>

        {/* Mobile link */}
        <div className="mt-8 text-center md:hidden">
          <a
            href="https://www.instagram.com/the.stylistgenesis/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs tracking-[0.2em] uppercase text-[#9a9a9a] hover:text-white transition-colors duration-300 font-sans font-light"
          >
            @the.stylistgenesis
          </a>
        </div>
      </div>
    </section>
  );
};

export default InstagramSection;
