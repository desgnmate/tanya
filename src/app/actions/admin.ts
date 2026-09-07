'use server';

import { cookies } from 'next/headers';
import { supabase } from '@/lib/supabase';

const ADMIN_COOKIE_NAME = 'tanya_admin_session';

export async function verifyAdminPasscode(passcode: string): Promise<{ success: boolean; error?: string }> {
    const expectedPassword = process.env.ADMIN_PASSWORD || 'tanya2026admin';

    if (!passcode || passcode !== expectedPassword) {
        return { success: false, error: 'Incorrect passcode. Access denied.' };
    }

    const cookieStore = await cookies();
    cookieStore.set(ADMIN_COOKIE_NAME, 'authenticated', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: '/',
    });

    return { success: true };
}

export async function checkAdminAuth(): Promise<boolean> {
    const cookieStore = await cookies();
    return cookieStore.get(ADMIN_COOKIE_NAME)?.value === 'authenticated';
}

export async function logoutAdmin(): Promise<void> {
    const cookieStore = await cookies();
    cookieStore.delete(ADMIN_COOKIE_NAME);
}

export async function getAdminMessages() {
    const isAuthenticated = await checkAdminAuth();
    if (!isAuthenticated) {
        throw new Error('Unauthorized access to messages.');
    }

    const { data, error } = await supabase
        .from('contact_messages')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
}

export async function toggleMessageReadStatus(messageId: string, currentStatus: boolean) {
    const isAuthenticated = await checkAdminAuth();
    if (!isAuthenticated) {
        throw new Error('Unauthorized.');
    }

    const { error } = await supabase
        .from('contact_messages')
        .update({ is_read: !currentStatus })
        .eq('id', messageId);

    if (error) throw error;
    return !currentStatus;
}
