'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function ServicesPage() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
        window.scrollTo(0, 0);
    }, []);

    const services = [
        {
            title: 'Creative Direction',
            subtitle: 'Brand Narrative & Visual Identity',
            description: 'We craft comprehensive visual strategies that define the soul of a brand. From initial concept development to full-scale artistic oversight, we ensure every creative touchpoint resonates with an avant-garde and cohesive narrative.',
            tags: ['Concept Dev', 'Art Direction', 'Moodboarding', 'Brand Strategy']
        },
        {
            title: 'Editorial Styling',
            subtitle: 'Published Narratives',
            description: 'Avant-garde and cinematic storytelling for leading fashion publications worldwide. Our approach to editorial is rooted in a deep understanding of garment construction and cultural context, creating timeless visual dialogues.',
            tags: ['Vogue', 'Harper\'s Bazaar', 'Dazed', 'Fashion Week']
        },
        {
            title: 'Commercial & Ecommerce',
            subtitle: 'Market-Ready Excellence',
            description: 'Elevated commercial imagery that balances premium brand identity with effective sales-driven communication. We provide high-volume styling that maintains a consistent, luxury aesthetic across all platforms.',
            tags: ['Lookbooks', 'Campaigns', 'Product Styling', 'Retail Strategy']
        },
        {
            title: 'Runway & Creative Production',
            subtitle: 'Live Event Excellence',
            description: 'Dynamic show coverage and backstage creative management. We capture the raw energy and architectural detail of live collections, bringing the designer\'s vision to life through movement and form.',
            tags: ['Backstage', 'Show Styling', 'Set Design', 'Live Production']
        },
        {
            title: 'Visual Identity & Content',
            subtitle: 'Digital-First Aesthetics',
            description: 'Curating the digital footprint of contemporary brands. We focus on high-impact visual stories for seasonal launches, social platforms, and brand positioning in an increasingly accelerated market.',
            tags: ['Social Content', 'Launch Stills', 'Motion Direction', 'Press Kits']
        },
        {
            title: 'Private Styling & Events',
            subtitle: 'Red Carpet & Public Image',
            description: 'Personalized styling and luxury coordination for high-profile public appearances. We provide an architectural study of the body, creating silhouettes that reveal the unique personality of the individual.',
            tags: ['Red Carpet', 'Public Appearances', 'VIP Gifting', 'Archival Sourcing']
        }
    ];

    return (
        <div className="min-h-screen bg-[#0b0b0b] text-[#eaeaea]">
            {/* Header Section */}
            <header className="pt-32 md:pt-56 pb-20 px-6 md:px-10 lg:px-16 max-w-[1500px] mx-auto">
                <div
                    className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                >
                    <p className="text-[10px] tracking-[0.4em] uppercase text-[#9a9a9a] font-sans font-light mb-6">
                        Capabilities · 2025
                    </p>
                    <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-light tracking-[-0.02em] leading-[0.9] mb-12">
                        Service <br className="hidden md:block" /> Expertise.
                    </h1>
                    <p className="max-w-xl text-lg md:text-xl text-[#9a9a9a] font-sans font-light leading-relaxed">
                        An architectural approach to fashion. We bridge the gap between structural garment theory and cinematic visual storytelling.
                    </p>
                </div>
            </header>

            {/* Services Grid */}
            <main className="px-6 md:px-10 lg:px-16 max-w-[1500px] mx-auto pb-32">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-24 gap-y-20 md:gap-y-32">
                    {services.map((service, index) => (
                        <div
                            key={service.title}
                            className={`group border-t border-white/[0.08] pt-12 transition-all duration-1000 delay-${index * 100} ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                        >
                            <div className="flex justify-between items-baseline mb-10">
                                <span className="text-[11px] opacity-20 font-mono tracking-widest">
                                    EST. {2020 + index} / 0{index + 1}
                                </span>
                                <div className="h-[1px] w-20 bg-white/10 group-hover:w-full group-hover:bg-white/30 transition-all duration-700" />
                            </div>

                            <div className="mb-10">
                                <h3 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light tracking-[0.01em] mb-3 group-hover:text-white transition-colors duration-500">
                                    {service.title}
                                </h3>
                                <p className="text-[10px] tracking-[0.2em] uppercase text-[#9a9a9a] font-sans font-light">
                                    {service.subtitle}
                                </p>
                            </div>

                            <p className="text-sm md:text-base text-[#9a9a9a] font-sans font-light leading-[1.8] mb-10 max-w-lg">
                                {service.description}
                            </p>

                            <div className="flex flex-wrap gap-2 opacity-40 group-hover:opacity-100 transition-opacity duration-700">
                                {service.tags.map(tag => (
                                    <span
                                        key={tag}
                                        className="text-[9px] tracking-widest uppercase px-3 py-1.5 border border-white/10 rounded-full"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div
                    className={`mt-48 md:mt-64 pt-20 border-t border-white/[0.05] text-center md:text-left transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-end">
                        <h2 className="font-serif text-4xl md:text-6xl font-light tracking-tight leading-tight">
                            Elevating narratives <br /> through form.
                        </h2>
                        <div className="flex flex-col gap-6 items-center md:items-end">
                            <p className="text-[#9a9a9a] text-sm md:text-base font-sans font-light max-w-xs text-center md:text-right">
                                Seeking a cinematic vision for your next collection or campaign? Let's discuss your requirements.
                            </p>
                            <Link
                                href="/contact"
                                className="group flex items-center gap-4 text-xs tracking-[0.4em] uppercase text-white font-sans font-light"
                            >
                                <span className="border-b border-white/20 group-hover:border-white/60 pb-1 transition-all">Start Collaboration</span>
                                <span className="text-xl group-hover:translate-x-2 transition-transform duration-500">→</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </main>

            {/* Slow Scrolling Background Text */}
            <div className="fixed bottom-[-5vh] left-0 w-full pointer-events-none opacity-[0.02] select-none whitespace-nowrap overflow-hidden z-0">
                <span className="text-[25vw] font-serif italic tracking-tighter leading-none">
                    Genesis Studio Genesis Studio Genesis Studio
                </span>
            </div>
        </div>
    );
}
