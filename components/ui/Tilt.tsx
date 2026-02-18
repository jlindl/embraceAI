"use client";

import React, { useRef, useState, MouseEvent, useCallback } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

interface TiltProps {
    children: React.ReactNode;
    className?: string;
    rotationFactor?: number;
    perspective?: number;
}

export const Tilt = ({
    children,
    className,
    rotationFactor = 15,
    perspective = 1000,
}: TiltProps) => {
    const ref = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 300, damping: 30 });
    const mouseY = useSpring(y, { stiffness: 300, damping: 30 });

    const rotateX = useMotionTemplate`calc(${mouseY} * ${-rotationFactor}deg)`;
    const rotateY = useMotionTemplate`calc(${mouseX} * ${rotationFactor}deg)`;

    const handleMouseMove = useCallback((e: MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseXPos = e.clientX - rect.left;
        const mouseYPos = e.clientY - rect.top;

        const xPct = (mouseXPos / width - 0.5) * 2;
        const yPct = (mouseYPos / height - 0.5) * 2;

        x.set(xPct);
        y.set(yPct);
    }, [x, y]);

    const handleMouseLeave = useCallback(() => {
        x.set(0);
        y.set(0);
    }, [x, y]);

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                transformStyle: "preserve-3d",
                perspective: perspective,
                rotateX,
                rotateY,
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
};
