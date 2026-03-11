'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function ServicesPage() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const services = [
        {
            title: 'Creative Direction',
            description: 'Concept development, visual strategy, and comprehensive artistic oversight to ensure a cohesive and avant-garde brand narrative.'
        },
        {
            title: 'Ecommerce',
            description: 'Elevated commercial photography that balances brand identity with effective sales-driven visual communication.'
        },
        {
            title: 'Campaign',
            description: 'High-impact visual stories crafted for seasonal launches, global marketing, and brand positioning.'
        },
        {
            title: 'Editorial',
            description: 'Avant-garde and cinematic storytelling for leading fashion publications, pushing the boundaries of contemporary aesthetic.'
        },
        {
            title: 'Runway',
            description: 'Dynamic show coverage and backstage documentation capturing the raw energy and architectural detail of live collections.'
        },
        {
            title: 'Event Dressing',
            description: 'Personalized red-carpet styling and luxury event coordination for high-profile public appearances.'
        }
    ];

    return (
        <div className="min-h-screen bg-[#0b0b0b] text-[#eaeaea]">
            <div className="pt-32 md:pt-48 pb-20 px-6 md:px-10 lg:px-16 max-w-[1400px] mx-auto">
                <div
                    className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                >
                    <p className="text-[10px] tracking-[0.3em] uppercase text-[#9a9a9a] font-sans font-light mb-4">
                        Core Capabilities
                    </p>
                    <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light tracking-[0.03em] mb-20 md:mb-32">
                        Services
                    </h1>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-16 md:gap-y-24">
                        {services.map((service, index) => (
                            <div
                                key={service.title}
                                className="border-t border-white/[0.08] pt-8 group"
                            >
                                <span className="text-[9px] opacity-30 font-mono mb-4 block">
                                    0{index + 1}
                                </span>
                                <h3 className="font-serif text-2xl md:text-3xl font-light tracking-[0.02em] mb-6 group-hover:text-white transition-colors duration-500">
                                    {service.title}
                                </h3>
                                <p className="text-sm md:text-base text-[#9a9a9a] font-sans font-light leading-relaxed max-w-md">
                                    {service.description}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-32 md:mt-48 pt-12 border-t border-white/[0.05]">
                        <p className="text-[#9a9a9a] text-sm font-sans font-light mb-6">
                            Ready to collaborate on your next project?
                        </p>
                        <Link
                            href="/contact"
                            className="inline-block text-xs tracking-[0.3em] uppercase text-white font-sans font-light border-b border-white/20 hover:border-white/60 pb-2 transition-all duration-500"
                        >
                            Inquire Now
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
