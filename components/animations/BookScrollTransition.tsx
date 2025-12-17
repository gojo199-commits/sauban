'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

interface BookScrollTransitionProps {
    hero: React.ReactNode;
    features: React.ReactNode;
}

export default function BookScrollTransition({ hero, features }: BookScrollTransitionProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const smoothProgress = useSpring(scrollYProgress, {
        mass: 0.1,
        stiffness: 100,
        damping: 20,
        restDelta: 0.001
    });

    // Mobile Fallback: Just render them stacked
    if (isMobile) {
        return (
            <div className="flex flex-col relative z-20">
                <div className="w-full relative">{hero}</div>
                <div className="w-full relative bg-white/5 backdrop-blur-xl border-t border-white/10">{features}</div>
            </div>
        );
    }

    // Desktop Book Effect
    // Page 1 (Hero) animations
    const heroX = useTransform(smoothProgress, [0, 1], ["0%", "-50%"]); // Slide out partially
    const heroRotateY = useTransform(smoothProgress, [0, 1], [0, -5]);
    const heroOpacity = useTransform(smoothProgress, [0, 0.8], [1, 0.4]);
    const heroScale = useTransform(smoothProgress, [0, 1], [1, 0.9]);

    // Page 2 (Features) animations
    const featuresX = useTransform(smoothProgress, [0, 1], ["100%", "0%"]);
    const featuresRotateY = useTransform(smoothProgress, [0, 1], [10, 0]);
    const spineShadowOpacity = useTransform(smoothProgress, [0, 1], [0, 0.5]);

    return (
        <div
            ref={containerRef}
            className="relative h-[250vh]"
        >
            <div className="sticky top-0 h-screen w-full overflow-hidden perspective-container" style={{ perspective: '2000px' }}>

                {/* Page 1: Hero Layer */}
                <motion.div
                    style={{
                        x: heroX,
                        rotateY: heroRotateY,
                        opacity: heroOpacity,
                        scale: heroScale,
                        transformOrigin: "left center",
                        willChange: "transform",
                        zIndex: 10
                    }}
                    className="absolute inset-0 w-full h-full bg-slate-950" // Ensure background to hide what's behind
                >
                    {hero}

                    {/* Shadow overlay for depth as it turns away */}
                    <motion.div
                        style={{ opacity: smoothProgress }}
                        className="absolute inset-0 bg-black/40 pointer-events-none"
                    />
                </motion.div>

                {/* Page 2: Features Layer - Slides in from right */}
                <motion.div
                    style={{
                        x: featuresX,
                        rotateY: featuresRotateY,
                        transformOrigin: "left center",
                        willChange: "transform",
                        zIndex: 20,
                        transformStyle: "preserve-3d" // For the spine curl effect
                    }}
                    className="absolute inset-0 w-full h-full flex items-center justify-center bg-slate-950 shadow-2xl"
                >
                    {/* "Spine" Shadow/Gradient on the left edge */}
                    <motion.div
                        style={{ opacity: spineShadowOpacity }}
                        className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-black/50 to-transparent pointer-events-none z-30"
                    />

                    <div className="w-full h-full overflow-y-auto custom-scrollbar">
                        {features}
                    </div>
                </motion.div>

            </div>
        </div>
    );
}
