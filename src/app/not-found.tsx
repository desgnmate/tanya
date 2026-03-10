'use client';

import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0b0b0b]">
            <div className="text-center">
                <p className="text-[10px] tracking-[0.3em] uppercase text-[#9a9a9a] font-sans font-light mb-6">
                    Page Not Found
                </p>
                <h1 className="font-serif text-7xl md:text-8xl text-[#eaeaea] font-light mb-8">
                    404
                </h1>
                <p className="text-[#9a9a9a] text-sm font-sans font-light mb-10 max-w-sm mx-auto">
                    The page you're looking for doesn't exist or has been moved.
                </p>
                <Link
                    href="/"
                    className="inline-block text-xs tracking-[0.3em] uppercase text-[#eaeaea] hover:text-white font-sans font-light border-b border-white/[0.2] hover:border-white/50 pb-1 transition-all duration-500"
                >
                    Return Home
                </Link>
            </div>
        </div>
    );
}
