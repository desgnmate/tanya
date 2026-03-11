'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function ServicesPage() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
        window.scrollTo(0, 0);
    }, []);

    const services = [
        {
            id: '01',
            title: 'Creative Direction',
            subtitle: 'Service 1',
            description: 'We craft comprehensive visual strategies that define the soul of a brand. From initial concept development to full-scale artistic oversight, we ensure every creative touchpoint resonates with an avant-garde and cohesive narrative.',
            image: '/projects/vogue-ph/1.jpg'
        },
        {
            id: '02',
            title: 'Editorial Styling',
            subtitle: 'Service 2',
            description: 'Avant-garde and cinematic storytelling for leading fashion publications worldwide. Our approach to editorial is rooted in a deep understanding of garment construction and cultural context, creating timeless visual dialogues.',
            image: '/projects/grief-suffocation/1.jpg'
        },
        {
            id: '03',
            title: 'Ecommerce',
            subtitle: 'Service 3',
            description: 'Elevated commercial imagery that balances premium brand identity with effective sales-driven communication. We provide high-volume styling that maintains a consistent, luxury aesthetic across all platforms.',
            image: '/projects/nova/1.jpg'
        },
        {
            id: '04',
            title: 'Campaign',
            subtitle: 'Service 4',
            description: 'Curating the digital footprint of contemporary brands. We focus on high-impact visual stories for seasonal launches, social platforms, and brand positioning in an increasingly accelerated market.',
            image: '/projects/project9/1.jpg'
        },
        {
            id: '05',
            title: 'Runway',
            subtitle: 'Service 5',
            description: 'Dynamic show coverage and backstage creative management. We capture the raw energy and architectural detail of live collections, bringing the designer\'s vision to life through movement and form.',
            image: '/projects/archetype/1.jpg'
        },
        {
            id: '06',
            title: 'Event Dressing',
            subtitle: 'Service 6',
            description: 'Personalized styling and luxury coordination for high-profile public appearances. We provide an architectural study of the body, creating silhouettes that reveal the unique personality of the individual.',
            image: '/projects/boys/1.jpg'
        }
    ];

    return (
        <div className="min-h-screen bg-white text-black selection:bg-black selection:text-white">
            {/* Header Section */}
            <header className="pt-32 md:pt-48 pb-20 px-6 md:px-10 lg:px-16 max-w-[1600px] mx-auto border-b border-black/[0.05]">
                <div
                    className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                >
                    <p className="text-[10px] tracking-[0.4em] uppercase text-black/40 font-sans font-light mb-6">
                        Capabilities · 2025
                    </p>
                    <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-light tracking-[-0.02em] leading-[0.9] text-black">
                        THE STYLIST <br className="hidden md:block" /> GENESIS
                    </h1>
                </div>
            </header>

            {/* Services List */}
            <main className="max-w-[1600px] mx-auto">
                {services.map((service, index) => (
                    <section
                        key={service.title}
                        className={cn(
                            "grid grid-cols-1 md:grid-cols-2 border-b border-black/[0.05] min-h-[600px] items-stretch transition-all duration-1000 ease-out delay-100",
                            isVisible ? 'opacity-100' : 'opacity-0'
                        )}
                    >
                        {/* Text Content */}
                        <div className="p-10 md:p-16 lg:p-24 flex flex-col justify-start gap-12 border-r border-black/[0.05]">
                            <div className="flex flex-col gap-8">
                                <span className="text-[11px] tracking-[0.2em] font-sans text-black/40 uppercase">
                                    / {service.id}-{service.subtitle}
                                </span>
                                <h2 className="font-sans text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.1] text-black max-w-lg">
                                    {service.title}
                                </h2>
                            </div>

                            <p className="text-base md:text-lg text-black/60 font-sans font-light leading-relaxed max-w-md">
                                {service.description}
                            </p>
                        </div>

                        {/* Image Content */}
                        <div className="relative overflow-hidden bg-[#f7f7f7] min-h-[400px] md:min-h-full">
                            <img
                                src={service.image}
                                alt={service.title}
                                className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-in-out scale-105 hover:scale-100"
                            />
                        </div>
                    </section>
                ))}

                {/* Bottom CTA */}
                <div
                    className={`px-6 md:px-10 lg:px-16 py-32 md:py-48 text-center md:text-left transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-end">
                        <div className="flex flex-col gap-10">
                            <h2 className="font-serif text-5xl md:text-7xl font-light tracking-tight leading-tight text-black">
                                Elevating narratives <br /> through form.
                            </h2>
                            <p className="text-black/40 text-sm md:text-base font-sans font-light max-w-xs">
                                Seeking a cinematic vision for your next collection or campaign? Let's discuss your requirements.
                            </p>
                        </div>
                        <div className="flex justify-center md:justify-end pb-4">
                            <Link
                                href="/contact"
                                className="group flex items-center gap-6 text-sm tracking-[0.4em] uppercase text-black font-sans font-medium"
                            >
                                <span className="border-b-2 border-black/10 group-hover:border-black pb-2 transition-all duration-500">Start Collaboration</span>
                                <span className="text-3xl group-hover:translate-x-3 transition-transform duration-500">→</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </main>

            {/* Minimal Sub-Footer */}
            <footer className="px-6 md:px-10 lg:px-16 py-12 border-t border-black/[0.05] flex flex-col md:flex-row justify-between items-center gap-8">
                <span className="text-[10px] tracking-[0.3em] uppercase text-black/30">Genesis © 2025</span>
                <div className="flex gap-10">
                    <a href="https://instagram.com" className="text-[10px] tracking-[0.3em] uppercase text-black/40 hover:text-black transition-colors">Instagram</a>
                    <a href="https://linkedin.com" className="text-[10px] tracking-[0.3em] uppercase text-black/40 hover:text-black transition-colors">Linkedin</a>
                </div>
            </footer>
        </div>
    );
}
