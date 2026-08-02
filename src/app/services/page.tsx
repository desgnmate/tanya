'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useScroll, useTransform, motion, useInView } from 'framer-motion';

interface ServiceSectionProps {
    service: {
        id: string;
        title: string;
        subtitle: string;
        description: string;
        image: string;
    };
    isVisible: boolean;
    key?: string;
}

const ServiceSection = ({ service, isVisible }: ServiceSectionProps) => {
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
                "grid grid-cols-1 md:grid-cols-2 border-b border-foreground/[0.05] min-h-[500px] items-stretch transition-all duration-1000 ease-out delay-100",
                isVisible ? 'opacity-100' : 'opacity-0'
            )}
        >
            {/* Text Content */}
            <div className="p-10 md:p-14 lg:p-20 flex flex-col justify-start gap-10 border-r border-foreground/[0.05]">
                <div className="flex flex-col gap-6">
                    <span className="text-[10px] tracking-[0.2em] font-sans text-foreground/30 uppercase">
                        / {service.id}-{service.id === '01' ? 'Direction' : service.id === '02' ? 'Editorial' : service.id === '03' ? 'Digital' : service.id === '04' ? 'Campaign' : service.id === '05' ? 'Runway' : 'Private'}
                    </span>
                    <h2 className={cn(
                        "font-sans text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight leading-[1.1] transition-all duration-700",
                        isInFocus ? "text-foreground" : "text-foreground/40"
                    )}>
                        {service.title}
                    </h2>
                </div>

                <p className={cn(
                    "text-sm md:text-base font-sans font-medium leading-relaxed max-w-sm transition-all duration-700",
                    isInFocus ? "text-foreground/80" : "text-foreground/20"
                )}>
                    {service.description}
                </p>
            </div>

            {/* Image Content with Parallax and Focus-based Coloration */}
            <div className="h-[400px] md:h-auto relative overflow-hidden bg-foreground/[0.02]">
                <motion.img
                    src={service.image}
                    alt={service.title}
                    style={{ y }}
                    className={cn(
                        "absolute inset-x-0 -top-[20%] w-full h-[140%] object-cover transition-[filter,opacity] duration-1000 ease-in-out",
                        isInFocus
                            ? "grayscale-0 opacity-100"
                            : "grayscale opacity-40"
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
            title: 'Personal Branding & Headshots',
            subtitle: 'Service 1',
            description: 'Elevating professional identities through minimalist, high-end portraiture. We capture the essence of your brand with intentional lighting and sophisticated composition.',
            image: '/projects/personal-branding/branding-file-1/0T0A3879-2-2-2.jpg'
        },
        {
            id: '02',
            title: 'Lifestyle & Families',
            subtitle: 'Service 2',
            description: 'Capturing the narrative of modern spaces and luxury living. We specialize in architectural storytelling and interior photography that highlights form and light.',
            image: '/projects/lifestyle/lifestyle-5/lifestyle-5-1.png'
        },
        {
            id: '03',
            title: 'Portraits & Womanhood',
            subtitle: 'Service 3',
            description: 'Artistic studies of womanhood and family bonds. We create emotive, cinematic portraits that celebrate the strength and beauty of the individual and the home.',
            image: '/projects/lifestyle/lifestyle-2/0T0A5929-2-2.jpg'
        },
    ];

    return (
        <div className="min-h-screen bg-background text-foreground selection:bg-foreground selection:text-background">
            {/* Header Section */}
            <header className="pt-32 md:pt-40 pb-20 px-6 md:px-10 lg:px-16 max-w-[1800px] mx-auto border-b border-foreground/[0.05]">
                <div
                    className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                >
                    <div className="flex flex-col">
                        <p className="text-[10px] tracking-[0.3em] uppercase text-foreground font-sans font-medium mb-4">
                            Capabilities
                        </p>
                        <h1 className="font-serif text-4xl md:text-5xl text-foreground font-medium tracking-[0.03em] uppercase">
                            Expertise <br className="hidden md:block" /> & Capabilities.
                        </h1>
                    </div>

                    <div className="flex items-end lg:pb-2 lg:justify-end">
                        <p className="text-foreground/70 text-sm md:text-[15px] font-sans font-medium leading-[1.8] max-w-md lg:text-right">
                            Tanya Ewen provides a full spectrum of creative solutions for the photography and lifestyle industry.
                            The work is tailored to each client's unique narrative, blending cinematic vision with technical precision.
                        </p>
                    </div>
                </div>
            </header>

            {/* Services List */}
            <main className="max-w-[1800px] mx-auto">
                {services.map((service, index) => (
                    <ServiceSection key={service.title} service={service} isVisible={isVisible} />
                ))}

                {/* Bottom CTA */}
                <div
                    className={`px-6 md:px-10 lg:px-16 py-32 md:py-48 text-center md:text-left transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-end">
                        <div className="flex flex-col gap-10">
                            <h2 className="font-serif text-4xl md:text-6xl font-medium tracking-tight leading-tight text-foreground">
                                Elevating narratives <br /> through form.
                            </h2>
                            <p className="text-foreground/60 text-xs md:text-sm font-sans font-medium max-w-xs">
                                Seeking a cinematic vision for your next collection or campaign? Let's discuss your requirements.
                            </p>
                        </div>
                        <div className="flex justify-center md:justify-end pb-4">
                            <Link
                                href="/contact"
                                className="group flex items-center gap-6 text-[10px] tracking-[0.4em] uppercase text-foreground font-sans font-medium"
                            >
                                <span className="border-b border-foreground/20 group-hover:border-foreground pb-2 transition-all duration-500">Start Collaboration</span>
                                <span className="text-2xl group-hover:translate-x-3 transition-transform duration-500">→</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
