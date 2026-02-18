"use client";
// Force rebuild for HMR sync
import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ZJourney } from "@/components/ui/ZJourney";
import { motion } from "framer-motion";
import { Zap, Mail } from "lucide-react";
import Link from "next/link";

const content = [
    {
        title: "Corporate Foundations",
        description:
            "Started my career at AJBell, a major investment company. It was here I built my first AI webchat bot, igniting a passion for automation that would define my future. Automation wasn't just a tool; it was a way to scale the human mind.",
        content: (
            <img
                src="/about_01.png"
                className="h-full w-full object-cover"
                alt="Corporate Foundations"
            />
        ),
        color: "from-blue-400 to-indigo-600",
        bgGradient: "bg-indigo-500",
    },
    {
        title: "Algorithmic Genesis",
        description:
            "While working the 9-to-5, I was moonlighting as an architect. I built TRAIDINGLAB, diving deep into algorithmic trading and financial technology. The constraints of a day job became the fuel for my escape velocity.",
        content: (
            <img
                src="/about_02.png"
                className="h-full w-full object-cover"
                alt="Traiding Lab"
            />
        ),
        color: "from-emerald-400 to-green-600",
        bgGradient: "bg-emerald-500",
    },
    {
        title: "Full-Time Freedom",
        description:
            "I broke free. Earning significant capital through futures trading, I quit AJBell to pursue the vision full-time. No safety net, just data, execution, and the market.",
        content: (
            <img
                src="/about_03.png"
                className="h-full w-full object-cover"
                alt="The Leap"
            />
        ),
        color: "from-cyan-400 to-sky-600",
        bgGradient: "bg-cyan-500",
    },
    {
        title: "Embrace AI Solutions",
        description:
            "The vision crystallized: A company dedicated to different AI solutions for businesses and individuals. Not to replace humans, but to serve as leverage for the human mind. Multiple brands, one roof.",
        content: (
            <img
                src="/about_vision.png"
                className="h-full w-full object-cover"
                alt="The Vision"
            />
        ),
        color: "from-amber-400 to-orange-600",
        bgGradient: "bg-amber-500",
    },
    {
        title: "Industrial Automation",
        description:
            "We managed to implement complex AI process automation for insurance companies and launched a high-end web design division. The ecosystem was growing, and the quality was non-negotiable.",
        content: (
            <img
                src="/about_expansion.png"
                className="h-full w-full object-cover"
                alt="Industrial Automation"
            />
        ),
        color: "from-pink-400 to-rose-600",
        bgGradient: "bg-pink-500",
    },
    {
        title: "Next Gen Frontier",
        description:
            "At 20 years old, this is just the beginning. The roadmap now points to Web3 solutions, gaming economies, and remaining at the absolute bleeding edge of AI development.",
        content: (
            <img
                src="/about_future.png"
                className="h-full w-full object-cover"
                alt="Web3 Future"
            />
        ),
        color: "from-violet-400 to-purple-600",
        bgGradient: "bg-violet-500",
    },
];

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-black text-white selection:bg-white/20">
            <Navbar />

            {/* Hero Section - The Launchpad */}
            <section className="relative h-[80vh] flex flex-col items-center justify-center overflow-hidden border-b border-white/5">
                {/* Background Image - Warp Speed */}
                <div className="absolute inset-0 bg-black">
                    <img
                        src="/about_hero_warp.png"
                        alt="Warp Speed Tunnel"
                        className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/20 to-black" />
                </div>

                <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-black/40 backdrop-blur-md mb-8"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-500 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                        </span>
                        <span className="text-xs font-mono uppercase tracking-widest text-cyan-200 shadow-[0_0_10px_rgba(34,211,238,0.5)]">System Initialization: 2024</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
                        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                        transition={{ delay: 0.2, duration: 1 }}
                        className="text-7xl md:text-9xl font-black tracking-tighter mb-8 text-white relative"
                    >
                        THE <span className="text-transparent bg-clip-text bg-gradient-to-b from-cyan-400 via-white to-purple-500">JOURNEY</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="text-xl md:text-2xl text-slate-200 font-light leading-relaxed max-w-2xl mx-auto drop-shadow-lg"
                    >
                        Travel through time from our corporate origins to the Web3 frontier. Scroll to engage forward velocity.
                    </motion.p>
                </div>
            </section>

            {/* The Z-Axis Journey */}
            <ZJourney
                content={content}
                footer={
                    <div className="max-w-4xl mx-auto text-center px-4 relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 blur-[100px] -z-10" />

                        <h2 className="text-5xl md:text-8xl font-black tracking-tighter text-white mb-8">
                            FUTURE <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">READY</span>
                        </h2>
                        <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
                            The journey has only just begun. We are currently deploying advanced AI systems for clients worldwide.
                        </p>

                        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                            <Link href="/services">
                                <button className="px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform flex items-center gap-2">
                                    <Zap className="w-5 h-5" />
                                    EXPLORE SERVICES
                                </button>
                            </Link>

                            <Link href="/contact">
                                <button className="px-8 py-4 bg-black border border-white/20 text-white font-bold rounded-full hover:bg-white/10 transition-all flex items-center gap-2">
                                    <Mail className="w-5 h-5" />
                                    CONTACT US
                                </button>
                            </Link>
                        </div>
                    </div>
                }
            />

            <Footer />
        </main>
    );
}
