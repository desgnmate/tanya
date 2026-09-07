'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { RefreshCw, Mail, MailOpen, ArrowLeft, Inbox, Lock, LogOut } from 'lucide-react';
import { checkAdminAuth, verifyAdminPasscode, logoutAdmin, getAdminMessages, toggleMessageReadStatus } from '@/app/actions/admin';

interface ContactMessage {
    id: string;
    name: string;
    email: string;
    project_type: string | null;
    message: string;
    is_read: boolean;
    created_at: string;
}

export default function AdminPage() {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
    const [passcode, setPasscode] = useState('');
    const [authError, setAuthError] = useState<string | null>(null);
    const [authSubmitting, setAuthSubmitting] = useState(false);

    const [messages, setMessages] = useState<ContactMessage[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');
    const [expandedId, setExpandedId] = useState<string | null>(null);

    const fetchMessages = useCallback(async () => {
        setLoading(true);
        try {
            const data = await getAdminMessages();
            setMessages(data || []);
        } catch (err) {
            console.error('Failed to fetch messages:', err);
        } finally {
            setLoading(false);
        }
    }, []);

    const checkAuthStatus = useCallback(async () => {
        try {
            const authed = await checkAdminAuth();
            setIsAuthenticated(authed);
            if (authed) {
                fetchMessages();
            }
        } catch {
            setIsAuthenticated(false);
        }
    }, [fetchMessages]);

    useEffect(() => {
        checkAuthStatus();
    }, [checkAuthStatus]);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setAuthSubmitting(true);
        setAuthError(null);

        try {
            const res = await verifyAdminPasscode(passcode);
            if (res.success) {
                setIsAuthenticated(true);
                fetchMessages();
            } else {
                setAuthError(res.error || 'Access denied.');
            }
        } catch {
            setAuthError('Authentication failed. Please try again.');
        } finally {
            setAuthSubmitting(false);
        }
    };

    const handleLogout = async () => {
        await logoutAdmin();
        setIsAuthenticated(false);
        setMessages([]);
        setPasscode('');
    };

    const toggleRead = async (msg: ContactMessage) => {
        try {
            const newStatus = await toggleMessageReadStatus(msg.id, msg.is_read);
            setMessages(prev =>
                prev.map(m => (m.id === msg.id ? { ...m, is_read: newStatus } : m))
            );
        } catch (err) {
            console.error('Failed to update:', err);
        }
    };

    const formatDate = (dateStr: string) => {
        const d = new Date(dateStr);
        return d.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    if (isAuthenticated === null) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-foreground/20 border-t-foreground rounded-full animate-spin" />
            </div>
        );
    }

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center px-6">
                <div className="max-w-md w-full border border-foreground/[0.08] p-8 md:p-12 bg-card">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-full border border-foreground/20 flex items-center justify-center text-foreground">
                            <Lock size={18} strokeWidth={1.2} />
                        </div>
                        <div>
                            <h2 className="font-serif text-2xl text-foreground font-light">Tanya Ewen</h2>
                            <p className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground font-sans font-medium">
                                Studio Administration
                            </p>
                        </div>
                    </div>

                    <p className="text-muted-foreground text-sm font-sans font-light leading-relaxed mb-8">
                        Please enter your studio passcode to view client bookings and enquiries.
                    </p>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground font-sans font-light mb-2 block">
                                Passcode
                            </label>
                            <input
                                type="password"
                                value={passcode}
                                onChange={(e) => setPasscode(e.target.value)}
                                placeholder="Enter passcode"
                                required
                                className="w-full bg-transparent border-b border-foreground/[0.15] focus:border-foreground py-3 text-sm text-foreground outline-none transition-colors"
                            />
                        </div>

                        {authError && (
                            <p className="text-red-400 text-xs font-sans font-light">{authError}</p>
                        )}

                        <button
                            type="submit"
                            disabled={authSubmitting}
                            className="w-full py-3.5 bg-foreground text-background text-xs tracking-[0.25em] uppercase font-sans font-medium hover:bg-foreground/85 transition-colors disabled:opacity-50"
                        >
                            {authSubmitting ? 'Authenticating...' : 'Unlock Portal'}
                        </button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-foreground/[0.06] text-center">
                        <Link
                            href="/"
                            className="text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground font-sans font-light transition-colors"
                        >
                            Return to Homepage
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    const filtered = messages.filter(m => {
        if (filter === 'unread') return !m.is_read;
        if (filter === 'read') return m.is_read;
        return true;
    });

    const unreadCount = messages.filter(m => !m.is_read).length;

    return (
        <div className="min-h-screen bg-background">
            <div className="pt-28 md:pt-36 pb-20 md:pb-28 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
                {/* Header */}
                <div className="flex items-start justify-between mb-10">
                    <div>
                        <div className="flex items-center gap-6 mb-6">
                            <Link
                                href="/"
                                className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-300 group"
                            >
                                <ArrowLeft size={14} strokeWidth={1} className="group-hover:-translate-x-1 transition-transform duration-300" />
                                <span className="text-xs tracking-[0.2em] uppercase font-sans font-light">Back to Site</span>
                            </Link>

                            <button
                                onClick={handleLogout}
                                className="inline-flex items-center gap-2 text-muted-foreground hover:text-red-400 transition-colors duration-300 text-xs tracking-[0.2em] uppercase font-sans font-light"
                            >
                                <LogOut size={13} strokeWidth={1} />
                                <span>Sign Out</span>
                            </button>
                        </div>
                        <h1 className="font-serif text-4xl md:text-5xl text-foreground font-light tracking-[0.03em]">
                            Inquiries
                        </h1>
                        <p className="text-muted-foreground text-sm font-sans font-light mt-3">
                            {unreadCount} unread of {messages.length} total
                        </p>
                    </div>
                    <button
                        onClick={fetchMessages}
                        disabled={loading}
                        className="mt-10 p-3 text-muted-foreground hover:text-foreground transition-colors duration-300 disabled:opacity-40"
                        aria-label="Refresh"
                    >
                        <RefreshCw size={18} strokeWidth={1} className={loading ? 'animate-spin' : ''} />
                    </button>
                </div>

                {/* Filters */}
                <div className="flex gap-6 mb-10 border-b border-foreground/[0.08] pb-4">
                    {(['all', 'unread', 'read'] as const).map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`text-xs tracking-[0.2em] uppercase font-sans font-light transition-all duration-300 pb-1 border-b ${filter === f
                                    ? 'text-foreground border-foreground/40'
                                    : 'text-muted-foreground border-transparent hover:text-foreground'
                                }`}
                        >
                            {f}{f === 'unread' && unreadCount > 0 ? ` (${unreadCount})` : ''}
                        </button>
                    ))}
                </div>

                {/* Messages */}
                {loading ? (
                    <div className="space-y-4">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="h-24 bg-card animate-pulse rounded" />
                        ))}
                    </div>
                ) : filtered.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-24 text-center">
                        <Inbox size={40} strokeWidth={0.8} className="text-muted-foreground/40 mb-4" />
                        <p className="text-muted-foreground text-sm font-sans font-light">
                            {filter === 'all' ? 'No inquiries yet' : `No ${filter} messages`}
                        </p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {filtered.map(msg => (
                            <div
                                key={msg.id}
                                className={`border transition-all duration-500 ${msg.is_read
                                        ? 'border-foreground/[0.05] bg-background'
                                        : 'border-foreground/[0.1] bg-card'
                                    }`}
                            >
                                {/* Row */}
                                <button
                                    onClick={() => setExpandedId(expandedId === msg.id ? null : msg.id)}
                                    className="w-full text-left p-5 md:p-6"
                                >
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-3 mb-2">
                                                {!msg.is_read && (
                                                    <span className="w-1.5 h-1.5 rounded-full bg-foreground flex-shrink-0" />
                                                )}
                                                <h3 className={`font-serif text-lg truncate ${msg.is_read ? 'text-muted-foreground' : 'text-foreground'}`}>
                                                    {msg.name}
                                                </h3>
                                                {msg.project_type && (
                                                    <span className="text-[9px] tracking-[0.2em] uppercase text-muted-foreground/60 font-sans font-light border border-foreground/[0.08] px-2 py-0.5 flex-shrink-0 hidden sm:inline">
                                                        {msg.project_type}
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-muted-foreground/70 text-xs font-sans font-light truncate">
                                                {msg.message}
                                            </p>
                                        </div>
                                        <div className="flex-shrink-0 text-right">
                                            <p className="text-[10px] tracking-[0.15em] text-muted-foreground/50 font-sans font-light whitespace-nowrap">
                                                {formatDate(msg.created_at)}
                                            </p>
                                        </div>
                                    </div>
                                </button>

                                {/* Expanded */}
                                {expandedId === msg.id && (
                                    <div className="px-5 md:px-6 pb-6 border-t border-foreground/[0.05] pt-5 animate-fade-in">
                                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                                            <div>
                                                <p className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground/50 font-sans font-light mb-1">Name</p>
                                                <p className="text-sm text-foreground font-sans font-light">{msg.name}</p>
                                            </div>
                                            <div>
                                                <a href={`mailto:${msg.email}`} className="text-sm text-foreground font-sans font-light hover:text-foreground transition-colors">
                                                    {msg.email}
                                                </a>
                                            </div>
                                            <div>
                                                <p className="text-sm text-foreground font-sans font-light">{msg.project_type || '—'}</p>
                                            </div>
                                        </div>

                                        <div className="mb-6">
                                            <p className="text-sm text-muted-foreground font-sans font-light leading-relaxed whitespace-pre-wrap">
                                                {msg.message}
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <button
                                                onClick={(e) => { e.stopPropagation(); toggleRead(msg); }}
                                                className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground font-sans font-light transition-colors duration-300"
                                            >
                                                {msg.is_read ? (
                                                    <>
                                                        <Mail size={14} strokeWidth={1} />
                                                        Mark Unread
                                                    </>
                                                ) : (
                                                    <>
                                                        <MailOpen size={14} strokeWidth={1} />
                                                        Mark Read
                                                    </>
                                                )}
                                            </button>
                                            <a
                                                href={`mailto:${msg.email}?subject=Re: ${msg.project_type || 'Your inquiry'}`}
                                                className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground font-sans font-light transition-colors duration-300"
                                            >
                                                Reply
                                            </a>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
