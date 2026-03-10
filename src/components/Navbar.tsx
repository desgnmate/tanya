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
    { href: '/work', label: 'Work' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${scrolled
          ? 'bg-[#0b0b0b]/90 backdrop-blur-md'
          : 'bg-transparent'
          }`}
      >
        <div className="max-w-[1800px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="flex items-center justify-between h-20 md:h-24">
            {/* Logo / Name */}
            <Link
              href="/"
              className="font-serif text-[#eaeaea] text-lg md:text-xl tracking-[0.2em] uppercase font-light hover:text-white transition-colors duration-500"
            >
              THE STYLIST GENESIS
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs tracking-[0.2em] uppercase font-sans font-light transition-colors duration-500 ${pathname === link.href
                    ? 'text-white'
                    : 'text-[#9a9a9a] hover:text-white'
                    }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden flex flex-col gap-[5px] p-2 group"
              aria-label="Open menu"
            >
              <span className="w-6 h-[1px] bg-[#eaeaea] transition-all duration-300 group-hover:w-5" />
              <span className="w-6 h-[1px] bg-[#eaeaea] transition-all duration-300" />
            </button>
          </div>
        </div>
      </nav>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
};

export default Navbar;
