'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import MobileMenu from './MobileMenu';
import { cn } from '@/lib/utils';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out border-b border-white/[0.05] backdrop-blur-md",
          scrolled ? 'bg-[#0b0b0b]/90' : 'bg-transparent'
        )}
      >
        <div className="max-w-[1800px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo / Name */}
            <Link
              href="/"
              className="font-serif text-[#eaeaea] text-lg md:text-xl tracking-tight font-light transition-colors duration-500 hover:text-white uppercase"
            >
              The Stylist Genesis <span className="align-top text-xs tracking-normal normal-case">°</span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8 text-[10px] tracking-[0.2em] uppercase font-sans font-light opacity-60 text-white">
              <Link href="/" className="hover:opacity-100 transition-opacity">Work</Link>
              <Link href="/services" className="hover:opacity-100 transition-opacity">Services</Link>
              <Link href="/about" className="hover:opacity-100 transition-opacity">Info</Link>
            </div>

            {/* Right Contact */}
            <div className="hidden md:block">
              <a href="mailto:contact@thestylistgenesis.com" className="text-[10px] tracking-[0.2em] uppercase font-sans font-light opacity-60 hover:opacity-100 transition-opacity text-white">
                contact@thestylistgenesis.com
              </a>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden flex flex-col gap-[5px] p-2 group"
              aria-label="Open menu"
            >
              <span className="w-5 h-[1px] transition-all duration-300 bg-[#eaeaea]" />
              <span className="w-5 h-[1px] transition-all duration-300 bg-[#eaeaea]" />
            </button>
          </div>
        </div>
      </nav>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
};

export default Navbar;
