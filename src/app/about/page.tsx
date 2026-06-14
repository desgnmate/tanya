'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { tanyaPortrait } from '@/data/projects';
import { motion, AnimatePresence } from 'framer-motion';

export default function AboutPage() {
    const [isVisible, setIsVisible] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);
    const contentRef = useRef<HTMLDivElement>(null);
    const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

    useEffect(() => {
        window.scrollTo(0, 0);
        const timer = setTimeout(() => setIsVisible(true), 100);
        return () => clearTimeout(timer);
    }, []);

    const testimonials = [
        '"My 50 over 50 portrait shoot was the most AMAZING experience. The shoot was relaxed and great fun. The photos that Tanya took were beautiful and I\'ll look back on them with fond memories." — Fiona',
        '"We loved working with Tanya. She made our whole family feel so relaxed and comfortable during the shoot, which made the experience really enjoyable. She built a beautiful connection with my dog Ruby – she was so patient with her..." — Ange Case',
    ];

    useEffect(() => {
        const intervalId = setInterval(() => {
            setCurrentTestimonialIndex((prev) => (prev + 1) % testimonials.length);
        }, 6500);
        return () => clearInterval(intervalId);
    }, [testimonials.length]);

    return (
        <div className="min-h-screen bg-background text-foreground pt-32 md:pt-35">
            <div className="max-w-[1800px] mx-auto px-6 md:px-10 lg:px-16">
                {/* Hero Section */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20 mb-20">
                    {/* Left Column - Sticky Portrait */}
                    <div className="md:col-span-5">
                        <div className="md:sticky md:top-24 md:h-[calc(100vh-8rem)] flex items-center justify-center">
                            <div className="relative w-full aspect-[3/4] md:aspect-[4/5] overflow-hidden">
                                <Image
                                    src={tanyaPortrait}
                                    alt="Tanya Ewen"
                                    fill
                                    className={`object-cover transition-all duration-1000 ${imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
                                    onLoad={() => setImageLoaded(true)}
                                    priority
                                />
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Scrollable Content */}
                    <div className="md:col-span-7">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
                            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                            className="flex flex-col gap-8"
                        >
                            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight font-medium">
                                Hi, I'm Tanya
                            </h1>

                            <div className="space-y-6 text-foreground font-sans font-light leading-relaxed">
                                <p>
                                    Photography has been part of me for as long as I can remember. I picked up a camera as a child, inspired by my dad, and more than 22 years later, I'm still just as drawn to what makes an image feel something.
                                </p>

                                <p>
                                    I'm drawn to natural light, sun flare, light leaks, movement, and blur. Connection, and the details that often get missed. The laughter between people. The bond we share with the animals we love. The hands of someone creating. The stillness before a moment unfolds.
                                </p>

                                <p>
                                    My work has never been about chasing perfect. It's about creating photographs that feel artful, honest, and alive.
                                </p>

                                <p className="italic mt-8">
                                    Love, Tanya Ewen
                                </p>
                            </div>

                            {/* Testimonials */}
                            <div className="border-t border-foreground/[0.08] pt-8">
                                <h3 className="text-[10px] tracking-[0.3em] uppercase text-foreground/60 font-sans font-medium mb-6">
                                    Testimonials
                                </h3>
                                <div className="relative h-[100px] md:h-24">
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={currentTestimonialIndex}
                                            initial={{ opacity: 1 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeOut" } }}
                                            className="absolute top-0 left-0 w-full"
                                        >
                                            <p className="text-lg text-foreground font-sans font-medium leading-relaxed italic">
                                                {testimonials[currentTestimonialIndex % testimonials.length].split('').map((char, index) => (
                                                    <motion.span
                                                        key={`${currentTestimonialIndex}-${index}`}
                                                        initial={{ opacity: 0 }}
                                                        animate={{ opacity: 1 }}
                                                        transition={{
                                                            duration: 1,
                                                            ease: "easeInOut",
                                                            delay: 0.02 * (index + 1)
                                                        }}
                                                    >
                                                        {char}
                                                    </motion.span>
                                                ))}
                                            </p>
                                        </motion.div>
                                    </AnimatePresence>
                                </div>
                            </div>

                            {/* Divider */}
                            <div className="border-t border-foreground/[0.08] my-6" />

                            {/* Contact CTA */}
                            <div className="mt-2">
                                <p className="text-muted-foreground text-sm font-sans font-light mb-4">
                                    Interested in working together?
                                </p>
                                <Link
                                    href="/contact"
                                    className="inline-block text-xs tracking-[0.3em] uppercase text-foreground hover:text-foreground font-sans font-light border-b border-foreground/[0.2] hover:border-foreground/50 pb-1 transition-all duration-500"
                                >
                                    Get in Touch
                                </Link>
                            </div>
                            {/* Acknowledgment of Country */}
                            <div className="mt-16 pt-10 border-t border-foreground/[0.05]">
                                <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground font-sans font-medium mb-4">
                                    Acknowledgment of Country
                                </p>
                                <p className="text-foreground/80 text-sm font-sans font-light leading-relaxed max-w-2xl">
                                    I acknowledge the Traditional Custodians of the land on which I live, learn, and work: the Boandik people of the Limestone Coast.
                                </p>
                                <p className="text-foreground/80 text-sm font-sans font-light leading-relaxed max-w-2xl mt-4">
                                    I pay my respects to Elders past, present, and emerging, and honour the deep connection First Nations people continue to hold with Country, community, and culture.
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}
