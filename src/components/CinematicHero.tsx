'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const heroSlides = [
  {
    src: '/projects/lifestyle/1950_s-shoot/_TO19155.jpg',
    alt: 'A cinematic 1950s-inspired portrait photographed by Tanya Ewen',
    position: '50% 42%',
  },
  {
    src: '/projects/personal-branding/branding-8/0T0A6896-2-2.jpg',
    alt: 'A personal branding client session photographed by Tanya Ewen',
    position: '50% 54%',
  },
  {
    src: '/projects/lifestyle/lifestyle-1/0T0A2581.jpg',
    alt: 'A relaxed lifestyle portrait photographed by Tanya Ewen',
    position: '57% 42%',
  },
  {
    src: '/projects/personal-branding/branding-file-1/0T0A3610-2-2-2.jpg',
    alt: 'A black-and-white personal branding portrait by Tanya Ewen',
    position: '44% 36%',
  },
  {
    src: '/projects/lifestyle/abby-cupcakes/_TO12458.jpg',
    alt: 'A colorful food and lifestyle photograph by Tanya Ewen',
    position: '50% 50%',
  },
] as const;

export default function CinematicHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const activeSlide = heroSlides[activeIndex];

  useEffect(() => {
    if (reduceMotion) return;

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroSlides.length);
    }, 6500);

    return () => window.clearInterval(interval);
  }, [reduceMotion]);

  useEffect(() => {
    // Preload the next slide ahead of time to avoid transition flicker
    const nextIndex = (activeIndex + 1) % heroSlides.length;
    const preloadImage = new window.Image();
    preloadImage.src = heroSlides[nextIndex].src;
  }, [activeIndex]);


  return (
    <section
      aria-label="Introduction"
      className="relative isolate min-h-[100dvh] overflow-hidden bg-[#171717] text-[#f7f7f5]"
    >
      <div className="absolute inset-0 overflow-hidden">
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={activeSlide.src}
            className="absolute inset-0"
            initial={reduceMotion ? false : { opacity: 0, scale: 1.035 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? undefined : { opacity: 0 }}
            transition={{
              opacity: { duration: reduceMotion ? 0 : 1.15, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: reduceMotion ? 0 : 6.8, ease: 'linear' },
            }}
          >
            <Image
              src={activeSlide.src}
              alt={activeSlide.alt}
              fill
              priority={activeIndex === 0}
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: activeSlide.position }}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute inset-0 bg-[#11110f]/45" aria-hidden="true" />

      <div className="relative z-10 mx-auto flex min-h-[100dvh] max-w-[1800px] items-end px-6 pb-8 pt-24 md:px-10 md:pb-10 lg:px-16 lg:pb-12">
        <motion.div
          className="w-full border-t border-white/45 pt-6 md:pt-8"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.9, delay: reduceMotion ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-end lg:gap-8">
            <h1 className="max-w-[9ch] text-balance font-sans text-[clamp(3.35rem,7.2vw,8rem)] font-light leading-[0.86] tracking-[-0.06em] lg:col-span-7">
              Portraits that feel like you.
            </h1>

            <div className="lg:col-span-4 lg:col-start-9 lg:text-right">
              <p className="max-w-md text-pretty text-base leading-[1.4] text-white/90 md:text-lg lg:ml-auto">
                Honest portrait, branding, family and lifestyle photography, guided with warmth.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3 lg:justify-end">
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center justify-center gap-3 rounded-full bg-[#f7f7f5] px-6 text-[11px] font-semibold uppercase leading-none tracking-[0.15em] text-[#20201e] transition-colors duration-300 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#20201e] active:scale-[0.98]"
                >
                  Book a shoot
                  <ArrowRight size={15} strokeWidth={1.7} aria-hidden="true" />
                </Link>
                <Link
                  href="/work"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-white/60 px-6 text-[11px] font-semibold uppercase leading-none tracking-[0.15em] text-white transition-colors duration-300 hover:border-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white active:scale-[0.98]"
                >
                  View portfolio
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
