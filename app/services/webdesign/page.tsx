'use client';

import React, { useRef } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Smartphone, Layout, Zap, Layers } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import ProprietaryTech from '@/components/ProprietaryTech';

export default function WebDesignPage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    return (
        <main ref={containerRef} className="min-h-screen bg-black text-white selection:bg-fuchsia-500/30 overflow-x-hidden">
            <Navbar />

            {/* --- HERO SECTION --- */}
            <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
                {/* Parallax Background */}
                <motion.div
                    style={{ y: useTransform(scrollYProgress, [0, 0.5], [0, 300]) }}
                    className="absolute inset-0 z-0"
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/50 to-black z-10" />
                    <img
                        src="/webdesign_hero_bg.png"
                        alt="Digital Architecture"
                        className="w-full h-full object-cover opacity-80"
                    />
                </motion.div>

                {/* Content */}
                <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <span className="inline-block px-4 py-1.5 mb-8 text-[10px] font-mono tracking-[0.3em] font-bold text-fuchsia-400 border border-fuchsia-500/30 rounded-full bg-fuchsia-900/10 backdrop-blur-md">
                            DIGITAL ATELIER
                        </span>
                        <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-8 leading-[0.9]">
                            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-slate-400">
                                CONSTRUCTING
                            </span>
                            <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 via-purple-400 to-cyan-400 animate-gradient-x">
                                REALITY
                            </span>
                        </h1>
                        <p className="text-xl md:text-2xl text-slate-300 font-light max-w-3xl mx-auto leading-relaxed">
                            We don't just build websites. We architect <span className="text-white font-medium">immersive digital monuments</span> that define your brand's existence in the virtual ether.
                        </p>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
                >
                    <div className="w-[1px] h-16 bg-gradient-to-b from-fuchsia-500 to-transparent" />
                    <span className="text-[10px] font-mono text-fuchsia-400 tracking-widest uppercase">Scroll to Enter</span>
                </motion.div>
            </section>


            {/* --- FEATURE SLICE 1: HOLOGRAPHIC UI --- */}
            <section className="relative py-32 bg-[#050505]">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-purple-900/20 blur-[150px] rounded-full pointer-events-none" />

                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    {/* Text */}
                    <div className="relative z-10">
                        <div className="w-12 h-12 bg-purple-500/10 rounded-xl border border-purple-500/20 flex items-center justify-center mb-8">
                            <Layout className="w-6 h-6 text-purple-400" />
                        </div>
                        <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
                            Immersive <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                                Interfaces
                            </span>
                        </h2>
                        <p className="text-lg text-slate-400 leading-relaxed mb-8 border-l-2 border-purple-500/30 pl-6">
                            Flat design is dead. We build depth-defying, glassmorphic environments that feel tactile and alive. Your users won't just browse; they will <em>inhabit</em> your digital space.
                        </p>
                        <ul className="space-y-4 font-mono text-sm text-slate-300">
                            <li className="flex items-center gap-3">
                                <span className="w-1.5 h-1.5 bg-purple-400 rounded-full" />
                                Kinetic Typography & Micro-Interactions
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="w-1.5 h-1.5 bg-purple-400 rounded-full" />
                                WebGL & 3D Environment Integration
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="w-1.5 h-1.5 bg-purple-400 rounded-full" />
                                Spatial Audio & Haptic Feedback
                            </li>
                        </ul>
                    </div>

                    {/* Visual */}
                    <motion.div
                        whileHover={{ scale: 1.02, rotateY: 5 }}
                        transition={{ duration: 0.5 }}
                        className="relative perspective-1000"
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 blur-2xl opacity-20 -z-10 transform scale-90" />
                        <img
                            src="/webdesign_ui_showcase.png"
                            alt="Holographic Dashboard"
                            className="w-full rounded-2xl border border-white/10 shadow-2xl z-10 relative"
                        />
                        {/* Floating elements overlay */}
                        <div className="absolute -bottom-10 -left-10 bg-black/80 backdrop-blur-xl border border-white/10 p-6 rounded-xl shadow-2xl z-20 hidden md:block">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                                    <Zap className="w-5 h-5 text-green-400" />
                                </div>
                                <div>
                                    <div className="text-xs text-slate-400 uppercase tracking-wider">System Status</div>
                                    <div className="text-lg font-bold text-white">OPTIMAL</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>


            {/* --- FEATURE SLICE 2: MOBILE FLUIDITY --- */}
            <section className="relative py-32 bg-black overflow-hidden">
                <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-cyan-900/20 blur-[150px] rounded-full pointer-events-none" />

                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    {/* Visual (Left on Desktop) */}
                    <motion.div
                        className="relative order-2 lg:order-1"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <img
                            src="/webdesign_mobile.png"
                            alt="Mobile Responsive Design"
                            className="w-full max-w-md mx-auto relative z-10 drop-shadow-[0_0_50px_rgba(6,182,212,0.3)]"
                        />
                    </motion.div>

                    {/* Text (Right on Desktop) */}
                    <div className="relative z-10 order-1 lg:order-2">
                        <div className="w-12 h-12 bg-cyan-500/10 rounded-xl border border-cyan-500/20 flex items-center justify-center mb-8">
                            <Smartphone className="w-6 h-6 text-cyan-400" />
                        </div>
                        <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
                            Liquid <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                                Responsiveness
                            </span>
                        </h2>
                        <p className="text-lg text-slate-400 leading-relaxed mb-8">
                            The device is irrelevant; the experience is absolute. From 8K cinema displays to handheld glass slabs, our interfaces flow like water, adapting instantaneously to the canvas.
                        </p>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                                <div className="text-3xl font-bold text-white mb-1">100%</div>
                                <div className="text-xs text-slate-500 uppercase tracking-wider">Device Coverage</div>
                            </div>
                            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                                <div className="text-3xl font-bold text-white mb-1">60fps</div>
                                <div className="text-xs text-slate-500 uppercase tracking-wider">Interaction Rate</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            {/* --- FEATURE SLICE 3: PERFORMANCE --- */}
            <section className="relative py-32 bg-[#050505]">
                <div className="max-w-7xl mx-auto px-6 mb-20 text-center">
                    <h2 className="text-5xl md:text-8xl font-black tracking-tighter text-white mb-6">
                        VELOCITY <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-cyan-500">UNBOUND</span>
                    </h2>
                    <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                        Bloat is the enemy. We engineer lighter-than-air codebases that load before the user blinks.
                    </p>
                </div>

                <div className="relative w-full h-[60vh] overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505] z-10" />
                    <motion.img
                        initial={{ scale: 1.1 }}
                        whileInView={{ scale: 1 }}
                        transition={{ duration: 1.5 }}
                        src="/webdesign_performance.png"
                        alt="High Speed Performance"
                        className="w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 flex items-center justify-center z-20">
                        <div className="grid grid-cols-3 gap-8 md:gap-24 text-center">
                            {[
                                { label: "Performance", value: "99" },
                                { label: "Accessibility", value: "100" },
                                { label: "SEO Score", value: "100" }
                            ].map((stat, idx) => (
                                <div key={idx} className="flex flex-col items-center">
                                    <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-white/10 flex items-center justify-center bg-black/50 backdrop-blur-md mb-4 relative group">
                                        <div className="absolute inset-0 rounded-full border-4 border-fuchsia-500 border-t-transparent animate-spin-slow opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <span className="text-3xl md:text-5xl font-black text-white">{stat.value}</span>
                                    </div>
                                    <span className="text-xs md:text-sm font-mono text-fuchsia-400 tracking-widest uppercase">{stat.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* --- FORM SECTION REUSE --- */}
            <div className="relative pt-20">
                {/* This reuses the functionality but defaults to WebDesign because we updated the component default state or user will select it */}
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Start Your Commission</h2>
                    <p className="text-slate-400">Slots are limited. Secure your production timeline.</p>
                </div>
                <ProprietaryTech />
            </div>

            <Footer />
        </main>
    );
}
