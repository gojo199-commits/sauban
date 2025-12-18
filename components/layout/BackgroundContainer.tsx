'use client';

import { ReactNode } from 'react';

interface BackgroundContainerProps {
    children: ReactNode;
}

export default function BackgroundContainer({ children }: BackgroundContainerProps) {
    return (
        <div className="relative min-h-screen">
            {/* Video Background */}
            <video
                autoPlay
                muted
                loop
                playsInline
                className="fixed top-0 left-0 w-full h-full object-cover -z-20 pointer-events-none"
            >
                <source src="/bg-video.mp4.mp4" type="video/mp4" />
            </video>

            {/* Dark Overlay to ensure content readability */}
            <div className="fixed top-0 left-0 w-full h-full bg-black/50 -z-10 pointer-events-none" />

            {/* Animation overlays and content */}
            <div className="relative z-10">
                {children}
            </div>
        </div>
    );
}
