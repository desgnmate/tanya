'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const ambientImages = [
    { src: '/projects/personal-branding/branding-4/0T0A0349EDIT.jpg', className: 'left-[3%] top-[18%] w-36 md:left-[7%] md:w-52', delay: 0, duration: 14 },
    { src: '/projects/lifestyle/lifestyle addition.jpg', className: 'right-[3%] top-[14%] w-40 md:right-[7%] md:w-56', delay: 2.5, duration: 16 },
    { src: '/projects/lifestyle/lifestyle-2/0T0A5929-2-2.jpg', className: 'left-[6%] top-[50%] w-40 md:left-[13%] md:w-52', delay: 5, duration: 15 },
    { src: '/projects/lifestyle/lifestyle-3/0T0A6733.jpg', className: 'right-[6%] top-[45%] w-36 md:right-[14%] md:w-48', delay: 1.5, duration: 17 },
    { src: '/projects/lifestyle/1950_s-shoot/_TO19155.jpg', className: 'left-[2%] top-[78%] w-40 md:left-[8%] md:w-56', delay: 7, duration: 18 },
    { src: '/projects/personal-branding/branding addition.jpeg', className: 'right-[2%] top-[76%] w-40 md:right-[8%] md:w-52', delay: 4, duration: 15 },
];

const ambientImageAnimation = `
@keyframes journal-ambient-fade {
    0%, 100% {
        opacity: 0;
        transform: translate3d(0, 10px, 0) scale(0.98);
    }
    20%, 80% {
        opacity: 0.22;
    }
    50% {
        opacity: 0.28;
        transform: translate3d(0, -10px, 0) scale(1.02);
    }
}
@media (prefers-reduced-motion: reduce) {
    .journal-ambient-image {
        animation: none !important;
        opacity: 0.12 !important;
        transform: none !important;
    }
}
`;

export default function JournalPage() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
        const timer = setTimeout(() => setIsVisible(true), 100);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="relative isolate min-h-screen overflow-hidden bg-background text-foreground selection:bg-foreground selection:text-background">
            <style>{ambientImageAnimation}</style>
            
            {/* Ambient Background with Compositor-accelerated Animations */}
            <div className="pointer-events-none absolute inset-0 z-0 hidden md:block" aria-hidden="true">
                {ambientImages.map((image) => (
                    <div
                        key={image.src}
                        className={`journal-ambient-image absolute aspect-[3/4] -translate-y-1/2 overflow-hidden ${image.className}`}
                        style={{
                            animation: `journal-ambient-fade ${image.duration}s ease-in-out ${image.delay}s infinite`,
                            animationFillMode: 'both',
                            opacity: 0,
                            filter: 'blur(12px) grayscale(0.4)',
                            transform: 'translate3d(0, 10px, 0) scale(0.98)',
                            willChange: 'transform, opacity',
                        }}
                    >
                        <Image
                            src={image.src}
                            alt=""
                            fill
                            sizes="250px"
                            className="object-cover"
                        />
                    </div>
                ))}
            </div>

            <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 pt-32 md:pt-40 pb-12 md:pb-20">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
                    transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                    className="flex flex-col items-center text-center max-w-3xl mx-auto"
                >
                    {/* Label & Title */}
                    <div className="mb-8">
                        <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground font-sans font-light mb-4">
                            Journal
                        </p>
                        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground font-light tracking-[0.03em]">
                            The Edit by Tanya Ewen
                        </h1>
                    </div>

                    {/* Divider */}
                    <div className="w-16 h-[1px] bg-foreground/40 mb-10" />

                    {/* Lead Paragraph */}
                    <p className="font-serif text-xl md:text-2xl text-foreground font-light leading-relaxed mb-10">
                        Portraits and stories celebrating the creative spirit of the Limestone Coast and beyond.
                    </p>

                    {/* Body Content */}
                    <div className="flex flex-col gap-6 text-foreground/80 font-sans font-light leading-relaxed text-sm md:text-base text-left md:text-center">
                        <p>
                            I'm reaching out because I'm creating a new personal editorial project called <strong className="text-foreground font-medium">The Edit by Tanya Ewen</strong>.
                        </p>

                        <p>
                            Over the years, I've found myself drawn to people who are creating something meaningful… artists, makers, chefs, designers, wellness practitioners, and people shaping our region in their own way.
                        </p>

                        <p>
                            <em>The Edit</em> is my way of documenting that.
                        </p>

                        <p>
                            It's an invitation only series where I'm photographing people whose work, presence, creativity, or energy genuinely inspires me… not as a traditional photoshoot, but as something more honest, intuitive, and artful.
                        </p>

                        <p>
                            Each feature will include still imagery, little video moments, and conversation, all created through my lens and featured as part of <em>The Edit by Tanya Ewen</em> across my website and social platforms including Instagram, Facebook, and Pinterest, with collaborative sharing so your feature reaches both of our audiences.
                        </p>

                        <p>
                            The purpose is simple… to create something beautiful for our region, celebrate the people behind the work, and build a body of work that feels real, creative, and worth remembering.
                        </p>

                        <p>
                            And who knows where it may lead… perhaps a collected series, a printed edition, or something even bigger as <em>The Edit</em> evolves.
                        </p>

                        <div className="border-t border-foreground/[0.08] my-4 w-full" />

                        <p>
                            There's no session fee and no obligation to purchase anything. This is simply an invitation to create together.
                        </p>

                        <p>
                            If you later fall in love with the imagery and would love the full collection for yourself, your brand, or your business, that option is available, but there's absolutely no pressure.
                        </p>

                        <p>
                            As part of being featured, participants understand that the imagery and video created may be used across <em>The Edit by Tanya Ewen</em>, including my website, social media, and future creative features connected to the project.
                        </p>

                        <p className="text-foreground font-medium mt-6">
                            If this feels like something you'd love to be part of, I'd love to catch up, hear more about your world, and explore how we could bring your feature to life together.
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
