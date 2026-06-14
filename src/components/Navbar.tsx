'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import MobileMenu from './MobileMenu';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'work' },
  { href: '/fur-heart', label: 'fur heart' },
  { href: '/services', label: 'services' },
  { href: '/about', label: 'info' },
  { href: '/blog', label: 'journal' },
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

  if (pathname?.startsWith('/fur-heart/') && pathname !== '/fur-heart') {
    return null;
  }

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out",
          scrolled
            ? 'bg-background/95 border-b border-foreground/[0.08] shadow-2xl shadow-foreground/5'
            : 'bg-transparent'
        )}
      >
        <div className="max-w-[1800px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="flex items-center justify-between h-20 md:h-24">
            {/* Logo */}
            <Link href="/" className="group flex items-center gap-3">

              <span className="font-serif text-foreground text-lg md:text-xl tracking-[0.15em] font-medium uppercase">
                Tanya Ewen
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
                      "text-[12px] tracking-[0.25em] uppercase font-sans font-medium transition-all duration-300",
                      pathname === link.href ? "text-foreground" : "text-foreground/70 hover:text-foreground"
                    )}>
                      {link.label}
                    </span>
                    <span className={cn(
                      "absolute -bottom-1 left-0 h-[1px] bg-foreground/60 transition-all duration-300",
                      pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
                    )} />
                  </Link>
                ))}
              </div>

              <Link
                href="/contact"
                className="px-8 py-3 bg-foreground text-background hover:bg-foreground/80 transition-all duration-500 rounded-none"
              >
                <span className="text-[10px] tracking-[0.3em] uppercase font-sans font-bold">
                  Let's Work
                </span>
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden flex flex-col gap-[6px] p-2 group"
              aria-label="Open menu"
            >
              <span className="w-6 h-[1.5px] transition-all duration-300 bg-foreground/60 group-hover:bg-foreground" />
              <span className="w-6 h-[1.5px] transition-all duration-300 bg-foreground/40 group-hover:bg-foreground" />
              <span className="w-4 h-[1.5px] transition-all duration-300 bg-foreground/20 group-hover:bg-foreground ml-auto" />
            </button>
          </div>
        </div>
      </nav>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
};

export default Navbar;
