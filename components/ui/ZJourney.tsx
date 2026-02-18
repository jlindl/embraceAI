"use client";
import React, { useRef, useMemo } from "react";
import { useScroll, useTransform, motion, MotionValue, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";
import { BackgroundBeams } from "./BackgroundBeams";

export const ZJourney = ({
    content,
    footer,
}: {
    content: {
        title: string;
        description: string;
        content?: React.ReactNode | any;
        color?: string;
        bgGradient?: string;
    }[];
    footer?: React.ReactNode;
}) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // PHYSICS: Add spring physics to the scroll progress
    // This creates the "weight" and smoothness - no jittery direct mapping
    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    const totalItems = content.length + (footer ? 1 : 0);

    return (
        <div
            ref={containerRef}
            className="relative w-full bg-black"
            style={{ height: `${totalItems * 150}vh` }} // Increased height for footer
        >
            <div className="sticky top-0 h-screen w-full overflow-hidden perspective-[1000px]">
                {/* Deep Space Background */}
                <div className="absolute inset-0 z-0 bg-black">
                    <BackgroundBeams className="opacity-40" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000_100%)]" />
                    {/* Stars / Dust */}
                    <motion.div
                        style={{ opacity: useTransform(smoothProgress, [0, 1], [0.3, 0.8]) }}
                        className="absolute inset-0 bg-[url('/noise.svg')] opacity-20 mix-blend-overlay"
                    />
                </div>

                {/* The Tunnel Items */}
                <div className="relative h-full w-full flex items-center justify-center transform-style-3d">
                    {content.map((item, index) => {
                        const step = 1 / totalItems;
                        // Overlap previous and next slightly. Items are active in their slot.
                        const start = Math.max(0, index * step - 0.15);
                        const end = Math.min(1, (index + 1) * step + 0.15);

                        return (
                            <JourneyItem
                                key={index}
                                item={item}
                                index={index}
                                range={[index * step, (index + 1) * step]}
                                progress={smoothProgress}
                                total={content.length}
                            />
                        );
                    })}

                    {/* THE FINAL DESTINATION / FOOTER */}
                    {footer && (
                        <JourneyFooter
                            content={footer}
                            range={[1 - (1 / totalItems), 1]}
                            progress={smoothProgress}
                        />
                    )}

                </div>

                {/* HUD Overlay / Progress */}
                <motion.div
                    style={{ opacity: useTransform(smoothProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]) }} // Fade out at very end
                    className="absolute bottom-10 left-10 z-50 font-mono text-xs text-white/30 backdrop-blur-md bg-black/20 p-4 rounded-xl border border-white/5"
                >
                    <div className="flex items-center gap-2 mb-2">
                        <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_#10b981]" />
                        <span className="tracking-widest">INERTIAL DAMPENERS: ACTIVE</span>
                    </div>
                    <div className="flex gap-4 text-white/50">
                        <span>Z-POS: <NumberTicker value={smoothProgress} /></span>
                        <span>VELOCITY: MACH 10</span>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

// Helper for the number ticker
const NumberTicker = ({ value }: { value: MotionValue<number> }) => {
    const ref = useRef<HTMLSpanElement>(null);
    useMemo(() => value.on("change", (v) => {
        if (ref.current) {
            ref.current.textContent = (v * 100).toFixed(2);
        }
    }), [value]);
    return <span ref={ref}>0.00</span>;
}

const JourneyItem = ({
    item,
    index,
    range,
    progress,
    total
}: {
    item: any;
    index: number;
    range: [number, number];
    progress: MotionValue<number>;
    total: number;
}) => {
    const [startSlot, endSlot] = range;

    const mid = (startSlot + endSlot) / 2;
    const spread = 1 / (total + 1); // Nominal width

    // Appear range: It should start appearing 2 slots before
    const entry = Math.max(0, mid - spread * 2.5);
    const focus = mid;
    const exit = Math.min(1, mid + spread * 1.5);

    const opacity = useTransform(progress, [entry, mid - spread / 2, mid + spread / 2, exit], [0, 1, 1, 0]);
    const scale = useTransform(progress, [entry, focus, exit], [0.4, 1, 3]);
    const zIndex = useTransform(progress, (v) => {
        if (v > focus - spread / 2) return 50 + index;
        return index;
    });
    const blur = useTransform(progress, [entry, focus - spread / 2, focus + spread / 2, exit], ["10px", "0px", "0px", "20px"]);

    return (
        <motion.div
            className="absolute inset-0 flex items-center justify-center pointer-events-none will-change-transform"
            style={{ opacity, scale, filter: useTransform(blur, (b) => `blur(${b})`), zIndex }}
        >
            <div className="w-full max-w-7xl pointer-events-auto px-4 md:px-10">
                <div className={cn(
                    "grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-24 items-center p-8 md:p-16 rounded-[3rem]",
                    "border border-white/10 backdrop-blur-2xl shadow-[0_0_100px_rgba(0,0,0,0.5)] transition-colors duration-500",
                    "bg-black/40"
                )}>
                    {/* Text HUD */}
                    <div className="space-y-8 text-left order-2 md:order-1 relative">
                        <div className="absolute -left-10 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent hidden md:block" />
                        <div className="flex items-center gap-4">
                            <div className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-[10px] md:text-xs font-mono tracking-[0.2em] text-slate-400 uppercase">
                                Sector 0{index + 1}
                            </div>
                        </div>
                        <h2 className={cn("text-4xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br leading-[0.9]", item.color ?? "from-white to-slate-500")}>
                            {item.title}
                        </h2>
                        <p className="text-lg md:text-2xl text-slate-300 font-light leading-relaxed max-w-xl">
                            {item.description}
                        </p>
                    </div>

                    {/* Visual Portal */}
                    <div className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 shadow-2xl order-1 md:order-2 group">
                        <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent to-transparent z-10" />
                        <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent opacity-50 pointer-events-none z-20" />
                        <div className="h-full w-full relative z-0 scale-100 group-hover:scale-105 transition-transform duration-1000">
                            {item.content}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const JourneyFooter = ({
    content,
    range,
    progress
}: {
    content: React.ReactNode;
    range: [number, number];
    progress: MotionValue<number>;
}) => {
    const [start, end] = range;

    // Logic: Appear from distance, lock into place. Do NOT fly past.
    // It should appear shortly before we arrive
    const opacity = useTransform(progress, [start - 0.05, start, end], [0, 1, 1]);
    const scale = useTransform(progress, [start - 0.1, end], [0.6, 1]);
    const blur = useTransform(progress, [start - 0.05, start], ["10px", "0px"]);

    return (
        <motion.div
            className="absolute inset-0 flex items-center justify-center z-[100]"
            style={{
                opacity,
                scale,
                filter: useTransform(blur, (b) => `blur(${b})`),
            }}
        >
            <div className="w-full h-full flex items-center justify-center">
                {content}
            </div>
        </motion.div>
    )
}
