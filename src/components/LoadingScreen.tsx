'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { CSSProperties } from 'react';

const collageVideos = [0, 4, 2, 7, 1, 6, 3, 5];

const positions = [
  { className: 'absolute top-[7%] left-[7%] w-[132px] h-[190px] md:w-[190px] md:h-[275px]', opacity: 0.5, delay: 0, duration: 12, driftX: 18, driftY: 12, rotation: -2, scale: 1.03 },
  { className: 'absolute top-[9%] right-[10%] w-[124px] h-[178px] md:w-[178px] md:h-[256px]', opacity: 0.38, delay: 0.7, duration: 14, driftX: -16, driftY: 16, rotation: 2, scale: 1.02 },
  { className: 'absolute bottom-[8%] left-[12%] w-[126px] h-[180px] md:w-[182px] md:h-[262px]', opacity: 0.34, delay: 1.2, duration: 13, driftX: 14, driftY: -16, rotation: 2, scale: 1.04 },
  { className: 'absolute bottom-[9%] right-[11%] w-[132px] h-[190px] md:w-[190px] md:h-[275px]', opacity: 0.3, delay: 0.35, duration: 15, driftX: -18, driftY: -12, rotation: -2, scale: 1.03 },
  { className: 'absolute top-[34%] left-[2%] w-[108px] h-[156px] md:w-[156px] md:h-[226px]', opacity: 0.28, delay: 1.8, duration: 16, driftX: 12, driftY: 10, rotation: -3, scale: 1.02 },
  { className: 'absolute top-[31%] right-[3%] w-[112px] h-[162px] md:w-[162px] md:h-[234px]', opacity: 0.3, delay: 1.45, duration: 17, driftX: -12, driftY: 14, rotation: 3, scale: 1.02 },
  { className: 'absolute top-[4%] left-[40%] w-[100px] h-[144px] md:w-[144px] md:h-[208px]', opacity: 0.25, delay: 2.1, duration: 18, driftX: 10, driftY: 8, rotation: 2, scale: 1.02 },
  { className: 'absolute bottom-[4%] right-[39%] w-[104px] h-[150px] md:w-[150px] md:h-[216px]', opacity: 0.24, delay: 2.5, duration: 19, driftX: -10, driftY: -8, rotation: -2, scale: 1.02 },
];

const collageKeyframes = `
@keyframes collage-drift {
  0%, 100% {
    opacity: 0;
    transform: translate3d(0, 0, 0) rotate(0deg) scale(0.96);
  }
  14% {
    opacity: var(--target-opacity);
  }
  50% {
    opacity: var(--target-opacity);
    transform: translate3d(var(--drift-x), var(--drift-y), 0) rotate(var(--rotation)) scale(var(--scale));
  }
  86% {
    opacity: var(--target-opacity);
  }
}
@media (prefers-reduced-motion: reduce) {
  .loading-collage-tile {
    animation: none !important;
    opacity: var(--target-opacity) !important;
    transform: none !important;
  }
}
`;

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
                    <style>{collageKeyframes}</style>

                    {/* Floating collage */}
                    {positions.map((pos, i) => {
                        const tileStyle = {
                            '--target-opacity': pos.opacity,
                            '--drift-x': `${pos.driftX}px`,
                            '--drift-y': `${pos.driftY}px`,
                            '--rotation': `${pos.rotation}deg`,
                            '--scale': pos.scale,
                            animation: `collage-drift ${pos.duration}s cubic-bezier(0.45, 0, 0.55, 1) ${pos.delay}s infinite`,
                            animationFillMode: 'both',
                            willChange: 'transform, opacity',
                            backfaceVisibility: 'hidden',
                        } as CSSProperties;

                        return (
                            <div key={i} className={`${pos.className} loading-collage-tile`} style={tileStyle}>
                                <video
                                    src={`/videos/opt${collageVideos[i] + 1}.mp4`}
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    preload="auto"
                                    disableRemotePlayback
                                    className="h-full w-full object-cover"
                                />
                            </div>
                        );
                    })}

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
