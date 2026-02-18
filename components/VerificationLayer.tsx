'use client';
import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionTemplate, useMotionValue } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ShieldCheck, ScanLine, Lock, AlertTriangle, Binary } from 'lucide-react';

export default function VerificationLayer() {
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
        offset: ['start start', 'end end']
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 70,
        damping: 20,
        restDelta: 0.001
    });

    // --- ANIMATION CONTROLLERS ---

    // 1. The Scanner Line (0 to 100%)
    const scanProgress = useTransform(smoothProgress, [0, 0.7], [0, 1]); // Fast scan in first 70%
    const scannerTop = useTransform(scanProgress, (val) => `${val * 110 - 5}%`); // Overshoot slightly

    // 2. Chaos State (Fade out as scan passes)
    // The mask reveals the "Truth" layer underneath.
    const chaosClipPath = useTransform(scanProgress, (val) => `inset(${val * 100}% 0% 0% 0%)`);

    // 3. Truth Reveal (3D Rotation & Scale)
    // Starts "flat" and rotates up as it's revealed
    const truthRotateX = useTransform(smoothProgress, [0, 0.5], [45, 0]);
    const truthScale = useTransform(smoothProgress, [0, 0.5], [0.9, 1.0]);
    const truthOpacity = useTransform(smoothProgress, [0, 0.2], [0.5, 1]);
    const truthFilter = useTransform(smoothProgress, [0, 0.4], ["brightness(0.5) blur(5px)", "brightness(1) blur(0px)"]);

    // 4. Glitch Text Effects
    const glitchOffset = useTransform(smoothProgress, [0, 1], [-20, 20]);

    return (
        <section ref={containerRef} className="relative w-full h-[400vh] bg-black perspective-1000">

            {/* Sticky Viewport */}
            <div className="sticky top-0 w-full h-screen overflow-hidden bg-black perspective-1000 box-border">

                {/* --- LAYER 1: ABSOLUTE TRUTH (THE DESTINATION) --- */}
                {/* This layer is fixed and "revealed" by the chaos layer sliding away */}
                <motion.div
                    className="absolute inset-0 z-10 flex items-center justify-center overflow-hidden"
                    style={{
                        rotateX: truthRotateX,
                        scale: truthScale,
                        opacity: truthOpacity,
                        filter: truthFilter
                    }}
                >
                    {/* Background Image - Clean */}
                    <div className="absolute inset-0 z-0">
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105"
                            style={{ backgroundImage: 'url(/absolute_truth_structure.png)' }}
                        />
                        <div className="absolute inset-0 bg-cyan-950/20 mix-blend-multiply" />
                        <div className="absolute inset-0 bg-black/40" />

                        {/* Animated Grid Overlay */}
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.1)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_100%)] opacity-30" />
                    </div>

                    {/* Content */}
                    <div className="relative z-20 text-center px-4 max-w-6xl mx-auto">
                        <div className="mb-12 inline-flex items-center gap-3 px-8 py-3 rounded-full bg-cyan-950/80 backdrop-blur-2xl border border-cyan-400/30 shadow-[0_0_50px_rgba(6,182,212,0.4)] animate-in fade-in zoom-in duration-1000">
                            <ShieldCheck className="w-6 h-6 text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
                            <span className="text-sm md:text-base font-mono tracking-[0.4em] text-cyan-100 uppercase font-bold">Verified Architecture</span>
                        </div>

                        <h2 className="relative text-7xl md:text-[10rem] font-black tracking-tighter text-white mb-10 leading-[0.9] mix-blend-screen select-none">
                            <span className="block drop-shadow-[0_0_30px_rgba(6,182,212,0.5)]">ABSOLUTE</span>
                            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-white via-cyan-100 to-cyan-400 drop-shadow-[0_0_60px_rgba(34,211,238,0.6)]">TRUTH</span>
                        </h2>

                        <div className="relative h-px w-full max-w-md bg-gradient-to-r from-transparent via-cyan-500 to-transparent mx-auto mb-12 opacity-80 shadow-[0_0_20px_#22d3ee]">
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-1 bg-cyan-400 blur-sm rounded-full" />
                        </div>

                        <p className="text-xl md:text-3xl text-slate-300 font-light leading-relaxed max-w-4xl mx-auto selection:bg-cyan-500/30">
                            <strong className="text-white font-semibold drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]">Order from chaos.</strong> Validated frameworks are the only defense against entropy. We engineer the immutable laws that govern your AI's intelligence, ensuring every decision is verifiable, safe, and aligned with your supreme objective.
                        </p>
                    </div>
                </motion.div>

                {/* --- LAYER 2: CHAOS / CORRUPTION (THE MASK) --- */}
                {/* This layer sits on top and gets "clipped" away by the scanner */}
                <motion.div
                    className="absolute inset-0 z-30 bg-black pointer-events-none overflow-hidden"
                    style={{
                        clipPath: chaosClipPath
                    }}
                >
                    {/* Chaos Background */}
                    <div className="absolute inset-0 bg-[url('/chaos_layer.png')] bg-cover bg-center opacity-40 scale-110" />
                    <div className="absolute inset-0 bg-red-950/20 mix-blend-overlay" />

                    {/* Glitch Noise Assets */}
                    <div className="absolute inset-0 opacity-20 mix-blend-hard-light" style={{ backgroundImage: 'url(https://grainy-gradients.vercel.app/noise.svg)' }} />
                    <div className="absolute inset-0 bg-black/80" />

                    {/* Drifting "Corrupted" Elements */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center px-4 transform scale-100 blur-[1px]">
                            <div className="inline-flex items-center gap-2 mb-8 px-4 py-1 border border-red-500/30 bg-red-950/50 rounded-full">
                                <AlertTriangle className="w-4 h-4 text-red-500 animate-pulse" />
                                <span className="text-red-500 font-mono tracking-widest text-sm uppercase">System Unstable</span>
                            </div>

                            {/* Glitchy Text Stack */}
                            <div className="relative">
                                <h2 className="text-7xl md:text-[10rem] font-bold tracking-tighter text-white/10 mb-4 scale-y-110 select-none blur-sm">
                                    ABSOLUTE
                                    <br />
                                    TRUTH
                                </h2>

                                {/* Red Shift Layer */}
                                <motion.h2
                                    className="absolute inset-0 text-7xl md:text-[10rem] font-bold tracking-tighter text-red-600/40 mix-blend-screen scale-y-110 select-none"
                                    style={{ x: useTransform(smoothProgress, (latest) => Math.sin(latest * 50) * 10) }}
                                >
                                    ABSOLUTE
                                    <br />
                                    TRUTH
                                </motion.h2>

                                {/* Blue Shift Layer */}
                                <motion.h2
                                    className="absolute inset-0 text-7xl md:text-[10rem] font-bold tracking-tighter text-blue-600/40 mix-blend-screen scale-y-110 select-none"
                                    style={{ x: useTransform(smoothProgress, (latest) => Math.cos(latest * 40) * -10) }}
                                >
                                    ABSOLUTE
                                    <br />
                                    TRUTH
                                </motion.h2>
                            </div>

                            <p className="mt-8 text-xl md:text-2xl text-red-500/50 font-mono max-w-2xl mx-auto break-all">
                                0xERR_CORRUPTION_DETECTED_//STRUCTURE_FRACTURED_0010101
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* --- LAYER 3: THE SCANNER BEAM --- */}
                <motion.div
                    className="absolute left-0 w-full z-50 pointer-events-none"
                    style={{ top: scannerTop }}
                >
                    {/* The Hot Core */}
                    <div className="h-[2px] w-full bg-white shadow-[0_0_20px_rgba(255,255,255,1)]" />

                    {/* The Cyan Glow */}
                    <div className="absolute top-[-2px] left-0 w-full h-[6px] bg-cyan-400 blur-[2px] opacity-80" />

                    {/* Large Glow Trail (Upwards - Cleaning) */}
                    <div className="absolute bottom-0 left-0 w-full h-[30vh] bg-gradient-to-t from-cyan-500/40 via-cyan-900/10 to-transparent" />

                    {/* Bottom Distortion (Downwards - Scanning) */}
                    <div className="absolute top-0 left-0 w-full h-[10px] bg-gradient-to-b from-white/50 to-transparent blur-md transform scale-y-150" />

                    {/* Scanner UI Details */}
                    <div className="absolute right-4 md:right-10 -top-12 flex flex-col items-end gap-1">
                        <div className="flex items-center gap-3">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                            >
                                <ScanLine className="w-5 h-5 text-cyan-400" />
                            </motion.div>
                            <span className="text-xs font-mono text-cyan-300 font-bold bg-black/60 px-3 py-1 border border-cyan-500/40 rounded backdrop-blur">
                                RECONSTRUCTING...
                            </span>
                        </div>
                        <Binary className="w-12 h-4 text-cyan-600/40" />
                    </div>
                </motion.div>

                {/* Progress Indicator (Bottom Left) */}
                <motion.div
                    className="absolute bottom-10 left-10 z-50 font-mono text-sm text-cyan-500/60"
                    style={{ opacity: useTransform(scanProgress, [0.9, 1], [1, 0]) }}
                >
                    INTEGRITY: <motion.span>{useTransform(scanProgress, (val) => `${Math.floor(val * 100)}%`)}</motion.span>
                </motion.div>

            </div>
        </section>
    );
}
