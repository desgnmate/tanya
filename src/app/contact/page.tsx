'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Send, Check } from 'lucide-react';
import { submitContactMessage } from '@/app/actions/contact';
import { tanyaPortrait } from '@/data/projects';
import SocialLinks from '@/components/SocialLinks';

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
    const [honeypot, setHoneypot] = useState('');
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
            const result = await submitContactMessage({
                name: formData.name.trim(),
                email: formData.email.trim(),
                projectType: formData.projectType || undefined,
                message: formData.message.trim(),
                honeypot,
            });

            if (!result.success) {
                setSubmitError(result.error || 'Something went wrong. Please try again or email directly.');
                return;
            }

            setIsSubmitted(true);
        } catch (err: unknown) {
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

                            {/* Social and contact links */}
                            <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-6 md:p-8">
                                <p className="text-[10px] tracking-[0.25em] uppercase text-white/60 font-sans font-light mb-4">
                                    Follow or get in touch
                                </p>
                                <SocialLinks inverse />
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
                                    Book a shoot
                                </p>
                                <h1 className="font-serif text-4xl md:text-5xl text-foreground font-light tracking-[0.03em] mb-4">
                                    Start your enquiry
                                </h1>
                                <p className="text-muted-foreground text-sm font-sans font-light leading-[1.8] max-w-md">
                                    Tell me what you are planning, the kind of photography you need, and your preferred timing.
                                </p>
                            </div>

                            {isSubmitted ? (
                                <div className="flex flex-col items-start min-h-[300px] justify-center">
                                    <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-foreground/20">
                                        <Check size={20} strokeWidth={1} className="text-foreground" />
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
                                    {/* Honeypot Spam Protection Field */}
                                    <input
                                        type="text"
                                        name="hp_website"
                                        value={honeypot}
                                        onChange={(e) => setHoneypot(e.target.value)}
                                        tabIndex={-1}
                                        autoComplete="off"
                                        className="hidden"
                                        aria-hidden="true"
                                    />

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
                                        className="group flex items-center gap-3 rounded-full bg-foreground px-8 py-4 font-sans text-xs font-medium uppercase tracking-[0.3em] text-background transition-all duration-500 hover:bg-foreground/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50"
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
