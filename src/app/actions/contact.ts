'use server';

import { supabase } from '@/lib/supabase';
import { z } from 'zod';

const contactSchema = z.object({
    name: z.string().min(1, 'Name is required').max(100, 'Name is too long').trim(),
    email: z.string().email('Please enter a valid email address').max(120, 'Email is too long').trim(),
    projectType: z.string().max(50).optional(),
    message: z.string().min(2, 'Message must be at least 2 characters').max(3000, 'Message is too long').trim(),
    honeypot: z.string().optional(),
});

export type ContactSubmissionState = {
    success: boolean;
    error?: string;
};

export async function submitContactMessage(
    formData: {
        name: string;
        email: string;
        projectType?: string;
        message: string;
        honeypot?: string;
    }
): Promise<ContactSubmissionState> {
    try {
        const validated = contactSchema.parse(formData);

        // Honeypot spam check - bots fill hidden inputs
        if (validated.honeypot && validated.honeypot.trim() !== '') {
            // Silently pretend success to deceive bot scrapers
            return { success: true };
        }

        const { error } = await supabase.from('contact_messages').insert({
            name: validated.name,
            email: validated.email,
            project_type: validated.projectType || null,
            message: validated.message,
        });

        if (error) {
            console.error('[Contact Action Error]:', error.message);
            return {
                success: false,
                error: 'Unable to deliver your message at this time. Please try emailing directly at tanyaewen@icloud.com.',
            };
        }

        return { success: true };
    } catch (err) {
        if (err instanceof z.ZodError) {
            return {
                success: false,
                error: err.issues[0]?.message || 'Please check the information entered in the form.',
            };
        }
        console.error('[Contact Action Exception]:', err);
        return {
            success: false,
            error: 'An unexpected error occurred. Please try again or reach out via email.',
        };
    }
}
