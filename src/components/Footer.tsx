'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);
  const [showTop, setShowTop] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowTop(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <footer ref={footerRef} className="border-t border-foreground/[0.08]">
        <div className="max-w-[1800px] mx-auto px-6 md:px-10 lg:px-16 py-12 md:py-16">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            {/* Left */}
            <div className="flex flex-col gap-4 shrink-0">
              <Link
                href="/"
                className="font-serif text-foreground text-base tracking-[0.2em] uppercase font-medium hover:text-foreground transition-colors duration-500"
              >
                Tanya Ewen
              </Link>
              <p className="text-foreground text-xs tracking-[0.15em] uppercase font-sans font-medium">
                Portraits &bull; Branding &bull; Storytelling
            </p>
            </div>

            {/* Links - single line, nowrap */}
            <div className="flex flex-nowrap items-center gap-4 md:gap-6 lg:gap-8 overflow-x-auto">
              <a
                href="https://www.instagram.com/tanyaewenphotographe"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs tracking-[0.15em] uppercase text-foreground/70 hover:text-foreground transition-colors duration-300 font-sans font-medium whitespace-nowrap"
              >
                Instagram
              </a>
              <a
                href="mailto:tanyaewen@icloud.com"
                className="text-xs tracking-[0.15em] uppercase text-foreground/70 hover:text-foreground transition-colors duration-300 font-sans font-medium whitespace-nowrap"
              >
                Email
              </a>
              <Link
                href="/work"
                className="text-xs tracking-[0.15em] uppercase text-foreground/70 hover:text-foreground transition-colors duration-300 font-sans font-medium whitespace-nowrap"
              >
                Work
              </Link>
              <Link
                href="/fur-heart"
                className="text-xs tracking-[0.15em] uppercase text-foreground/70 hover:text-foreground transition-colors duration-300 font-sans font-medium whitespace-nowrap"
              >
                Fur Heart
              </Link>
              <Link
                href="/services"
                className="text-xs tracking-[0.15em] uppercase text-foreground/70 hover:text-foreground transition-colors duration-300 font-sans font-medium whitespace-nowrap"
              >
                Services
              </Link>
              <Link
                href="/about"
                className="text-xs tracking-[0.15em] uppercase text-foreground/70 hover:text-foreground transition-colors duration-300 font-sans font-medium whitespace-nowrap"
              >
                Info
              </Link>
              <Link
                href="/blog"
                className="text-xs tracking-[0.15em] uppercase text-foreground/70 hover:text-foreground transition-colors duration-300 font-sans font-medium whitespace-nowrap"
              >
                Journal
              </Link>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-12 pt-8 border-t border-foreground/[0.05] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <p className="text-muted-foreground/60 text-[10px] tracking-[0.2em] uppercase font-sans font-light">
              Designed and developed by <a href="https://www.desgnmate.com" target="_blank" rel="noopener noreferrer" className="hover:text-foreground/80 transition-colors duration-300">www.desgnmate.com</a>
            </p>
            <p className="text-muted-foreground/60 text-[10px] tracking-[0.2em] uppercase font-sans font-light">
              &copy; {new Date().getFullYear()} Tanya Ewen. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Top Widget */}
      {showTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-40 flex items-center gap-2 px-5 py-3 bg-foreground text-background text-[10px] tracking-[0.2em] uppercase font-sans font-medium hover:bg-foreground/80 transition-all duration-500 shadow-lg shadow-foreground/10 group"
          aria-label="Back to top"
        >
          <span>Top</span>
          <ArrowUp size={14} strokeWidth={2} className="transition-transform duration-300 group-hover:-translate-y-1" />
        </button>
      )}
    </>
  );
};

export default Footer;
