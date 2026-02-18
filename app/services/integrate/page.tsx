'use client';

import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValueEvent } from 'framer-motion';
import { Network, Database, Zap, Globe, Search, Cpu, ArrowRight, Layers } from 'lucide-react';
import { cn } from '@/lib/utils';
import Navbar from '@/components/Navbar';
import { Spotlight } from '@/components/ui/Spotlight';

export default function IntegratePage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Smooth scroll
    const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

    // Transformations


    // Turbine Rotation - spins from 0 to -360 as we scroll from 40% to 100% (Starts AFTER logo animation)
    const carouselRotate = useTransform(smoothProgress, [0.4, 1], [0, -360]);

    // Carousel Images
    const carouselImages = [
        "/voice_agent.png", "/lead_gen.png", "/process_auto.png",
        "/voice_agent.png", "/lead_gen.png", "/process_auto.png" // Double for loop
    ];

    // --- SCROLL ANIMATION: LIFT & RE-PLACE ---
    // 0.0 -> 0.25: Transformation Phase

    // 1. Left Content Fades Out
    const leftContentOpacity = useTransform(smoothProgress, [0, 0.15], [1, 0]);
    const leftContentX = useTransform(smoothProgress, [0, 0.15], ["0%", "-20%"]); // Slide out slightly

    // 2. Lockup Animation (Right Column Stack moves together to Center)
    // Moves from Right Column Center -> Screen Center & Lifts Up
    const stackX = useTransform(smoothProgress, [0, 0.35], ["0%", "-55%"]); // Move Left ~50-60% of column width to hit center
    const stackY = useTransform(smoothProgress, [0, 0.35], ["0%", "-20%"]); // Lift slightly
    const stackScale = useTransform(smoothProgress, [0, 0.35], [1, 1.1]); // Grow slightly to emphasize header feel?

    return (
        <div ref={containerRef} className="relative w-full h-[400vh] bg-neutral-950 text-white">
            <Navbar />

            {/* STICKY CONTAINER: Keeps everything in view while we scroll the 400vh track */}
            <div className="sticky top-0 h-screen w-full perspective-[2000px] overflow-hidden">

                {/* BACKGROUND LAYERS - DARK MODE */}
                <div className="absolute inset-0 z-0 bg-black">
                    <img
                        src="/chromebg.png"
                        alt="Background"
                        className="absolute inset-0 w-full h-full object-cover opacity-80"
                    />

                    {/* Ambient Glows simulating liquid metal reflections */}
                    <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-indigo-500/10 blur-[120px] rounded-full mix-blend-screen animate-pulse" />
                    <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-500/10 blur-[120px] rounded-full mix-blend-screen animate-pulse delay-1000" />
                </div>


                {/* HERO SECTION - SPLIT LAYOUT */}
                <div
                    className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none"
                >
                    <div className="w-full max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center h-full">

                        {/* LEFT COLUMN: Text + Carousel */}
                        <motion.div
                            style={{ opacity: leftContentOpacity, x: leftContentX }}
                            className="flex flex-col gap-8"
                        >
                            <div className="space-y-2">
                                <h2 className="text-xl md:text-2xl font-light text-indigo-400 tracking-[0.2em] uppercase">
                                    System Integration
                                </h2>
                                <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight tracking-tighter">
                                    Unified <br />
                                    Intelligence
                                </h1>
                            </div>

                            {/* Automated Carousel */}
                            <div className="w-full overflow-hidden relative h-[200px] rounded-2xl border border-white/10 bg-black/50 backdrop-blur-sm">
                                <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-black to-transparent z-10" />
                                <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-black to-transparent z-10" />

                                <motion.div
                                    className="flex items-center gap-4 absolute top-4 left-0 h-[168px]"
                                    animate={{ x: ["0%", "-50%"] }}
                                    transition={{ duration: 20, ease: "linear", repeat: Infinity }}
                                >
                                    {carouselImages.map((src, idx) => (
                                        <div key={idx} className="w-[300px] h-full flex-shrink-0 rounded-xl overflow-hidden border border-white/5 bg-neutral-900/50">
                                            <img src={src} alt="Carousel" className="w-full h-full object-cover opacity-70" />
                                        </div>
                                    ))}
                                </motion.div>
                            </div>
                        </motion.div>

                        {/* RIGHT COLUMN: Logo + Icon + Text */}
                        <motion.div
                            style={{ x: stackX, y: stackY, scale: stackScale }}
                            className="flex flex-col items-center justify-center relative"
                        >

                            {/* Main Icon - Replaces Logo */}
                            <motion.img
                                src="/integrateicon.png"
                                alt="Integrate Icon"
                                className="w-[300px] md:w-[500px] object-contain drop-shadow-[0_0_30px_rgba(255,255,255,0.2)] z-10 saturate-0 brightness-200"
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 1, ease: "easeOut" }}
                            />

                            {/* Text Underneath */}
                            <motion.h1
                                className="text-6xl md:text-8xl font-bold text-white tracking-tighter mt-4 md:-mt-8 relative z-20 drop-shadow-2xl"
                            >
                                Integrate
                            </motion.h1>
                        </motion.div>

                    </div>
                </div>

                {/* TURBINE SECTION - Rotates In (Starts AFTER Lockup formed) */}
                <motion.div
                    className="absolute inset-0 flex items-center justify-center z-20"
                    style={{ opacity: useTransform(smoothProgress, [0.35, 0.5], [0, 1]) }}
                >
                    <motion.div
                        style={{ rotateY: carouselRotate, transformStyle: "preserve-3d" }}
                        className="relative w-[600px] h-[400px] md:w-[800px] md:h-[600px] will-change-transform"
                    >
                        {[
                            {
                                title: "Voice Agents",
                                img: "/voice_agent.png",
                                rotation: 0,
                                frontDesc: "AI-driven voice synthesis for natural, real-time conversations.",
                                desc: "Deploy human-like AI voice assistants that handle customer support, outbound sales, and appointment booking 24/7. Our models capture nuance, emotion, and context.",
                                cta: "HEAR DEMO",
                                premiumClass: "shadow-indigo-500/20"
                            },
                            {
                                title: "Lead Generation",
                                img: "/lead_gen.png",
                                rotation: 120,
                                frontDesc: "Autonomous pipeline agents that scout and qualify prospects.",
                                desc: "Synthesize high-intent leads by cross-referencing global data sources. Our agents automate outreach, qualification, and meeting scheduling without human intervention.",
                                cta: "START ENGINE",
                                premiumClass: "shadow-cyan-500/20"
                            },
                            {
                                title: "Process Automation",
                                img: "/process_auto.png",
                                rotation: 240,
                                frontDesc: "Self-healing workflows for enterprise operations.",
                                desc: "End-to-end workflow automation that interacts with your existing stack. Eliminate manual data entry, optimize supply chains, and reduce operational overhead.",
                                cta: "AUTOMATE NOW",
                                premiumClass: "shadow-purple-500/20"
                            }
                        ].map((item, i) => (
                            <div
                                key={i}
                                className="absolute inset-0 flex items-center justify-center backface-hidden"
                                style={{
                                    transform: `rotateY(${item.rotation}deg) translateZ(700px)`
                                }}
                            >
                                <TurbineCard item={item} />
                            </div>
                        ))}
                    </motion.div>
                </motion.div>

            </div>
        </div>
    );
}

function TurbineCard({ item }: { item: any }) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className="w-[320px] h-[500px] md:w-[500px] md:h-[750px] perspective-[1000px] group cursor-pointer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <motion.div
                className="w-full h-full relative preserve-3d transition-all duration-700 ease-out"
                animate={{ rotateY: isHovered ? 180 : 0 }}
            >
                {/* FRONT FACE */}
                <div className={`absolute inset-0 backface-hidden rounded-3xl overflow-hidden border border-white/10 bg-black/80 backdrop-blur-md shadow-2xl ${item.premiumClass}`}>
                    <img src={item.img} alt={item.title} className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90" />
                    <div className="absolute bottom-0 w-full p-8 md:p-12">
                        <h3 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">{item.title}</h3>
                        <p className="text-slate-300 text-lg md:text-xl font-light mb-4">{item.frontDesc}</p>
                        <p className="text-indigo-400 font-mono text-xs uppercase tracking-widest font-bold">Hover to Decode</p>
                    </div>
                </div>

                {/* BACK FACE */}
                <div
                    className="absolute inset-0 backface-hidden rounded-3xl overflow-hidden border border-indigo-500/20 bg-neutral-900 p-8 flex flex-col justify-center text-center shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                    style={{ transform: "rotateY(180deg)" }}
                >
                    <div className="absolute inset-0 bg-indigo-900/10" />

                    <h3 className="text-3xl font-bold text-white mb-6 relative z-10">{item.title}</h3>
                    <p className="text-slate-300 text-lg mb-8 relative z-10 leading-relaxed font-light">
                        {item.desc}
                    </p>
                    <button className="relative z-10 px-8 py-3 bg-indigo-600 text-white font-bold rounded-full hover:bg-white hover:text-indigo-950 transition-colors tracking-widest text-sm shadow-lg hover:shadow-indigo-500/50 transform hover:-translate-y-1 duration-300">
                        {item.cta}
                    </button>

                    {/* Decorative element for premium feel */}
                    <div className="absolute bottom-0 right-0 p-4 opacity-10">
                        <Layers size={100} className="text-indigo-500" />
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
