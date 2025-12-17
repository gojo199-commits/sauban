'use client';

import { useRef, ReactNode } from 'react';
import { motion, useInView } from 'framer-motion';
import { ANIMATION_CONFIG } from '@/config/animationConfig';

type RevealDirection =
    | 'up'
    | 'down'
    | 'left'
    | 'right'
    | 'zoom'
    | 'zoom-in'
    | 'zoom-out'
    | 'rotate-in'
    | 'slide-diagonal'
    | 'book-enter';

interface ScrollRevealProps {
    children: ReactNode;
    direction?: RevealDirection;
    delay?: number;
    className?: string;
}

export default function ScrollReveal({
    children,
    direction = 'up',
    delay = 0,
    className = '',
}: ScrollRevealProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, {
        once: true,
        amount: ANIMATION_CONFIG.scroll.sectionRevealThreshold
    });

    const directionOffset: Record<RevealDirection, { x: number; y: number; scale: number; rotate: number; rotateY?: number }> = {
        up: { y: 50, x: 0, scale: 1, rotate: 0 },
        down: { y: -50, x: 0, scale: 1, rotate: 0 },
        left: { x: 50, y: 0, scale: 1, rotate: 0 },
        right: { x: -50, y: 0, scale: 1, rotate: 0 },
        zoom: { x: 0, y: 0, scale: 0.8, rotate: 0 },
        'zoom-in': { x: 0, y: 0, scale: 0.8, rotate: 0 },
        'zoom-out': { x: 0, y: 0, scale: 1.2, rotate: 0 },
        'rotate-in': { x: 0, y: 20, scale: 1, rotate: -5, rotateY: 0 },
        'slide-diagonal': { x: -50, y: 50, scale: 1, rotate: 0, rotateY: 0 },
        'book-enter': { x: 100, y: 0, scale: 1, rotate: 0, rotateY: 90 }, // Enters from right, rotating flat
    };

    const initial = directionOffset[direction];

    return (
        <motion.div
            ref={ref}
            className={className}
            initial={{
                opacity: 0,
                x: initial.x,
                y: initial.y,
                scale: initial.scale,
                rotate: initial.rotate,
                rotateY: initial.rotateY,
                transformPerspective: 1000,
                transformOrigin: 'left center', // Pivot like a book spine
                filter: 'blur(4px)',
            }}
            animate={isInView ? {
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
                rotate: 0,
                rotateY: 0,
                filter: 'blur(0px)',
            } : {}}
            transition={{
                duration: 0.8, // Slower for the heavy book feel
                delay,
                ease: [0.22, 1, 0.36, 1],
            }}
            style={{ willChange: 'transform, opacity', transformStyle: 'preserve-3d' }}
        >
            {children}
        </motion.div>
    );
}
