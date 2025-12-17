'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';

interface CrazyFeaturesTransitionProps {
    children: React.ReactNode;
}

export default function CrazyFeaturesTransition({ children }: CrazyFeaturesTransitionProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(containerRef, { once: false, amount: 0.2 });

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    // Smooth out the scroll progress
    const smoothProgress = useSpring(scrollYProgress, {
        mass: 0.1,
        stiffness: 100,
        damping: 20,
        restDelta: 0.001
    });

    // Transform values for the "Crazy" effect
    const entryScale = useTransform(smoothProgress, [0, 0.2, 0.8], [0.8, 1, 1]);
    const entryRotateX = useTransform(smoothProgress, [0, 0.3], [15, 0]);
    const entryOpacity = useTransform(smoothProgress, [0, 0.2], [0, 1]);
    const perspective = useTransform(smoothProgress, [0, 1], ["1000px", "none"]);

    // Floating particles effect
    const y1 = useTransform(smoothProgress, [0, 1], [0, -100]);
    const y2 = useTransform(smoothProgress, [0, 1], [0, -200]);
    const rotate1 = useTransform(smoothProgress, [0, 1], [0, 360]);

    return (
        <div
            ref={containerRef}
            className="relative perspective-container"
            style={{ perspective: '1000px' }}
        >
            <motion.div
                style={{
                    scale: entryScale,
                    rotateX: entryRotateX,
                    opacity: entryOpacity,
                    transformStyle: "preserve-3d",
                }}
                className="w-full relative z-10"
            >
                {children}
            </motion.div>

            {/* Decorative localized background effects for this section transition */}
            <motion.div
                style={{ y: y1, rotate: rotate1, opacity: isInView ? 1 : 0 }}
                className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-gradient-to-r from-purple-500/20 to-blue-500/20 blur-3xl -z-10 pointer-events-none transition-opacity duration-1000"
            />
            <motion.div
                style={{ y: y2, scale: entryScale, opacity: isInView ? 1 : 0 }}
                className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-gradient-to-r from-amber-500/10 to-orange-500/10 blur-3xl -z-10 pointer-events-none transition-opacity duration-1000"
            />
        </div>
    );
}
