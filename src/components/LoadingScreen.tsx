'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SpiralImages from '@/components/SpiralImages';

export default function LoadingScreen() {
    const [show, setShow] = useState(true);
    const [textVisible, setTextVisible] = useState(false);

    const handleDismiss = () => {
        if (textVisible) {
            setShow(false);
            sessionStorage.setItem('tanya_splash_seen', '1');
        }
    };

    useEffect(() => {
        const visited = sessionStorage.getItem('tanya_splash_seen');
        if (visited) {
            setShow(false);
            return;
        }

        const textTimer = setTimeout(() => setTextVisible(true), 1500);
        const exitTimer = setTimeout(() => {
            setShow(false);
            sessionStorage.setItem('tanya_splash_seen', '1');
        }, 3000);

        return () => {
            clearTimeout(textTimer);
            clearTimeout(exitTimer);
        };
    }, []);

    useEffect(() => {
        const onKeyDown = () => handleDismiss();
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [textVisible]);

    return (
        <AnimatePresence onExitComplete={() => setShow(false)}>
            {show ? (
                <motion.div
                    className="fixed inset-0 overflow-hidden pointer-events-none flex items-center justify-center"
                    style={{ backgroundColor: '#F5F5F3', zIndex: 9999 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }}
                >
                    {/* Low-contrast image spiral behind the logo. */}
                    <motion.div
                        className="absolute inset-[-10%] z-0"
                        style={{
                            filter: 'grayscale(1) contrast(0.82)',
                            mixBlendMode: 'multiply',
                            maskImage: 'radial-gradient(circle, black 12%, rgba(0, 0, 0, 0.86) 58%, transparent 96%)',
                            WebkitMaskImage: 'radial-gradient(circle, black 12%, rgba(0, 0, 0, 0.86) 58%, transparent 96%)',
                        }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.12 }}
                        transition={{ duration: 1.4, ease: [0.43, 0.13, 0.23, 0.96] }}
                        aria-hidden="true"
                    >
                        <SpiralImages speed={0.85} imageSize={170} sizeAttenuation={1.4} />
                    </motion.div>

                    {/* Center Logo */}
                    <motion.div
                        className="w-[260px] sm:w-[320px] md:w-[380px]"
                        style={{ zIndex: 20 }}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                        }}
                        transition={{
                            opacity: { duration: 0.7, delay: 1.0, ease: [0.43, 0.13, 0.23, 0.96] },
                            scale: { duration: 0.7, delay: 1.0, ease: [0.43, 0.13, 0.23, 0.96] },
                        }}
                    >
                        <img
                            src="/tanya-logo.png"
                            alt="Tanya Ewen"
                            className="w-full h-auto"
                        />
                    </motion.div>

                    {/* Bottom Text */}
                    <AnimatePresence>
                        {textVisible && (
                            <motion.p
                                className="absolute bottom-12 left-0 right-0 text-center text-xs tracking-[0.2em] uppercase text-[#1a1a1a]/50 font-sans font-light"
                                style={{ zIndex: 20 }}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                transition={{ duration: 0.6, ease: 'easeOut' }}
                            >
                                Press any key to close this page
                            </motion.p>
                        )}
                    </AnimatePresence>
                </motion.div>
            ) : null}
        </AnimatePresence>
    );
}
