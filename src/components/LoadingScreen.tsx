'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const videoCount = 8;
const slotCount = 10;

const positions = [
  { className: 'absolute top-[6%] left-[8%] w-[160px] h-[160px] md:w-[220px] md:h-[220px] object-cover', opacity: 0.55, delay: 0, animDelay: '-6s', duration: 13, direction: 'down' as const },
  { className: 'absolute top-[2%] right-[12%] w-[150px] h-[150px] md:w-[200px] md:h-[200px] object-cover', opacity: 0.4, delay: 0.3, animDelay: '-6s', duration: 11, direction: 'up' as const },
  { className: 'absolute bottom-[6%] left-[4%] w-[150px] h-[150px] md:w-[210px] md:h-[210px] object-cover', opacity: 0.35, delay: 0.6, animDelay: '-14s', duration: 12, direction: 'up' as const },
  { className: 'absolute bottom-[8%] right-[18%] w-[140px] h-[140px] md:w-[190px] md:h-[190px] object-cover', opacity: 0.3, delay: 0.5, animDelay: '-4s', duration: 10, direction: 'down' as const },
  { className: 'absolute top-[8%] right-[2%] w-[130px] h-[130px] md:w-[170px] md:h-[170px] object-cover', opacity: 0.2, delay: 0.9, animDelay: '-18s', duration: 9, direction: 'down' as const },
  { className: 'absolute top-[22%] left-[36%] w-[150px] h-[150px] md:w-[200px] md:h-[200px] object-cover', opacity: 0.45, delay: 0.2, animDelay: '-2s', duration: 14, direction: 'up' as const },
  { className: 'absolute top-[4%] left-[45%] w-[130px] h-[130px] md:w-[180px] md:h-[180px] object-cover', opacity: 0.35, delay: 0.7, animDelay: '-10s', duration: 12, direction: 'down' as const },
  { className: 'absolute top-[38%] right-[4%] w-[140px] h-[140px] md:w-[190px] md:h-[190px] object-cover', opacity: 0.4, delay: 0.4, animDelay: '-8s', duration: 11, direction: 'up' as const },
  { className: 'absolute bottom-[20%] right-[36%] w-[150px] h-[150px] md:w-[200px] md:h-[200px] object-cover', opacity: 0.3, delay: 0.8, animDelay: '-3s', duration: 13, direction: 'down' as const },
  { className: 'absolute bottom-[14%] left-[40%] w-[140px] h-[140px] md:w-[190px] md:h-[190px] object-cover', opacity: 0.35, delay: 1.0, animDelay: '-16s', duration: 10, direction: 'up' as const },
];

function shuffleVideos(): number[] {
  const pool = Array.from({ length: videoCount }, (_, i) => i);
  const result: number[] = [];
  for (let i = 0; i < slotCount; i++) {
    const idx = Math.floor(Math.random() * pool.length);
    result.push(pool[idx]);
  }
  return result;
}

const randomVideos = shuffleVideos();

const scrollKeyframes = `
@keyframes scroll-down {
  from { transform: translate3d(0, -100vh, 0); }
  to { transform: translate3d(0, 100vh, 0); }
}
@keyframes scroll-up {
  from { transform: translate3d(0, 100vh, 0); }
  to { transform: translate3d(0, -100vh, 0); }
}
@keyframes fade-in {
  from { opacity: 0; }
  to { opacity: var(--target-opacity); }
}
`;

export default function LoadingScreen() {
    const [show, setShow] = useState(true);
    const [textVisible, setTextVisible] = useState(false);
    const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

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

        positions.forEach((pos, i) => {
            setTimeout(() => {
                videoRefs.current[i]?.play().catch(() => {});
            }, pos.delay * 1000);
        });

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
                    <style>{scrollKeyframes}</style>

                    {/* Floating Videos */}
                    {positions.map((pos, i) => (
                        <div
                            key={i}
                            className={pos.className}
                            style={{
                                '--target-opacity': pos.opacity,
                                opacity: 0,
                                animation: `${pos.direction === 'down' ? 'scroll-down' : 'scroll-up'} ${pos.duration}s linear ${pos.animDelay} infinite, fade-in 0.6s ease-out ${pos.delay}s forwards`,
                                willChange: 'transform, opacity',
                                backfaceVisibility: 'hidden',
                            } as React.CSSProperties}
                        >
                            <video
                                ref={el => { videoRefs.current[i] = el; }}
                                src={`/videos/opt${randomVideos[i] + 1}.mp4`}
                                loop
                                muted
                                playsInline
                                disableRemotePlayback
                                className="w-full h-full object-cover"
                            />
                        </div>
                    ))}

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
