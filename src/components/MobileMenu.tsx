'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const menuLinks = [
    { href: '/', label: 'Work' },
    { href: '/fur-heart', label: 'Fur Heart' },
    { href: '/services', label: 'Services' },
    { href: '/about', label: 'Info' },
    { href: '/blog', label: 'Journal' },
  ];

  return (
    <div
      className={`fixed inset-0 z-[100] transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-background" />

      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-7 right-6 z-10 p-2 text-muted-foreground hover:text-foreground transition-colors duration-300"
        aria-label="Close menu"
      >
        <X size={24} strokeWidth={1} />
      </button>

      {/* Menu Content */}
      <div className="relative h-full flex flex-col justify-center items-center">
        <nav className="flex flex-col items-center gap-8">
          {menuLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className={`font-serif text-4xl sm:text-5xl text-foreground tracking-[0.15em] uppercase font-medium hover:opacity-70 transition-all duration-500 ${isOpen
                ? 'translate-y-0 opacity-100'
                : 'translate-y-8 opacity-0'
                }`}
              style={{
                transitionDelay: isOpen ? `${150 + i * 80}ms` : '0ms',
              }}
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="/contact"
            onClick={onClose}
            className={`mt-6 px-10 py-4 bg-foreground text-background transition-all duration-700 delay-500 ${isOpen
              ? 'translate-y-0 opacity-100'
              : 'translate-y-8 opacity-0'
              }`}
          >
            <span className="text-[11px] tracking-[0.4em] uppercase font-sans font-bold">
              Let's Work
            </span>
          </Link>
        </nav>

        {/* Social */}
        <div
          className={`mt-16 flex flex-col items-center gap-4 transition-all duration-500 ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          style={{ transitionDelay: isOpen ? '550ms' : '0ms' }}
        >
          <a
            href="https://www.instagram.com/tanyaewenphotographe"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs tracking-[0.25em] uppercase text-foreground/80 hover:text-foreground transition-colors duration-300 font-sans font-medium"
          >
            Instagram
          </a>
          <a
            href="https://www.instagram.com/tanyaewenphotographe"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs tracking-[0.25em] uppercase text-foreground/80 hover:text-foreground transition-colors duration-300 font-sans font-medium"
          >
            @tanyaewenphotographe
          </a>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
