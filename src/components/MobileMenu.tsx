'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import { useLenis } from 'lenis/react';
import SocialLinks from './SocialLinks';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  const lenis = useLenis();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      lenis?.stop();
    } else {
      document.body.style.overflow = '';
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = '';
      lenis?.start();
    };
  }, [isOpen, lenis]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const menuLinks = [
    { href: '/', label: 'Home' },
    { href: '/work', label: 'Work' },
    { href: '/fur-heart', label: 'Fur Heart' },
    { href: '/services', label: 'Services' },
    { href: '/about', label: 'Info' },
    { href: '/blog', label: 'Journal' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Site Navigation Menu"
      data-lenis-prevent
      className={`fixed inset-0 z-[100] transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-background" />

      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 z-10 p-3 min-w-[44px] min-h-[44px] flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors duration-300"
        aria-label="Close menu"
      >
        <X size={24} strokeWidth={1} />
      </button>

      {/* Menu Content */}
      <div className="relative flex h-full flex-col items-center justify-center overflow-y-auto px-6 py-20">
        <nav className="flex flex-col items-center gap-4 sm:gap-6">
          {menuLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className={`font-serif text-3xl sm:text-4xl text-foreground tracking-[0.15em] uppercase font-medium hover:opacity-70 transition-all duration-500 py-1 min-h-[44px] flex items-center ${
                isOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
              style={{
                transitionDelay: isOpen ? `${150 + i * 70}ms` : '0ms',
              }}
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="/contact"
            onClick={onClose}
            className={`mt-4 min-h-[48px] inline-flex items-center justify-center rounded-full bg-foreground px-10 py-4 text-background transition-all duration-700 delay-500 active:scale-[0.98] ${
              isOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <span className="text-[11px] tracking-[0.35em] uppercase font-sans font-bold">
              Book a Shoot
            </span>
          </Link>
        </nav>

        {/* Social */}
        <div
          className={`mt-10 flex flex-col items-center gap-4 transition-all duration-500 sm:mt-14 ${
            isOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
          style={{ transitionDelay: isOpen ? '500ms' : '0ms' }}
        >
          <SocialLinks showLabels />
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
