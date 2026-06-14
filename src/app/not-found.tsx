'use client';

import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-background">
            <div className="text-center">
                <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground font-sans font-light mb-6">
                    Page Not Found
                </p>
                <h1 className="font-serif text-7xl md:text-8xl text-foreground font-light mb-8">
                    404
                </h1>
                <p className="text-muted-foreground text-sm font-sans font-light mb-10 max-w-sm mx-auto">
                    The page you're looking for doesn't exist or has been moved.
                </p>
                <Link
                    href="/"
                    className="inline-block text-xs tracking-[0.3em] uppercase text-foreground hover:text-foreground font-sans font-light border-b border-foreground/[0.2] hover:border-foreground/50 pb-1 transition-all duration-500"
                >
                    Return Home
                </Link>
            </div>
        </div>
    );
}
