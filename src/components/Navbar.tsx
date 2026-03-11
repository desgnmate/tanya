'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import MobileMenu from './MobileMenu';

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

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out border-b border-white/[0.05] ${scrolled
          ? 'bg-[#0b0b0b]/90 backdrop-blur-md'
          : 'bg-transparent'
          }`}
      >
        <div className="max-w-[1800px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo / Name */}
            <Link
              href="/"
              className="font-serif text-[#eaeaea] text-lg md:text-xl tracking-tight font-light hover:text-white transition-colors duration-500"
            >
              Genesis <span className="align-top text-sm">°</span>
            </Link>

            {/* Desktop Nav - Matching Image's minimalist links */}
            <div className="hidden md:flex items-center gap-8 text-[10px] tracking-[0.2em] uppercase font-sans font-light opacity-60">
              <Link href="/" className="hover:opacity-100 transition-opacity">Work</Link>
              <Link href="/services" className="hover:opacity-100 transition-opacity">Services</Link>
              <Link href="/about" className="hover:opacity-100 transition-opacity">Info</Link>
            </div>

            {/* Right Contact - Matching Image Style */}
            <div className="hidden md:block">
              <a href="mailto:contact@thestylistgenesis.com" className="text-[10px] tracking-[0.2em] uppercase font-sans font-light opacity-60 hover:opacity-100 transition-opacity">
                contact@genesis.re
              </a>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden flex flex-col gap-[5px] p-2 group"
              aria-label="Open menu"
            >
              <span className="w-5 h-[1px] bg-[#eaeaea] transition-all duration-300" />
              <span className="w-5 h-[1px] bg-[#eaeaea] transition-all duration-300" />
            </button>
          </div>
        </div>
      </nav>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
};

export default Navbar;
