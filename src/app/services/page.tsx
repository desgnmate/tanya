'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useScroll, useTransform, motion, useInView } from 'framer-motion';

const ServiceSection = ({ service, isVisible }: { service: any; isVisible: boolean }) => {
    const sectionRef = useRef(null);
    // useInView with amount: 0.6 ensures the effect triggers when the section is mostly focused
    const isInFocus = useInView(sectionRef, { amount: 0.6, margin: "-10% 0px -10% 0px" });

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

    return (
        <section
            ref={sectionRef}
            key={service.title}
            className={cn(
                "grid grid-cols-1 md:grid-cols-2 border-b border-white/[0.05] min-h-[500px] items-stretch transition-all duration-1000 ease-out delay-100",
                isVisible ? 'opacity-100' : 'opacity-0'
            )}
        >
            {/* Text Content */}
            <div className="p-10 md:p-14 lg:p-20 flex flex-col justify-start gap-10 border-r border-white/[0.05]">
                <div className="flex flex-col gap-6">
                    <span className="text-[10px] tracking-[0.2em] font-sans text-white/30 uppercase">
                        / {service.id}-{service.id === '01' ? 'Direction' : service.id === '02' ? 'Editorial' : service.id === '03' ? 'Digital' : service.id === '04' ? 'Campaign' : service.id === '05' ? 'Runway' : 'Private'}
                    </span>
                    <h2 className={cn(
                        "font-sans text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight leading-[1.1] transition-all duration-700",
                        isInFocus ? "text-white" : "text-[#eaeaea]/40"
                    )}>
                        {service.title}
                    </h2>
                </div>

                <p className={cn(
                    "text-sm md:text-base font-sans font-light leading-relaxed max-w-sm transition-all duration-700",
                    isInFocus ? "text-[#9a9a9a]" : "text-[#9a9a9a]/20"
                )}>
                    {service.description}
                </p>
            </div>

            {/* Image Content with Parallax and Focus-based Coloration */}
            <div className="h-[400px] md:h-auto relative overflow-hidden bg-white/[0.02]">
                <motion.img
                    src={service.image}
                    alt={service.title}
                    style={{ y }}
                    className={cn(
                        "absolute inset-x-0 -top-[20%] w-full h-[140%] object-cover transition-all duration-1000 ease-in-out",
                        isInFocus
                            ? "grayscale-0 opacity-100 scale-100"
                            : "grayscale opacity-40 scale-105"
                    )}
                />
            </div>
        </section>
    );
};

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
        <div className="min-h-screen bg-[#0b0b0b] text-[#eaeaea] selection:bg-white selection:text-black">
            {/* Header Section */}
            <header className="pt-32 md:pt-40 pb-20 px-6 md:px-10 lg:px-16 max-w-[1600px] mx-auto border-b border-white/[0.05]">
                <div
                    className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                >
                    <div className="flex flex-col">
                        <p className="text-[10px] tracking-[0.3em] uppercase text-[#9a9a9a] font-sans font-light mb-4">
                            Capabilities
                        </p>
                        <h1 className="font-serif text-4xl md:text-5xl text-[#eaeaea] font-light tracking-[0.03em] uppercase">
                            Expertise <br className="hidden md:block" /> & Capabilities.
                        </h1>
                    </div>

                    <div className="flex items-end lg:pb-2 lg:justify-end">
                        <p className="text-[#9a9a9a] text-sm md:text-[15px] font-sans font-light leading-[1.8] max-w-md lg:text-right">
                            THE STYLIST GENESIS provides a full spectrum of creative solutions for the global fashion and lifestyle industry.
                            Our services are tailored to each brand's unique narrative, blending cinematic vision with technical precision.
                        </p>
                    </div>
                </div>
            </header>

            {/* Services List */}
            <main className="max-w-[1600px] mx-auto">
                {services.map((service, index) => (
                    <ServiceSection key={service.title} service={service} isVisible={isVisible} />
                ))}

                {/* Bottom CTA */}
                <div
                    className={`px-6 md:px-10 lg:px-16 py-32 md:py-48 text-center md:text-left transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-end">
                        <div className="flex flex-col gap-10">
                            <h2 className="font-serif text-4xl md:text-6xl font-light tracking-tight leading-tight text-white">
                                Elevating narratives <br /> through form.
                            </h2>
                            <p className="text-[#9a9a9a] text-xs md:text-sm font-sans font-light max-w-xs">
                                Seeking a cinematic vision for your next collection or campaign? Let's discuss your requirements.
                            </p>
                        </div>
                        <div className="flex justify-center md:justify-end pb-4">
                            <Link
                                href="/contact"
                                className="group flex items-center gap-6 text-[10px] tracking-[0.4em] uppercase text-white font-sans font-medium"
                            >
                                <span className="border-b border-white/20 group-hover:border-white pb-2 transition-all duration-500">Start Collaboration</span>
                                <span className="text-2xl group-hover:translate-x-3 transition-transform duration-500">→</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
