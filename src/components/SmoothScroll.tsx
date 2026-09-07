'use client';

import { ReactLenis } from 'lenis/react';
import React from 'react';

export function SmoothScroll({ children }: { children: React.ReactNode }) {
    return (
        <ReactLenis
            root
            options={{
                duration: 1.2,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
                smoothWheel: true,
                syncTouch: false, // Preserves native touch momentum on iOS/Android
                touchMultiplier: 1.2,
            }}
        >
            {children}
        </ReactLenis>
    );
}
