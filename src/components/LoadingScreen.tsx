'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import SpiralImages from '@/components/SpiralImages';

export default function LoadingScreen() {
    const [show, setShow] = useState(true);
    const [textVisible, setTextVisible] = useState(false);

    const handleDismiss = () => {
        setShow(false);
        try {
            sessionStorage.setItem('tanya_splash_seen', '1');
        } catch {
            // Ignore sessionStorage quota or access errors
        }
    };

    useEffect(() => {
        try {
            const visited = sessionStorage.getItem('tanya_splash_seen');
            if (visited) {
                setShow(false);
                return;
            }
        } catch {
            setShow(false);
            return;
        }

        const textTimer = setTimeout(() => setTextVisible(true), 800);
        const exitTimer = setTimeout(() => {
            handleDismiss();
        }, 2200);

        return () => {
            clearTimeout(textTimer);
            clearTimeout(exitTimer);
        };
    }, []);

    useEffect(() => {
        if (!show) return;
        const onKeyDown = () => handleDismiss();
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [show]);

    return (
        <AnimatePresence onExitComplete={() => setShow(false)}>
            {show ? (
                <motion.div
                    onClick={handleDismiss}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
                            handleDismiss();
                        }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label="Dismiss splash screen"
                    className="fixed inset-0 overflow-hidden cursor-pointer flex items-center justify-center select-none focus:outline-none"
                    style={{ backgroundColor: '#F5F5F3', zIndex: 9999 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease: [0.43, 0.13, 0.23, 0.96] }}
                >
                    {/* Low-contrast image spiral behind the logo */}
                    <motion.div
                        className="absolute inset-[-10%] z-0 pointer-events-none"
                        style={{
                            filter: 'grayscale(1) contrast(0.82)',
                            mixBlendMode: 'multiply',
                            maskImage: 'radial-gradient(circle, black 12%, rgba(0, 0, 0, 0.86) 58%, transparent 96%)',
                            WebkitMaskImage: 'radial-gradient(circle, black 12%, rgba(0, 0, 0, 0.86) 58%, transparent 96%)',
                        }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.12 }}
                        transition={{ duration: 1.2, ease: [0.43, 0.13, 0.23, 0.96] }}
                        aria-hidden="true"
                    >
                        <SpiralImages speed={0.85} imageSize={170} sizeAttenuation={1.4} />
                    </motion.div>

                    {/* Center Logo */}
                    <motion.div
                        className="relative w-[240px] sm:w-[300px] md:w-[360px] aspect-[4/1] pointer-events-none"
                        style={{ zIndex: 20 }}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                        }}
                        transition={{
                            opacity: { duration: 0.6, delay: 0.3, ease: [0.43, 0.13, 0.23, 0.96] },
                            scale: { duration: 0.6, delay: 0.3, ease: [0.43, 0.13, 0.23, 0.96] },
                        }}
                    >
                        <Image
                            src="/tanya-logo.png"
                            alt="Tanya Ewen"
                            fill
                            priority
                            className="object-contain"
                        />
                    </motion.div>

                    {/* Bottom Prompt */}
                    <AnimatePresence>
                        {textVisible && (
                            <motion.p
                                className="absolute bottom-10 left-0 right-0 text-center text-[10px] tracking-[0.25em] uppercase text-[#1a1a1a]/55 font-sans font-light pointer-events-none"
                                style={{ zIndex: 20 }}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 8 }}
                                transition={{ duration: 0.5, ease: 'easeOut' }}
                            >
                                Tap or press any key to enter
                            </motion.p>
                        )}
                    </AnimatePresence>
                </motion.div>
            ) : null}
        </AnimatePresence>
    );
}
