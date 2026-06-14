'use client';

import { ReactLenis } from 'lenis/react';
import React from 'react';

export function SmoothScroll({ children }: { children: React.ReactNode }) {
    return (
        <ReactLenis root options={{ lerp: 0.3, duration: 1, smoothWheel: true }}>
            {children}
        </ReactLenis>
    );
}
