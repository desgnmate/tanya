'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { RefreshCw, Mail, MailOpen, ArrowLeft, Inbox } from 'lucide-react';
import { supabase } from '@/lib/supabase';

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
    const [messages, setMessages] = useState<ContactMessage[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');
    const [expandedId, setExpandedId] = useState<string | null>(null);

    const fetchMessages = useCallback(async () => {
        setLoading(true);
        try {
            const { data, error } = await supabase
                .from('contact_messages')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) throw error;
            setMessages(data || []);
        } catch (err) {
            console.error('Failed to fetch messages:', err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchMessages();
    }, [fetchMessages]);

    const toggleRead = async (msg: ContactMessage) => {
        const newStatus = !msg.is_read;
        try {
            const { error } = await supabase
                .from('contact_messages')
                .update({ is_read: newStatus })
                .eq('id', msg.id);

            if (error) throw error;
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

    const filtered = messages.filter(m => {
        if (filter === 'unread') return !m.is_read;
        if (filter === 'read') return m.is_read;
        return true;
    });

    const unreadCount = messages.filter(m => !m.is_read).length;

    return (
        <div className="min-h-screen bg-[#0b0b0b]">
            <div className="pt-28 md:pt-36 pb-20 md:pb-28 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
                {/* Header */}
                <div className="flex items-start justify-between mb-10">
                    <div>
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 text-[#9a9a9a] hover:text-white transition-colors duration-300 mb-6 group"
                        >
                            <ArrowLeft size={14} strokeWidth={1} className="group-hover:-translate-x-1 transition-transform duration-300" />
                            <span className="text-xs tracking-[0.2em] uppercase font-sans font-light">Back to Site</span>
                        </Link>
                        <h1 className="font-serif text-4xl md:text-5xl text-[#eaeaea] font-light tracking-[0.03em]">
                            Inquiries
                        </h1>
                        <p className="text-[#9a9a9a] text-sm font-sans font-light mt-3">
                            {unreadCount} unread of {messages.length} total
                        </p>
                    </div>
                    <button
                        onClick={fetchMessages}
                        disabled={loading}
                        className="mt-10 p-3 text-[#9a9a9a] hover:text-white transition-colors duration-300 disabled:opacity-40"
                        aria-label="Refresh"
                    >
                        <RefreshCw size={18} strokeWidth={1} className={loading ? 'animate-spin' : ''} />
                    </button>
                </div>

                {/* Filters */}
                <div className="flex gap-6 mb-10 border-b border-white/[0.08] pb-4">
                    {(['all', 'unread', 'read'] as const).map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`text-xs tracking-[0.2em] uppercase font-sans font-light transition-all duration-300 pb-1 border-b ${filter === f
                                    ? 'text-white border-white/40'
                                    : 'text-[#9a9a9a] border-transparent hover:text-white'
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
                            <div key={i} className="h-24 bg-[#111111] animate-pulse rounded" />
                        ))}
                    </div>
                ) : filtered.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-24 text-center">
                        <Inbox size={40} strokeWidth={0.8} className="text-[#9a9a9a]/40 mb-4" />
                        <p className="text-[#9a9a9a] text-sm font-sans font-light">
                            {filter === 'all' ? 'No inquiries yet' : `No ${filter} messages`}
                        </p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {filtered.map(msg => (
                            <div
                                key={msg.id}
                                className={`border transition-all duration-500 ${msg.is_read
                                        ? 'border-white/[0.05] bg-[#0e0e0e]'
                                        : 'border-white/[0.1] bg-[#111111]'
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
                                                    <span className="w-1.5 h-1.5 rounded-full bg-white flex-shrink-0" />
                                                )}
                                                <h3 className={`font-serif text-lg truncate ${msg.is_read ? 'text-[#9a9a9a]' : 'text-[#eaeaea]'}`}>
                                                    {msg.name}
                                                </h3>
                                                {msg.project_type && (
                                                    <span className="text-[9px] tracking-[0.2em] uppercase text-[#9a9a9a]/60 font-sans font-light border border-white/[0.08] px-2 py-0.5 flex-shrink-0 hidden sm:inline">
                                                        {msg.project_type}
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-[#9a9a9a]/70 text-xs font-sans font-light truncate">
                                                {msg.message}
                                            </p>
                                        </div>
                                        <div className="flex-shrink-0 text-right">
                                            <p className="text-[10px] tracking-[0.15em] text-[#9a9a9a]/50 font-sans font-light whitespace-nowrap">
                                                {formatDate(msg.created_at)}
                                            </p>
                                        </div>
                                    </div>
                                </button>

                                {/* Expanded */}
                                {expandedId === msg.id && (
                                    <div className="px-5 md:px-6 pb-6 border-t border-white/[0.05] pt-5 animate-fade-in">
                                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                                            <div>
                                                <p className="text-[9px] tracking-[0.3em] uppercase text-[#9a9a9a]/50 font-sans font-light mb-1">Name</p>
                                                <p className="text-sm text-[#eaeaea] font-sans font-light">{msg.name}</p>
                                            </div>
                                            <div>
                                                <p className="text-[9px] tracking-[0.3em] uppercase text-[#9a9a9a]/50 font-sans font-light mb-1">Email</p>
                                                <a href={`mailto:${msg.email}`} className="text-sm text-[#eaeaea] font-sans font-light hover:text-white transition-colors">
                                                    {msg.email}
                                                </a>
                                            </div>
                                            <div>
                                                <p className="text-[9px] tracking-[0.3em] uppercase text-[#9a9a9a]/50 font-sans font-light mb-1">Project Type</p>
                                                <p className="text-sm text-[#eaeaea] font-sans font-light">{msg.project_type || '—'}</p>
                                            </div>
                                        </div>

                                        <div className="mb-6">
                                            <p className="text-[9px] tracking-[0.3em] uppercase text-[#9a9a9a]/50 font-sans font-light mb-2">Message</p>
                                            <p className="text-sm text-[#9a9a9a] font-sans font-light leading-relaxed whitespace-pre-wrap">
                                                {msg.message}
                                            </p>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <button
                                                onClick={(e) => { e.stopPropagation(); toggleRead(msg); }}
                                                className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-[#9a9a9a] hover:text-white font-sans font-light transition-colors duration-300"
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
                                                className="flex items-center gap-2 text-xs tracking-[0.15em] uppercase text-[#9a9a9a] hover:text-white font-sans font-light transition-colors duration-300"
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
