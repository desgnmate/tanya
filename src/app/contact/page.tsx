'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Send, Check } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { tanyaPortrait } from '@/data/projects';

interface FormData {
    name: string;
    email: string;
    projectType: string;
    message: string;
}

interface FormErrors {
    name?: string;
    email?: string;
    message?: string;
}

export default function ContactPage() {
    const [isVisible, setIsVisible] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        projectType: '',
        message: '',
    });
    const [errors, setErrors] = useState<FormErrors>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);

    useEffect(() => {
        window.scrollTo(0, 0);
        const timer = setTimeout(() => setIsVisible(true), 100);
        return () => clearTimeout(timer);
    }, []);

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }
        if (!formData.message.trim()) newErrors.message = 'Message is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validateForm()) return;

        setIsSubmitting(true);
        setSubmitError(null);

        try {
            const { error } = await supabase.from('contact_messages').insert({
                name: formData.name.trim(),
                email: formData.email.trim(),
                project_type: formData.projectType || null,
                message: formData.message.trim(),
            });

            if (error) throw error;

            setIsSubmitted(true);
        } catch (err: any) {
            console.error('Failed to submit:', err);
            setSubmitError('Something went wrong. Please try again or email directly.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (field: keyof FormData, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (errors[field as keyof FormErrors]) {
            setErrors(prev => ({ ...prev, [field]: undefined }));
        }
        if (submitError) setSubmitError(null);
    };

    const projectTypes = [
        'Editorial',
        'Beauty',
        'Fashion',
        'Portrait',
        'Campaign',
        'Commercial',
        'Food',
        'Other',
    ];

    const inputBaseClass =
        'w-full bg-transparent border-b border-foreground/[0.12] focus:border-foreground/40 text-foreground text-sm font-sans font-light py-3 outline-none transition-all duration-500 placeholder:text-muted-foreground/40';

    return (
        <div className="min-h-screen bg-background">
            <div className="pt-28 md:pt-36 pb-20 md:pb-28 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0">

                    {/* Left - Image with Social Overlay */}
                    <div
                        className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                            }`}
                    >
                        <div className="relative overflow-hidden bg-card h-full min-h-[500px] lg:min-h-[700px]">
                            <Image
                                src={tanyaPortrait}
                                alt="Tanya Ewen - Contact"
                                fill
                                onLoad={() => setImageLoaded(true)}
                                className={`object-cover transition-opacity duration-700 ${imageLoaded ? 'opacity-100' : 'opacity-0'
                                    }`}
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                priority
                            />
                            {!imageLoaded && (
                                <div className="absolute inset-0 bg-card animate-pulse" />
                            )}

                            {/* Social Media Overlay */}
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6 md:p-8">
                                <p className="text-[10px] tracking-[0.25em] uppercase text-white/60 font-sans font-light mb-4">
                                    Follow on Social Media
                                </p>
                                <div className="flex items-center gap-3">
                                    <a
                                        href="https://www.instagram.com/tanyaewenphotographe"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 hover:border-white/40 transition-all duration-300"
                                        aria-label="Instagram"
                                    >
                                        <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                                        </svg>
                                    </a>
                                    <a
                                        href="mailto:tanyaewen@icloud.com"
                                        className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 hover:border-white/40 transition-all duration-300"
                                        aria-label="Email"
                                    >
                                        <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right - Form */}
                    <div
                        className={`transition-all duration-1000 ease-out delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                            }`}
                    >
                        <div className="lg:px-12 xl:px-16 h-full flex flex-col justify-center">
                            {/* Header */}
                            <div className="mb-10">
                                <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground font-sans font-light mb-4">
                                    Contact
                                </p>
                                <h1 className="font-serif text-4xl md:text-5xl text-foreground font-light tracking-[0.03em] mb-4">
                                    Get in Touch
                                </h1>
                                <p className="text-muted-foreground text-sm font-sans font-light leading-[1.8] max-w-md">
                                    I'd love to hear from you. Whether it's an editorial,
                                    campaign, or creative direction — let's bring your vision to life.
                                </p>
                            </div>

                            {isSubmitted ? (
                                <div className="flex flex-col items-start min-h-[300px] justify-center">
                                    <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center mb-6">
                                        <Check size={20} strokeWidth={1} className="text-white" />
                                    </div>
                                    <h3 className="font-serif text-2xl text-foreground font-light mb-3">
                                        Message Sent
                                    </h3>
                                    <p className="text-muted-foreground text-sm font-sans font-light max-w-sm">
                                        Thank you for reaching out. I'll get back to you within 48 hours.
                                    </p>
                                    <button
                                        onClick={() => {
                                            setIsSubmitted(false);
                                            setFormData({ name: '', email: '', projectType: '', message: '' });
                                        }}
                                        className="mt-8 text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground font-sans font-light border-b border-foreground/[0.15] hover:border-foreground/40 pb-1 transition-all duration-500"
                                    >
                                        Send Another Message
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-8">
                                    {/* Name */}
                                    <div>
                                        <label className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground font-sans font-light mb-2 block">
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => handleChange('name', e.target.value)}
                                            placeholder="Your full name"
                                            className={`${inputBaseClass} ${errors.name ? 'border-red-500/50' : ''}`}
                                        />
                                        {errors.name && (
                                            <p className="text-red-400/70 text-[11px] font-sans font-light mt-2">{errors.name}</p>
                                        )}
                                    </div>

                                    {/* Email */}
                                    <div>
                                        <label className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground font-sans font-light mb-2 block">
                                            Your Email
                                        </label>
                                        <input
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => handleChange('email', e.target.value)}
                                            placeholder="Your email address"
                                            className={`${inputBaseClass} ${errors.email ? 'border-red-500/50' : ''}`}
                                        />
                                        {errors.email && (
                                            <p className="text-red-400/70 text-[11px] font-sans font-light mt-2">{errors.email}</p>
                                        )}
                                    </div>

                                    {/* Project Type */}
                                    <div>
                                        <label className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground font-sans font-light mb-2 block">
                                            Project Type
                                        </label>
                                        <select
                                            value={formData.projectType}
                                            onChange={(e) => handleChange('projectType', e.target.value)}
                                            className={`${inputBaseClass} appearance-none cursor-pointer bg-background`}
                                        >
                                            <option value="" className="bg-card text-muted-foreground">Select a project type</option>
                                            {projectTypes.map(type => (
                                                <option key={type} value={type} className="bg-card text-foreground">
                                                    {type}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Message */}
                                    <div>
                                        <label className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground font-sans font-light mb-2 block">
                                            Your Message
                                        </label>
                                        <textarea
                                            value={formData.message}
                                            onChange={(e) => handleChange('message', e.target.value)}
                                            placeholder="Your message here"
                                            rows={5}
                                            className={`${inputBaseClass} resize-none ${errors.message ? 'border-red-500/50' : ''}`}
                                        />
                                        {errors.message && (
                                            <p className="text-red-400/70 text-[11px] font-sans font-light mt-2">{errors.message}</p>
                                        )}
                                    </div>

                                    {/* Submit Error */}
                                    {submitError && (
                                        <p className="text-red-400/70 text-xs font-sans font-light">{submitError}</p>
                                    )}

                                    {/* Submit */}
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="flex items-center gap-3 text-xs tracking-[0.3em] uppercase text-background bg-foreground hover:bg-foreground font-sans font-medium px-8 py-4 transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed group"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <span className="w-4 h-4 border border-background/30 border-t-background rounded-full animate-spin" />
                                                Sending
                                            </>
                                        ) : (
                                            <>
                                                Submit
                                                <Send size={14} strokeWidth={1.5} className="transition-transform duration-300 group-hover:translate-x-1" />
                                            </>
                                        )}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
