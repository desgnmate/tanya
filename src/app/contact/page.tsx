'use client';

import React, { useState, useEffect } from 'react';
import { Send, Check } from 'lucide-react';
import { supabase } from '@/lib/supabase';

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
        'Other',
    ];

    const inputBaseClass =
        'w-full bg-transparent border-b border-white/[0.12] focus:border-white/40 text-[#eaeaea] text-sm font-sans font-light py-3 outline-none transition-all duration-500 placeholder:text-[#9a9a9a]/40';

    return (
        <div className="min-h-screen bg-[#0b0b0b]">
            <div className="pt-28 md:pt-36 pb-20 md:pb-28 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
                    {/* Left - Info */}
                    <div
                        className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                            }`}
                    >
                        <p className="text-[10px] tracking-[0.3em] uppercase text-[#9a9a9a] font-sans font-light mb-4">
                            Contact
                        </p>
                        <h1 className="font-serif text-4xl md:text-5xl text-[#eaeaea] font-light tracking-[0.03em] mb-10">
                            Let's Work Together
                        </h1>

                        <p className="text-[#9a9a9a] text-sm md:text-[15px] font-sans font-light leading-[1.8] mb-12 max-w-md">
                            I'm always open to new collaborations and creative projects.
                            Whether it's an editorial, commercial styling, or a full creative direction —
                            I'd love to hear about your vision.
                        </p>

                        {/* Contact Details */}
                        <div className="space-y-8">
                            <div>
                                <h3 className="text-[10px] tracking-[0.3em] uppercase text-[#9a9a9a] font-sans font-light mb-3">
                                    Email
                                </h3>
                                <a
                                    href="mailto:contact@thestylistgenesis.com"
                                    className="font-serif text-xl text-[#eaeaea] font-light hover:text-white transition-colors duration-300"
                                >
                                    contact@thestylistgenesis.com
                                </a>
                            </div>

                            <div>
                                <h3 className="text-[10px] tracking-[0.3em] uppercase text-[#9a9a9a] font-sans font-light mb-3">
                                    Instagram
                                </h3>
                                <a
                                    href="https://www.instagram.com/the.stylistgenesis/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-serif text-xl text-[#eaeaea] font-light hover:text-white transition-colors duration-300"
                                >
                                    @the.stylistgenesis
                                </a>
                            </div>

                            <div>
                                <h3 className="text-[10px] tracking-[0.3em] uppercase text-[#9a9a9a] font-sans font-light mb-3">
                                    Based In
                                </h3>
                                <p className="font-serif text-xl text-[#eaeaea] font-light">
                                    Manila, Philippines
                                </p>
                            </div>

                            <div>
                                <h3 className="text-[10px] tracking-[0.3em] uppercase text-[#9a9a9a] font-sans font-light mb-3">
                                    Availability
                                </h3>
                                <p className="text-sm text-[#9a9a9a] font-sans font-light">
                                    Currently accepting projects for Q2 2026
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right - Form */}
                    <div
                        className={`transition-all duration-1000 ease-out delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                            }`}
                    >
                        {isSubmitted ? (
                            <div className="flex flex-col items-center justify-center h-full min-h-[400px]">
                                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center mb-6">
                                    <Check size={20} strokeWidth={1} className="text-white" />
                                </div>
                                <h3 className="font-serif text-2xl text-[#eaeaea] font-light mb-3">
                                    Message Sent
                                </h3>
                                <p className="text-[#9a9a9a] text-sm font-sans font-light text-center max-w-sm">
                                    Thank you for reaching out. I'll get back to you within 48 hours.
                                </p>
                                <button
                                    onClick={() => {
                                        setIsSubmitted(false);
                                        setFormData({ name: '', email: '', projectType: '', message: '' });
                                    }}
                                    className="mt-8 text-xs tracking-[0.2em] uppercase text-[#9a9a9a] hover:text-white font-sans font-light border-b border-white/[0.15] hover:border-white/40 pb-1 transition-all duration-500"
                                >
                                    Send Another Message
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-10 lg:pt-16">
                                {/* Name */}
                                <div>
                                    <label className="text-[10px] tracking-[0.3em] uppercase text-[#9a9a9a] font-sans font-light mb-2 block">
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => handleChange('name', e.target.value)}
                                        placeholder="Your name"
                                        className={`${inputBaseClass} ${errors.name ? 'border-red-500/50' : ''}`}
                                    />
                                    {errors.name && (
                                        <p className="text-red-400/70 text-[11px] font-sans font-light mt-2">{errors.name}</p>
                                    )}
                                </div>

                                {/* Email */}
                                <div>
                                    <label className="text-[10px] tracking-[0.3em] uppercase text-[#9a9a9a] font-sans font-light mb-2 block">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => handleChange('email', e.target.value)}
                                        placeholder="your@email.com"
                                        className={`${inputBaseClass} ${errors.email ? 'border-red-500/50' : ''}`}
                                    />
                                    {errors.email && (
                                        <p className="text-red-400/70 text-[11px] font-sans font-light mt-2">{errors.email}</p>
                                    )}
                                </div>

                                {/* Project Type */}
                                <div>
                                    <label className="text-[10px] tracking-[0.3em] uppercase text-[#9a9a9a] font-sans font-light mb-2 block">
                                        Project Type
                                    </label>
                                    <select
                                        value={formData.projectType}
                                        onChange={(e) => handleChange('projectType', e.target.value)}
                                        className={`${inputBaseClass} appearance-none cursor-pointer bg-[#0b0b0b]`}
                                    >
                                        <option value="" className="bg-[#111111] text-[#9a9a9a]">Select a project type</option>
                                        {projectTypes.map(type => (
                                            <option key={type} value={type} className="bg-[#111111] text-[#eaeaea]">
                                                {type}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* Message */}
                                <div>
                                    <label className="text-[10px] tracking-[0.3em] uppercase text-[#9a9a9a] font-sans font-light mb-2 block">
                                        Message
                                    </label>
                                    <textarea
                                        value={formData.message}
                                        onChange={(e) => handleChange('message', e.target.value)}
                                        placeholder="Tell me about your project..."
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
                                    className="flex items-center gap-3 text-xs tracking-[0.3em] uppercase text-[#eaeaea] hover:text-white font-sans font-light border border-white/[0.15] hover:border-white/40 px-8 py-4 transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed group"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <span className="w-4 h-4 border border-white/30 border-t-white rounded-full animate-spin" />
                                            Sending
                                        </>
                                    ) : (
                                        <>
                                            Send Message
                                            <Send size={14} strokeWidth={1} className="transition-transform duration-300 group-hover:translate-x-1" />
                                        </>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
