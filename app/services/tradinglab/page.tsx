'use client';
import React, { useEffect, useRef, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate } from 'framer-motion';
import { Activity, Code2, Cpu, Rocket, ArrowRight, TrendingUp, Zap, Shield, Search, Bot } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

// Mock Ticker Data
const TICKER_ITEMS = [
    { pair: "BTC/USD", price: "64,231.40", change: "+2.4%", vol: "High" },
    { pair: "ETH/USD", price: "3,452.12", change: "+1.8%", vol: "Med" },
    { pair: "SOL/USD", price: "148.90", change: "+5.2%", vol: "Extreme" },
    { pair: "AI/USDT", price: "1.24", change: "+12.4%", vol: "High" },
    { pair: "NVDA", price: "950.02", change: "+3.1%", vol: "High" },
    { pair: "NDX100", price: "18,240.50", change: "+0.9%", vol: "Med" },
    { pair: "GLD", price: "2,340.10", change: "+0.4%", vol: "Low" },
];

export default function TraidingLabPage() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: containerRef });

    // Mouse Parallax Effect
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    const steps = [
        {
            id: 1,
            title: 'Strategy Definition',
            description: 'Define your market parameters, risk tolerance, and target assets. Our AI analyzes historical data to identify potential alpha.',
            icon: Activity,
            color: 'text-emerald-400',
            bg: 'bg-emerald-500/10',
            border: 'border-emerald-500/20'
        },
        {
            id: 2,
            title: 'Labscript Generation',
            description: 'The Alpha-Forge agent writes custom, low-latency Labscript code tailored to your strategy, optimizing for execution speed.',
            icon: Code2,
            color: 'text-cyan-400',
            bg: 'bg-cyan-500/10',
            border: 'border-cyan-500/20'
        },
        {
            id: 3,
            title: 'Hyper-Backtesting',
            description: 'Your strategy is simulated against millions of market scenarios and edge cases to ensure robustness before deployment.',
            icon: Cpu,
            color: 'text-indigo-400',
            bg: 'bg-indigo-500/10',
            border: 'border-indigo-500/20'
        },
        {
            id: 4,
            title: 'Live Deployment',
            description: 'The strategy is deployed to our co-located servers, executing trades with nanosecond precision 24/7.',
            icon: Rocket,
            color: 'text-purple-400',
            bg: 'bg-purple-500/10',
            border: 'border-purple-500/20'
        }
    ];

    return (
        <main
            ref={containerRef}
            className="min-h-screen bg-black text-white selection:bg-emerald-500/30 selection:text-emerald-200"
            onMouseMove={handleMouseMove}
        >
            <Navbar />

            {/* --- HERO SECTION --- */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

                {/* Cinematic Background Image */}
                <div className="absolute inset-0">
                    <div className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 animate-slow-zoom"
                        style={{ backgroundImage: 'url(/traidinglab_hero_bg.png)' }}
                    />
                    {/* Overlay Gradient for Text Readability */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000000_100%)] opacity-80" />
                </div>

                {/* Ambient Spotlights (Subtler now that we have an image) */}
                <div className="absolute top-0 w-full h-full overflow-hidden pointer-events-none">
                    <div className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-emerald-500/10 blur-[120px] rounded-full mix-blend-screen opacity-30 animate-pulse" />
                </div>

                {/* Content Container */}
                <div className="relative z-10 w-full max-w-7xl mx-auto px-4 flex flex-col items-center text-center mt-20">

                    {/* Holographic Badge */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="relative group cursor-default mb-8"
                    >
                        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 via-cyan-500 to-emerald-500 rounded-full blur opacity-40 group-hover:opacity-75 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
                        <div className="relative px-6 py-2 bg-black rounded-full border border-emerald-500/50 flex items-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.3)]">
                            <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
                            <span className="text-sm font-mono tracking-[0.2em] text-emerald-100 uppercase">
                                Alpha-Forge Protocol Active
                            </span>
                        </div>
                    </motion.div>

                    {/* Main Title with Glitch Effect on Hover */}
                    <motion.h1
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="text-7xl md:text-[10rem] font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-emerald-100 to-emerald-950 leading-none mb-6 relative group"
                    >
                        TRAIDING<span className="text-emerald-500 inline-block transition-transform group-hover:scale-105 duration-500">LAB</span>
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="text-xl md:text-3xl text-slate-400 font-light max-w-4xl mx-auto leading-relaxed mb-12"
                    >
                        Engineering financial dominance through <span className="text-emerald-400 font-normal">high-frequency intelligence</span>.
                        <br className="hidden md:block" />
                        We don't predict the market. We solve it.
                    </motion.p>

                    {/* Simulated Live Terminal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.6 }}
                        className="w-full max-w-5xl rounded-xl overflow-hidden border border-emerald-500/20 bg-black/50 backdrop-blur-sm shadow-2xl relative"
                    >
                        {/* Header Bar */}
                        <div className="h-8 bg-emerald-950/30 border-b border-emerald-500/20 flex items-center px-4 gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500/50" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                            <div className="w-3 h-3 rounded-full bg-green-500/50" />
                            <div className="ml-auto text-xs font-mono text-emerald-500/50">LIVE_FEED_V2.0</div>
                        </div>

                        {/* Scrolling Ticker */}
                        <div className="flex overflow-hidden py-3 bg-black/40">
                            <motion.div
                                className="flex gap-12 whitespace-nowrap"
                                animate={{ x: [0, -1000] }}
                                transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                            >
                                {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3 font-mono text-sm">
                                        <span className="text-slate-400">{item.pair}</span>
                                        <span className="text-white font-bold">{item.price}</span>
                                        <span className="text-emerald-400">{item.change}</span>
                                        <span className={cn("text-[10px] px-1 rounded", item.vol === 'Extreme' ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400')}>
                                            {item.vol}
                                        </span>
                                    </div>
                                ))}
                            </motion.div>
                        </div>

                        {/* Progress Scan Line */}
                        <div className="h-[1px] w-full bg-emerald-500/50 shadow-[0_0_10px_#10b981]" />
                    </motion.div>

                </div>
            </section>


            {/* --- CINEMATIC ACCORDION JOURNEY --- */}
            <section className="relative py-40 px-4 overflow-hidden min-h-screen flex flex-col items-center justify-center">

                {/* Background Ambience */}
                <div className="absolute inset-0 bg-black">
                    <div className="absolute inset-0 bg-gradient-to-b from-black via-emerald-950/10 to-black" />
                </div>

                <div className="max-w-[1800px] w-full mx-auto relative z-10 flex flex-col h-[800px]">

                    <div className="mb-12 text-center">
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white mb-4">
                            Initialize <span className="text-emerald-500">Protocol</span>
                        </h2>
                        <p className="text-slate-400 font-mono text-sm uppercase tracking-widest">
                            Select Vector // Unreleased Beta Access
                        </p>
                    </div>

                    <div className="flex flex-col md:flex-row gap-2 h-full w-full">
                        {[
                            {
                                id: 'lab-assistant',
                                title: 'Lab Assistant AI',
                                subtitle: 'Strategic Generation',
                                description: 'Our AI constructs the optimal execution path based on your risk profile and market parameters. A non-deterministic approach to alpha.',
                                image: '/trading_lab_assistant.png',
                                color: 'text-emerald-400',
                                border: 'border-emerald-500/50',
                                bg: 'bg-emerald-950/30',
                                cta: 'Generate Strategy'
                            },
                            {
                                id: 'ghost-writer',
                                title: 'Ghost Writer',
                                subtitle: 'Simulation Engine',
                                description: 'Train a digital twin in a hyper-realistic market simulation. It watches, learns, and perfects your manual strategies before live deployment.',
                                image: '/trading_ghost_writer.png',
                                color: 'text-cyan-400',
                                border: 'border-cyan-500/50',
                                bg: 'bg-cyan-950/30',
                                cta: 'Initialize Simulation'
                            },
                            {
                                id: 'custom-bot',
                                title: 'Custom Bot',
                                subtitle: 'Native Labscript',
                                description: 'For the elite engineer. Write low-latency algorithmic strategies directly in Labscript, or task the Assistant to code it for you.',
                                image: '/trading_custom_bot.png',
                                color: 'text-white',
                                border: 'border-white/50',
                                bg: 'bg-neutral-900/30',
                                cta: 'Open Editor'
                            }
                        ].map((item, index) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ flex: 1 }}
                                whileHover={{ flex: 4 }}
                                transition={{ type: "spring", stiffness: 100, damping: 20 }}
                                className={cn(
                                    "relative rounded-3xl overflow-hidden cursor-pointer group border border-white/5 transition-colors duration-500",
                                    "hover:border-opacity-50",
                                    item.border
                                )}
                            >
                                {/* Background Image */}
                                <div className="absolute inset-0">
                                    <div className="absolute inset-0 bg-black/60 group-hover:bg-black/20 transition-colors duration-700 z-10" />
                                    <motion.img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-1000"
                                    />
                                    {/* Scanline overlay */}
                                    <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 bg-[length:100%_4px,6px_100%] pointer-events-none opacity-20" />
                                </div>

                                {/* Content Container */}
                                <div className="absolute inset-0 z-20 p-8 md:p-12 flex flex-col justify-end overflow-hidden">

                                    {/* Collapsed Vertical Title (Visible when NOT hovered - tricky with pure CSS/Motion, so we use opacity) */}
                                    <div className="absolute bottom-12 left-8 md:left-12 origin-bottom-left -rotate-90 md:group-hover:opacity-0 transition-opacity duration-300 whitespace-nowrap">
                                        <h3 className="text-4xl md:text-6xl font-bold text-white/50 uppercase tracking-tighter">
                                            {item.title}
                                        </h3>
                                    </div>

                                    {/* Expanded Content (Visible on Hover) */}
                                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 transform translate-y-8 group-hover:translate-y-0">
                                        <div className="mb-4">
                                            <span className={cn("text-xs font-mono uppercase tracking-[0.2em] border px-3 py-1 rounded-full", item.border, item.color)}>
                                                {item.subtitle}
                                            </span>
                                        </div>
                                        <h3 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-none">
                                            {item.title}
                                        </h3>
                                        <p className="text-lg md:text-2xl text-slate-200 max-w-2xl font-light leading-relaxed mb-10 drop-shadow-md">
                                            {item.description}
                                        </p>

                                        <div className="flex gap-4">
                                            <button className={cn(
                                                "px-8 py-4 rounded-full font-bold uppercase tracking-widest text-sm flex items-center gap-2 hover:scale-105 transition-transform shadow-lg",
                                                index === 2 ? "bg-white text-black" : "bg-emerald-500 text-black"
                                            )}>
                                                Enquire for Access <ArrowRight className="w-4 h-4" />
                                            </button>
                                            <button className="px-8 py-4 rounded-full border border-white/20 hover:bg-white/10 text-white font-bold uppercase tracking-widest text-sm backdrop-blur-md transition-all">
                                                Join Waitlist
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </section>


            {/* --- $TRAID TOKEN SECTION --- */}
            <section className="relative py-40 px-4 overflow-hidden min-h-[80vh] flex items-center justify-center">

                {/* Background Ambience */}
                <div className="absolute inset-0 bg-black z-0">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 2 }}
                        className="absolute inset-0 bg-[url('/traid_background.png')] bg-cover bg-center opacity-40 mix-blend-screen"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000000_80%)]" />
                </div>

                <div className="max-w-7xl mx-auto relative z-10 w-full flex flex-col items-center">

                    {/* The Emblem (Centerpiece) */}
                    <div className="relative w-64 h-64 md:w-96 md:h-96 mb-12">
                        {/* Glowing Aura */}
                        <div className="absolute inset-0 bg-emerald-500/20 blur-[100px] rounded-full animate-pulse-slow" />

                        {/* Spinning Rings (CSS or SVG) */}
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-[-20px] rounded-full border border-emerald-500/30 border-t-transparent border-l-transparent"
                        />
                        <motion.div
                            animate={{ rotate: -360 }}
                            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-[-40px] rounded-full border border-cyan-500/20 border-b-transparent border-r-transparent opacity-50"
                        />

                        {/* Actual Image */}
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0, rotateY: 90 }}
                            whileInView={{ scale: 1, opacity: 1, rotateY: 0 }}
                            transition={{ duration: 1.5, type: "spring", bounce: 0.4 }}
                            className="w-full h-full relative z-10 rounded-full overflow-hidden shadow-[0_0_50px_rgba(16,185,129,0.5)] border border-emerald-500/20"
                        >
                            <img
                                src="/traid_emblem.jpg"
                                alt="$TRAID Token"
                                className="w-full h-full object-cover"
                            />
                            {/* Shine effect */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-50" />
                        </motion.div>
                    </div>

                    <div className="text-center max-w-3xl">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-emerald-950/50 border border-emerald-500/30 backdrop-blur-md mb-8"
                        >
                            <Shield className="w-4 h-4 text-emerald-400" />
                            <span className="text-sm font-mono uppercase tracking-[0.3em] text-emerald-300">
                                Decentralized Governance
                            </span>
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                            className="text-6xl md:text-9xl font-bold tracking-tighter text-white mb-6 drop-shadow-[0_0_30px_rgba(16,185,129,0.3)]"
                        >
                            $TRAID
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 0.4 }}
                            className="text-xl md:text-2xl text-slate-300 font-light leading-relaxed mb-12"
                        >
                            The cornerstone of the Embrace AI ecosystem. <span className="text-emerald-400">$TRAID</span> powers the compute network, aligns incentive structures, and governs the future of autonomous trading protocols.
                        </motion.p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
                            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm text-left hover:border-emerald-500/30 transition-colors">
                                <h4 className="text-emerald-400 font-bold mb-2 flex items-center gap-2">
                                    <Zap className="w-4 h-4" /> Utility
                                </h4>
                                <p className="text-sm text-slate-400">Access to premium Alpha-Forge tiers and reduced latency execution.</p>
                            </div>
                            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm text-left hover:border-emerald-500/30 transition-colors">
                                <h4 className="text-emerald-400 font-bold mb-2 flex items-center gap-2">
                                    <Shield className="w-4 h-4" /> Governance
                                </h4>
                                <p className="text-sm text-slate-400">Vote on protocol upgrades and new agent deployment vectors.</p>
                            </div>
                        </div>

                        <div className="mt-12">
                            <span className="font-mono text-xs text-slate-500 uppercase tracking-widest">
                                Contract Address: <span className="blur-sm select-none text-emerald-500/50">0x71C...Unreleased</span>
                            </span>
                        </div>
                    </div>

                </div>
            </section>

            {/* --- COMING SOON / EVENT HORIZON --- */}
            <section className="relative py-40 flex flex-col items-center justify-center overflow-hidden min-h-screen">

                {/* Visual Singularity (Vortex) */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <motion.div
                        animate={{ rotate: 360, scale: [1, 1.1, 1] }}
                        transition={{ rotate: { duration: 20, repeat: Infinity, ease: "linear" }, scale: { duration: 5, repeat: Infinity, ease: "easeInOut" } }}
                        className="w-[800px] h-[800px] rounded-full bg-gradient-to-r from-emerald-500/10 via-cyan-500/5 to-purple-500/10 blur-[100px]"
                    />
                    <div className="absolute w-[600px] h-[1px] bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent blur-sm animate-pulse" />
                </div>

                <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-emerald-950/30 border border-emerald-500/20 backdrop-blur-md mb-8">
                            <span className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                            </span>
                            <span className="text-emerald-400 font-mono text-sm tracking-widest uppercase">System Loading...</span>
                        </div>

                        <h2 className="text-6xl md:text-9xl font-bold tracking-tighter text-white mb-6">
                            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-500">COMING</span>
                            <br />
                            <span className="text-emerald-500 text-5xl md:text-8xl">SOON</span>
                        </h2>

                        <p className="text-xl md:text-2xl text-slate-400 mb-16 max-w-2xl mx-auto font-light leading-relaxed">
                            We are currently operating at maximum capacity. Join the waitlist to secure your spot for the next release.
                        </p>
                    </motion.div>

                    {/* Input Field */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="max-w-xl mx-auto relative group"
                    >
                        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 via-cyan-500 to-emerald-500 rounded-full opacity-20 group-hover:opacity-50 blur transition duration-500" />
                        <div className="relative flex items-center bg-black/80 backdrop-blur-xl rounded-full border border-white/10 p-2 pl-6">
                            <input
                                type="email"
                                placeholder="Enter your email address..."
                                className="bg-transparent text-white placeholder-slate-500 w-full outline-none text-lg"
                            />
                            <button className="px-8 py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold uppercase tracking-widest transition-all hover:scale-105 shadow-[0_0_20px_rgba(16,185,129,0.4)] whitespace-nowrap">
                                Join Waitlist
                            </button>
                        </div>
                        <p className="text-xs text-slate-600 mt-4">
                            Limited availability. Early access granted to waitlist members first.
                        </p>
                    </motion.div>

                </div>
            </section>

            <Footer />
        </main >
    );
}
