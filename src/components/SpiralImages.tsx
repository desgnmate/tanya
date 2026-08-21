'use client';

import { useEffect, useRef } from 'react';

const TWO_PI = Math.PI * 2;

const DEFAULT_IMAGES = [
    '/projects/personal-branding/branding-4/0T0A0349EDIT.jpg',
    '/projects/personal-branding/branding-5/DSCF3752-2.jpg',
    '/projects/lifestyle/lifestyle addition.png',
    '/projects/lifestyle/lifestyle additon 2.png',
    '/projects/lifestyle/lifestyle-2/0T0A5929-2-2.jpg',
    '/projects/lifestyle/lifestyle-3/0T0A6733.jpg',
    '/projects/lifestyle/1950_s-shoot/_TO19155.jpg',
    '/projects/personal-branding/branding addition.jpeg',
] as const;

interface SpiralImagesProps {
    images?: readonly string[];
    turns?: number;
    speed?: number;
    spacing?: number;
    spread?: number;
    sizeAttenuation?: number;
    imageSize?: number;
    fadeIn?: number;
    fadeOut?: number;
    cornerRadius?: number;
    className?: string;
}

export default function SpiralImages({
    images = DEFAULT_IMAGES,
    turns = 3.5,
    speed = 2,
    spacing = 5,
    spread = 6,
    sizeAttenuation = 2,
    imageSize = 200,
    fadeIn = 20,
    fadeOut = 8,
    cornerRadius = 5,
    className = '',
}: SpiralImagesProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const rafRef = useRef(0);
    const progressRef = useRef(0);
    const lastRef = useRef(0);
    const imageElementsRef = useRef<(HTMLImageElement | null)[]>([]);
    const srcKey = (images.length > 0 ? images : DEFAULT_IMAGES).join('\u001f');

    useEffect(() => {
        imageElementsRef.current = srcKey.split('\u001f').map((src) => {
            if (!src) return null;

            const image = new Image();
            image.src = src;
            return image;
        });
    }, [srcKey]);

    useEffect(() => {
        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;

        const context = canvas.getContext('2d');
        if (!context) return;

        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let width = 0;
        let height = 0;

        const resize = () => {
            width = container.clientWidth || 600;
            height = container.clientHeight || 600;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
        };

        resize();
        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(container);

        const spiral = (position: number, radius: number) => {
            const angle = position * turns * TWO_PI;
            const distance = radius * (1 - position);
            return {
                x: distance * Math.cos(angle),
                y: -distance * Math.sin(angle),
            };
        };

        // Equal arc-length spacing prevents cards from bunching near the center.
        const sampleCount = 2000;
        const cumulativeLength = new Float32Array(sampleCount + 1);
        let previousPoint = spiral(0, 1);

        for (let index = 1; index <= sampleCount; index += 1) {
            const point = spiral(index / sampleCount, 1);
            const dx = point.x - previousPoint.x;
            const dy = point.y - previousPoint.y;
            cumulativeLength[index] = cumulativeLength[index - 1] + Math.hypot(dx, dy);
            previousPoint = point;
        }

        const totalLength = cumulativeLength[sampleCount] || 1;
        const lookupSize = 1024;
        const positionForArc = new Float32Array(lookupSize + 1);
        let sampleIndex = 0;

        for (let arcIndex = 0; arcIndex <= lookupSize; arcIndex += 1) {
            const target = (arcIndex / lookupSize) * totalLength;
            while (
                sampleIndex < sampleCount &&
                cumulativeLength[sampleIndex + 1] < target
            ) {
                sampleIndex += 1;
            }

            const segmentLength =
                cumulativeLength[sampleIndex + 1] - cumulativeLength[sampleIndex];
            const segmentProgress = segmentLength > 0
                ? (target - cumulativeLength[sampleIndex]) / segmentLength
                : 0;
            positionForArc[arcIndex] = (sampleIndex + segmentProgress) / sampleCount;
        }

        const arcToPosition = (arc: number) => {
            const lookupPosition = Math.max(0, Math.min(lookupSize, arc * lookupSize));
            const index = Math.floor(lookupPosition);
            const start = positionForArc[index];
            const end = positionForArc[Math.min(index + 1, lookupSize)];
            return start + (end - start) * (lookupPosition - index);
        };

        const roundedRect = (
            x: number,
            y: number,
            rectWidth: number,
            rectHeight: number,
            radius: number,
        ) => {
            const adjustedRadius = Math.min(radius, rectWidth / 2, rectHeight / 2);
            context.beginPath();
            context.moveTo(x + adjustedRadius, y);
            context.arcTo(x + rectWidth, y, x + rectWidth, y + rectHeight, adjustedRadius);
            context.arcTo(
                x + rectWidth,
                y + rectHeight,
                x,
                y + rectHeight,
                adjustedRadius,
            );
            context.arcTo(x, y + rectHeight, x, y, adjustedRadius);
            context.arcTo(x, y, x + rectWidth, y, adjustedRadius);
            context.closePath();
        };

        const draw = (now: number) => {
            const delta = lastRef.current ? (now - lastRef.current) / 1000 : 0;
            lastRef.current = now;

            if (!reduceMotion) {
                progressRef.current = (
                    progressRef.current + speed * Math.min(delta, 0.1)
                ) % 100;
            }

            context.setTransform(dpr, 0, 0, dpr, 0, 0);
            context.clearRect(0, 0, width, height);

            const centerX = width / 2;
            const centerY = height / 2;
            const radius = 0.48 * Math.min(width, height) * (1 + (spread - 1) * 0.18);
            const imageElements = imageElementsRef.current;
            const imageCount = imageElements.length || 1;
            const stepFraction = Math.max(0.005, (spacing * 0.5) / 100);
            const slotCount = Math.min(400, Math.ceil(1 / stepFraction) + 2);
            const baseProgress = progressRef.current / 100;
            const responsiveImageSize = Math.min(imageSize, Math.min(width, height) * 0.22);

            const cards: { arc: number; position: number; imageIndex: number }[] = [];
            for (let index = 0; index < slotCount; index += 1) {
                const arc = ((baseProgress + index * stepFraction) % 1 + 1) % 1;
                cards.push({
                    arc: arc * 100,
                    position: arcToPosition(arc),
                    imageIndex: index % imageCount,
                });
            }
            cards.sort((a, b) => a.position - b.position);

            cards.forEach(({ arc, position, imageIndex }) => {
                const point = spiral(position, radius);
                const distance = Math.hypot(point.x, point.y);
                let opacity = 1;

                if (arc < fadeIn) opacity = arc / fadeIn;
                else if (fadeOut > 0 && arc > 100 - fadeOut) {
                    opacity = (100 - arc) / fadeOut;
                }
                if (opacity < 0.01) return;

                const scale = sizeAttenuation > 0
                    ? Math.pow(Math.min(distance / radius, 1), sizeAttenuation * 0.5)
                    : 1;
                const nextPoint = spiral(Math.min(position + 0.001, 1), radius);
                const angle = Math.atan2(nextPoint.y - point.y, nextPoint.x - point.x);
                const image = imageElements[imageIndex];
                const isReady = image?.complete && image.naturalWidth > 0;
                if (!image || !isReady) return;

                const aspectRatio = image.naturalWidth / image.naturalHeight;
                let cardWidth = responsiveImageSize * scale;
                let cardHeight = cardWidth / aspectRatio;
                if (aspectRatio < 1) {
                    cardHeight = responsiveImageSize * scale;
                    cardWidth = cardHeight * aspectRatio;
                }

                const corner = (cornerRadius / 20) * (Math.min(cardWidth, cardHeight) / 2);
                context.save();
                context.translate(centerX + point.x, centerY + point.y);
                context.rotate(angle);
                context.globalAlpha = opacity;
                roundedRect(-cardWidth / 2, -cardHeight / 2, cardWidth, cardHeight, corner);
                context.clip();
                context.drawImage(image, -cardWidth / 2, -cardHeight / 2, cardWidth, cardHeight);
                context.restore();
            });

            rafRef.current = requestAnimationFrame(draw);
        };

        lastRef.current = 0;
        rafRef.current = requestAnimationFrame(draw);

        return () => {
            cancelAnimationFrame(rafRef.current);
            resizeObserver.disconnect();
        };
    }, [
        cornerRadius,
        fadeIn,
        fadeOut,
        imageSize,
        sizeAttenuation,
        spacing,
        speed,
        spread,
        srcKey,
        turns,
    ]);

    return (
        <div
            ref={containerRef}
            className={`relative h-full w-full overflow-hidden ${className}`}
            aria-hidden="true"
        >
            <canvas ref={canvasRef} className="block" />
        </div>
    );
}
