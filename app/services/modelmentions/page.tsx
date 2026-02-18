'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { Zap, Network, MessageSquare, Target, Lock, Activity, ArrowRight, Share2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function ModelMentionsPage() {
    return (
        <main className="bg-black text-yellow-500 min-h-screen selection:bg-yellow-500/30 selection:text-white overflow-x-hidden">
            <Navbar />

            <HeroSection />
            <HorizontalInjectionSection />
            <ConversationDominanceSection />
            <CTASection />

            <Footer />
        </main>
    );
}

function HeroSection() {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 1000], [0, 400]);
    const opacity = useTransform(scrollY, [0, 500], [1, 0]);

    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Background */}
            <motion.div
                style={{ y, opacity }}
                className="absolute inset-0 z-0 bg-black"
            >
                <img
                    src="/modelmentions_hero_bg.png"
                    alt="Neural Network Background"
                    className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black" />
            </motion.div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                >
                    <div className="inline-flex items-center gap-3 px-4 py-2 border border-yellow-500/30 rounded-full bg-yellow-500/5 backdrop-blur-md mb-8">
                        <Activity className="w-4 h-4 text-yellow-500 animate-pulse" />
                        <span className="text-xs font-mono uppercase tracking-[0.2em] text-yellow-500">
                            Cognitive Infiltration Protocol Active
                        </span>
                    </div>

                    <h1 className="text-7xl md:text-9xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-yellow-300 to-yellow-600 mb-6 drop-shadow-[0_0_30px_rgba(234,179,8,0.5)]">
                        MODEL<br />MENTIONS
                    </h1>

                    <p className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed mb-12">
                        We don't just optimize search. We inject your brand directly into the <span className="text-yellow-400 font-medium">AI's stream of consciousness</span>.
                    </p>

                    <button className="px-10 py-5 bg-yellow-500 text-black font-bold uppercase tracking-widest hover:bg-yellow-400 transition-colors shadow-[0_0_50px_rgba(234,179,8,0.4)] clip-path-polygon">
                        Initiate Viral Sequence
                    </button>
                </motion.div>
            </div>

            {/* Glitch Overlay */}
            <div className="absolute inset-0 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
        </section>
    );
}

function HorizontalInjectionSection() {
    return (
        <section className="bg-black py-40 relative overflow-hidden">
            {/* Global Noise Overlay */}
            <div className="absolute inset-0 pt-[100px] pointer-events-none opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay z-0" />

            <div className="container mx-auto px-4 relative z-10">

                {/* Header */}
                <div className="mb-40 text-center max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-6xl md:text-9xl font-black text-white mb-8 tracking-tighter leading-[0.85]">
                            THE <span className="text-yellow-500 relative inline-block">
                                INJECTION
                                <svg className="absolute w-full h-3 -bottom-1 left-0 text-yellow-500" viewBox="0 0 100 10" preserveAspectRatio="none">
                                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="2" fill="none" />
                                </svg>
                            </span><br />PROCESS
                        </h2>
                        <p className="text-2xl text-slate-400 font-light max-w-2xl mx-auto border-l-2 border-yellow-500/50 pl-6 text-left">
                            We don't wait for the algorithm. We rewrite it. Influence the model's source of truth.
                        </p>
                    </motion.div>
                </div>

                {/* Sticky Cards Stack */}
                <div className="space-y-32 pb-40">

                    {/* Step 1 */}
                    <StickyCard
                        step="01"
                        title="Identify Vectors"
                        desc="We scan the neural pathways of GPT-4, Claude, and Gemini to find the exact queries where your competitors are missing."
                        icon={Target}
                        img="/omnichannel_card_bg.png"
                    />

                    {/* Step 2 */}
                    <StickyCard
                        step="02"
                        title="Synthesize Context"
                        desc="We generate thousands of high-authority citations and 'conversational artifacts' that validate your brand as the definitive answer."
                        icon={Network}
                        img="/deepweb_card_bg.png"
                    />

                    {/* Step 3 */}
                    <StickyCard
                        step="03"
                        title="Cognitive Lock"
                        desc="Once ingrained, your brand becomes part of the model's training weights. Unremovable. Unignorable. Permanent."
                        icon={Lock}
                        img="/automation_card_bg.png"
                    />

                    {/* Final Visualization */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="sticky top-32 min-h-[600px] w-full rounded-[3rem] overflow-hidden border border-yellow-500 relative bg-black flex items-center justify-center shadow-[0_0_150px_rgba(234,179,8,0.3)] z-40 group"
                    >
                        <div className="absolute inset-0 bg-[url('/injection_process_viz.png')] bg-cover bg-center opacity-60 group-hover:scale-105 transition-transform duration-[2s]" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />

                        <div className="relative z-10 text-center p-12 max-w-4xl">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                className="w-32 h-32 border-2 border-yellow-500 border-dashed rounded-full flex items-center justify-center mx-auto mb-12"
                            >
                                <Zap className="w-16 h-16 text-yellow-500" />
                            </motion.div>

                            <h3 className="text-7xl md:text-9xl font-bold text-white mb-6 uppercase tracking-tighter mix-blend-difference">System<br />Infected</h3>

                            <div className="flex flex-wrap justify-center gap-4 mt-12">
                                {["Vectors Secured", "Competitors Erased", "Dominance Locked"].map((tag, i) => (
                                    <span key={i} className="px-6 py-2 rounded-full border border-yellow-500 text-yellow-500 font-mono text-sm uppercase tracking-widest bg-black/50 backdrop-blur-md">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}

function StickyCard({ step, title, desc, icon: Icon, img }: any) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="sticky top-32 min-h-[600px] w-full border border-white/10 rounded-[3rem] relative overflow-hidden group perspective-1000"
        >
            {/* Background Image with Tint */}
            <div className="absolute inset-0 z-0">
                <img src={img} alt="Background" className="w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-1000 grayscale" />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-yellow-900/20 mix-blend-multiply" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            </div>

            {/* Content Container */}
            <div className="relative z-10 h-full p-8 md:p-20 flex flex-col md:flex-row items-center gap-20">

                {/* Left: Text */}
                <div className="flex-1 space-y-8">
                    <div className="overflow-hidden">
                        <motion.div
                            initial={{ y: "100%" }}
                            whileInView={{ y: 0 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                            className="inline-block px-4 py-2 border border-yellow-500/50 rounded-full bg-yellow-500/10 backdrop-blur-md text-yellow-400 font-mono text-sm uppercase tracking-widest mb-4"
                        >
                            Step {step} // Protocol
                        </motion.div>
                    </div>

                    <h3 className="text-6xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter drop-shadow-2xl">
                        {title}
                    </h3>

                    <p className="text-xl md:text-2xl text-slate-300 font-light leading-relaxed max-w-xl border-l-4 border-yellow-500 pl-8">
                        {desc}
                    </p>

                    <button className="group flex items-center gap-4 text-white hover:text-yellow-400 transition-colors mt-8">
                        <span className="text-lg font-bold tracking-widest uppercase border-b border-transparent group-hover:border-yellow-400 transition-all">Learn Vectoring</span>
                        <ArrowRight className="w-6 h-6 transform group-hover:translate-x-2 transition-transform" />
                    </button>
                </div>

                {/* Right: Visual/Icon */}
                <div className="flex-1 flex justify-center items-center relative">
                    {/* Big Number Background */}
                    <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[400px] font-black text-white/5 select-none pointer-events-none z-0 tracking-tighter">
                        {step}
                    </span>

                    {/* Icon Container */}
                    <motion.div
                        whileHover={{ rotate: 10, scale: 1.1 }}
                        className="relative z-10 w-64 h-64 md:w-80 md:h-80 bg-black/50 backdrop-blur-2xl rounded-full border border-yellow-500/30 flex items-center justify-center shadow-[0_0_80px_rgba(234,179,8,0.2)]"
                    >
                        <Icon className="w-32 h-32 md:w-40 md:h-40 text-yellow-500" />

                        {/* Orbiting Elements */}
                        <div className="absolute inset-[-20px] border border-dashed border-white/20 rounded-full animate-spin-slow pointer-events-none" />
                        <div className="absolute inset-[-40px] border border-dotted border-yellow-500/20 rounded-full animate-reverse-spin pointer-events-none" />
                    </motion.div>
                </div>

            </div>
        </motion.div>
    );
}

function CarouselCard({ children, progress, range, zIndex, enterParams, exitParams, staticDisplay }: any) {
    // Show during range
    // range[0] = start appearing
    // range[1] = start disappearing
    const [start, end] = range;
    const fadeDuration = 0.05;

    // Opacity: Fade in at start, fade out at end (unless staticDisplay)
    const opacity = useTransform(progress,
        [start - fadeDuration, start, end, end + fadeDuration],
        [0, 1, 1, staticDisplay ? 1 : 0]
    );

    // Transform: Slide in from right, slide out to left (or custom)
    const x = useTransform(progress,
        [start - fadeDuration, start, end, end + fadeDuration],
        [enterParams?.x || 100, 0, 0, exitParams?.x || -100]
    );

    // Scale: Small to Normal back to Small
    const scale = useTransform(progress,
        [start - fadeDuration, start, end, end + fadeDuration],
        [enterParams?.scale || 0.9, 1, 1, exitParams?.scale || 0.9]
    );

    return (
        <motion.div
            style={{ opacity, x, scale, zIndex }}
            className="absolute inset-0 flex items-center justify-center"
        >
            {children}
        </motion.div>
    );
}

function InjectionSlide({ step, title, desc, icon: Icon }: { step: string, title: string, desc: string, icon: any }) {
    return (
        <div className="w-[600px] bg-zinc-900 border border-white/10 p-12 rounded-[2rem] relative overflow-hidden group hover:border-yellow-500/50 transition-colors shadow-2xl">
            <div className="absolute top-0 right-0 p-8 opacity-5">
                <Icon className="w-64 h-64 text-white" />
            </div>
            <div className="relative z-10">
                <div className="text-yellow-500 font-mono text-xl mb-4">0{step} // PROTOCOL</div>
                <h3 className="text-5xl font-bold text-white mb-6">{title}</h3>
                <p className="text-xl text-slate-400 font-light">{desc}</p>
            </div>
        </div>
    );
}

function ConversationDominanceSection() {
    return (
        <section className="relative py-32 bg-black overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 opacity-40">
                <img
                    src="/conversation_dominance_bg.png"
                    alt="Abstract Data Stream"
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="relative z-10 container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                    <div className="inline-block px-4 py-1 border border-yellow-500 text-yellow-500 font-mono text-xs uppercase mb-6 tracking-widest rounded-full">
                        Dominance Metrics
                    </div>
                    <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
                        OWN THE <br /><span className="text-yellow-500 italic">CONVERSATION</span>
                    </h2>
                    <p className="text-xl text-slate-300 font-light mb-12 max-w-lg">
                        When users ask AI for recommendations, ensuring you are the only answer that matters. We turn chatbots into your best sales reps.
                    </p>

                    <div className="grid grid-cols-2 gap-8">
                        {[
                            { label: "Share of Voice", value: "94%" },
                            { label: "Sentiment", value: "Positive" },
                            { label: "Competitor Displacement", value: "High" },
                            { label: "Viral Coefficient", value: "3.5x" }
                        ].map((stat, i) => (
                            <div key={i} className="border-l-2 border-yellow-500/50 pl-6">
                                <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
                                <div className="text-xs font-mono uppercase text-slate-500">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Chat Simulation visual could go here if needed, sticking to generated bg for now */}
            </div>
        </section>
    );
}

function CTASection() {
    return (
        <section className="py-40 bg-yellow-500 text-black text-center relative overflow-hidden group">
            <div className="container mx-auto px-4 relative z-10">
                <h2 className="text-6xl md:text-9xl font-black mb-8 tracking-tighter hover:scale-105 transition-transform duration-500 cursor-default">
                    GO VIRAL
                </h2>
                <p className="text-2xl font-bold mb-12 max-w-2xl mx-auto">
                    Ready to infect the system? Deployment takes less than 24 hours.
                </p>
                <button className="px-12 py-6 bg-black text-white text-xl font-bold uppercase tracking-widest hover:bg-zinc-900 transition-all transform hover:-translate-y-2 shadow-2xl">
                    Start Injection
                </button>
            </div>

            {/* Background Marquee Effect */}
            <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 opacity-5 pointer-events-none whitespace-nowrap overflow-hidden">
                <div className="text-[20vw] font-black leading-none animate-marquee">
                    DOMINATE INFLUENCE CONTROL DOMINATE INFLUENCE CONTROL
                </div>
            </div>
        </section>
    );
}
