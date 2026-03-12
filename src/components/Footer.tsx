'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08]">
      <div className="max-w-[1800px] mx-auto px-6 md:px-10 lg:px-16 py-12 md:py-16">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Left */}
          <div className="flex flex-col gap-4">
            <Link
              href="/"
              className="font-serif text-[#eaeaea] text-base tracking-[0.2em] uppercase font-light hover:text-white transition-colors duration-500"
            >
              Genesis Mansilongan
            </Link>
            <p className="text-[#9a9a9a] text-xs tracking-[0.15em] uppercase font-sans font-light">
              Fashion Stylist & Creative Director
            </p>
          </div>

          {/* Center Links */}
          <div className="flex flex-wrap gap-8">
            <a
              href="https://www.instagram.com/the.stylistgenesis/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs tracking-[0.2em] uppercase text-[#9a9a9a] hover:text-white transition-colors duration-300 font-sans font-light"
            >
              Instagram
            </a>
            <a
              href="mailto:contact@thestylistgenesis.com"
              className="text-xs tracking-[0.2em] uppercase text-[#9a9a9a] hover:text-white transition-colors duration-300 font-sans font-light"
            >
              Email
            </a>
            <Link
              href="/work"
              className="text-xs tracking-[0.2em] uppercase text-[#9a9a9a] hover:text-white transition-colors duration-300 font-sans font-light"
            >
              Work
            </Link>
            <Link
              href="/about"
              className="text-xs tracking-[0.2em] uppercase text-[#9a9a9a] hover:text-white transition-colors duration-300 font-sans font-light"
            >
              Info
            </Link>
            <Link
              href="/contact"
              className="text-xs tracking-[0.2em] uppercase text-[#9a9a9a] hover:text-white transition-colors duration-300 font-sans font-light"
            >
              Contact
            </Link>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-[#9a9a9a] hover:text-white transition-colors duration-300 group"
            aria-label="Back to top"
          >
            <span className="text-xs tracking-[0.2em] uppercase font-sans font-light">Top</span>
            <ArrowUp size={14} strokeWidth={1} className="transition-transform duration-300 group-hover:-translate-y-1" />
          </button>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-white/[0.05]">
          <p className="text-[#9a9a9a]/60 text-[10px] tracking-[0.2em] uppercase font-sans font-light">
            &copy; {new Date().getFullYear()} Genesis Mansilongan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
