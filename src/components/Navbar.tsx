'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import MobileMenu from './MobileMenu';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/work', label: 'work' },
  { href: '/fur-heart', label: 'fur heart' },
  { href: '/services', label: 'services' },
  { href: '/about', label: 'info' },
  { href: '/blog', label: 'journal' },
];

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const isHeroOverlay = pathname === '/' && !scrolled;

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const threshold = pathname === '/' ? Math.max(window.innerHeight - 80, 40) : 40;
    const nextScrolled = latest > threshold;
    setScrolled((current) => (current === nextScrolled ? current : nextScrolled));
  });

  useEffect(() => {
    setMobileOpen(false);
    const threshold = pathname === '/' ? Math.max(window.innerHeight - 80, 40) : 40;
    setScrolled(scrollY.get() > threshold);
  }, [pathname, scrollY]);

  if (pathname?.startsWith('/fur-heart/') && pathname !== '/fur-heart') {
    return null;
  }

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out",
          scrolled
            ? 'bg-background/95 border-b border-foreground/[0.08]'
            : 'bg-transparent'
        )}
      >
        <div className="max-w-[1800px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="group flex items-center gap-3">

              <span className={cn(
                "font-serif text-lg font-medium uppercase tracking-[0.15em] transition-colors duration-500 md:text-xl",
                isHeroOverlay ? 'text-white' : 'text-foreground'
              )}>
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
                      isHeroOverlay
                        ? pathname === link.href ? 'text-white' : 'text-white/75 hover:text-white'
                        : pathname === link.href ? 'text-foreground' : 'text-foreground/70 hover:text-foreground'
                    )}>
                      {link.label}
                    </span>
                    <span className={cn(
                      "absolute -bottom-1 left-0 h-[1px] transition-all duration-300",
                      isHeroOverlay ? 'bg-white/70' : 'bg-foreground/60',
                      pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
                    )} />
                  </Link>
                ))}
              </div>

              <Link
                href="/contact"
                className={cn(
                  "inline-flex h-11 items-center justify-center rounded-full px-8 transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 active:scale-[0.98]",
                  isHeroOverlay
                    ? 'bg-white text-[#20201e] hover:bg-white/85 focus-visible:ring-white focus-visible:ring-offset-[#20201e]'
                    : 'bg-foreground text-background hover:bg-foreground/80 focus-visible:ring-foreground focus-visible:ring-offset-background'
                )}
              >
                <span className="text-[10px] font-bold uppercase leading-none tracking-[0.3em]">
                  Book a Shoot
                </span>
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              className="group flex flex-col gap-[6px] p-2 min-w-[44px] min-h-[44px] items-center justify-center md:hidden"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <span className={cn('h-[1.5px] w-6 transition-all duration-300', isHeroOverlay ? 'bg-white/80 group-hover:bg-white' : 'bg-foreground/60 group-hover:bg-foreground')} />
              <span className={cn('h-[1.5px] w-6 transition-all duration-300', isHeroOverlay ? 'bg-white/60 group-hover:bg-white' : 'bg-foreground/40 group-hover:bg-foreground')} />
              <span className={cn('ml-auto h-[1.5px] w-4 transition-all duration-300', isHeroOverlay ? 'bg-white/40 group-hover:bg-white' : 'bg-foreground/20 group-hover:bg-foreground')} />
            </button>

          </div>
        </div>
      </nav>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
};

export default Navbar;
