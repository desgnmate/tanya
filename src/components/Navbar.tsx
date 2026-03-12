'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import MobileMenu from './MobileMenu';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'work' },
  { href: '/services', label: 'services' },
  { href: '/about', label: 'info' },
];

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
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out",
          scrolled 
            ? 'bg-[#0b0b0b]/95 border-b border-white/[0.08] shadow-2xl shadow-black/20' 
            : 'bg-transparent'
        )}
      >
        <div className="max-w-[1800px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="flex items-center justify-between h-20 md:h-24">
            {/* Logo */}
            <Link href="/" className="group flex items-center gap-3">
              
              <span className="font-serif text-[#eaeaea] text-lg md:text-xl tracking-[0.15em] font-light uppercase">
                Genesis Mansilongan
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-12">
              <div className="flex items-center gap-10">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="relative group"
                  >
                    <span className={cn(
                      "text-[11px] tracking-[0.25em] uppercase font-sans font-light transition-all duration-300",
                      pathname === link.href ? "text-white" : "text-white/50 hover:text-white"
                    )}>
                      {link.label}
                    </span>
                    <span className={cn(
                      "absolute -bottom-1 left-0 h-[1px] bg-white/60 transition-all duration-300",
                      pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
                    )} />
                  </Link>
                ))}
              </div>
              
              {/* Divider */}
              <div className="w-px h-5 bg-white/10" />
              
              {/* CTA */}
              <a 
                href="mailto:contact@thestylistgenesis.com"
                className="group flex items-center gap-3"
              >
                <span className="text-[10px] tracking-[0.2em] uppercase font-sans font-light text-white/50 group-hover:text-white transition-colors duration-300">
                  Get in touch
                </span>
                <span className="w-5 h-5 rounded-full border border-white/20 flex items-center justify-center group-hover:border-white/60 group-hover:bg-white/5 transition-all duration-300">
                  <svg className="w-2.5 h-2.5 text-white/50 group-hover:text-white transition-colors duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </a>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden flex flex-col gap-[6px] p-2 group"
              aria-label="Open menu"
            >
              <span className="w-6 h-[1.5px] transition-all duration-300 bg-white/60 group-hover:bg-white" />
              <span className="w-6 h-[1.5px] transition-all duration-300 bg-white/40 group-hover:bg-white" />
              <span className="w-4 h-[1.5px] transition-all duration-300 bg-white/20 group-hover:bg-white ml-auto" />
            </button>
          </div>
        </div>
      </nav>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
};

export default Navbar;
