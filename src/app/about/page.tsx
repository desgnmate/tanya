'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { stylistPortrait } from '@/data/projects';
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

    const clients = [
        'Vogue Philippines', 'Prada', 'Calvin Klein', 'Kap Collective',
        'Alix Higgins', 'IMG Models', 'Chadwick Models', 'CMA Models Milano',
        'Joseph and James', 'In Lieu', 'Draft Magazine',
    ];

    const publications = [
        'Vogue Philippines', 'Mindly Journal', 'Rollup Magazine',
        'MMScene', 'Draft Magazine', 'Dazed',
    ];

    const testimonials = [
        '"Genesis’s eye for detail is unmatched. The creativity brought to our set completely elevated the editorial." — Vogue Editor',
        '"A true master of silhouette and narrative. Every garment is placed with intention." — Lead Photographer, Prada',
        '"The balance of avant-garde and timeless elegance is what makes Genesis’s work stand out." — Creative Director, Alix Higgins',
    ];

    useEffect(() => {
        const intervalId = setInterval(() => {
            setCurrentTestimonialIndex((prev) => (prev + 1) % testimonials.length);
        }, 6500);
        return () => clearInterval(intervalId);
    }, [testimonials.length]);

    return (
        <div className="min-h-screen bg-[#0b0b0b]">
            <div className="pt-28 md:pt-36 pb-20 md:pb-28 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
                {/* Two Column Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                    {/* Left - Portrait */}
                    <div
                        className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                            }`}
                    >
                        <div className="relative overflow-hidden bg-[#111111] sticky top-32">
                            <Image
                                src={stylistPortrait}
                                alt="Genesis Mansilongan - Fashion Stylist"
                                width={800}
                                height={1200}
                                onLoad={() => setImageLoaded(true)}
                                className={`w-full h-auto transition-opacity duration-700 ${imageLoaded ? 'opacity-100' : 'opacity-0'
                                    }`}
                                priority
                            />
                            {!imageLoaded && (
                                <div className="aspect-[3/4] bg-[#111111] animate-pulse" />
                            )}
                        </div>
                    </div>

                    {/* Right - Content */}
                    <div
                        ref={contentRef}
                        className={`transition-all duration-1000 ease-out delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                            }`}
                    >
                        {/* Title */}
                        <p className="text-[10px] tracking-[0.3em] uppercase text-[#9a9a9a] font-sans font-light mb-4">
                            About
                        </p>
                        <h1 className="font-serif text-4xl md:text-5xl text-[#eaeaea] font-light tracking-[0.03em] mb-10">
                            Genesis Mansilongan
                        </h1>

                        {/* Bio */}
                        <div className="space-y-5 mb-16">
                            <p className="text-[#9a9a9a] text-sm md:text-[15px] font-sans font-light leading-[1.8]">
                                Genesis Mansilongan is a premier fashion styling house dedicated to
                                elevated visual storytelling. Based in the Philippines, Genesis specializes
                                in high-fashion editorials, commercial styling, and creative direction that
                                challenges the boundaries of contemporary aesthetic.
                            </p>
                            <p className="text-[#9a9a9a] text-sm md:text-[15px] font-sans font-light leading-[1.8]">
                                The approach is rooted in a deep understanding of garment construction,
                                historical context, and cultural narrative. Every project is a curated
                                architectural study of the body — a dialogue between texture, form, and
                                silhouettes that seeks to reveal the soul of the collection.
                            </p>
                            <p className="text-[#9a9a9a] text-sm md:text-[15px] font-sans font-light leading-[1.8]">
                                Having collaborated with leading international publications and iconic
                                brands like Vogue Philippines, Genesis brings a distinct, cinematic
                                vision to every shoot. The styling is defined by a refined balance of
                                avant-garde experimentation and timeless elegance.
                            </p>
                        </div>

                        {/* Divider */}
                        <div className="border-t border-white/[0.08] mb-12" />

                        {/* Selected Clients */}
                        <div className="mb-14">
                            <h3 className="text-[10px] tracking-[0.3em] uppercase text-[#9a9a9a] font-sans font-light mb-6">
                                Selected Clients
                            </h3>
                            <div className="flex flex-wrap gap-x-8 gap-y-3">
                                {clients.map((client) => (
                                    <span
                                        key={client}
                                        className="font-serif text-lg md:text-xl text-[#eaeaea]/80 font-light tracking-[0.02em]"
                                    >
                                        {client}
                                    </span>
                                ))}
                            </div>
                        </div>
                        {/* Testimonials */}
                        <div>
                            <h3 className="text-[10px] tracking-[0.3em] uppercase text-[#9a9a9a] font-sans font-light mb-6">
                                Testimonials
                            </h3>
                            <div className="relative h-[120px] md:h-24">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={currentTestimonialIndex}
                                        initial={{ opacity: 1 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeOut" } }}
                                        className="absolute top-0 left-0 w-full"
                                    >
                                        <p className="text-lg text-[#9a9a9a] font-sans font-light leading-relaxed italic">
                                            {testimonials[currentTestimonialIndex].split('').map((char, index) => (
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
                        <div className="border-t border-white/[0.08] mt-14 mb-12" />

                        {/* Contact CTA */}
                        <div>
                            <p className="text-[#9a9a9a] text-sm font-sans font-light mb-4">
                                Interested in working together?
                            </p>
                            <Link
                                href="/contact"
                                className="inline-block text-xs tracking-[0.3em] uppercase text-[#eaeaea] hover:text-white font-sans font-light border-b border-white/[0.2] hover:border-white/50 pb-1 transition-all duration-500"
                            >
                                Get in Touch
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
