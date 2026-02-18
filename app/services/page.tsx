'use client';
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { Activity, ArrowRight, Zap, BarChart3, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { TracingBeam } from '@/components/ui/TracingBeam';

export default function ServicesPage() {
    return (
        <main className="min-h-screen bg-black text-white">
            <Navbar />

            {/* Page Header */}
            <section className="relative pt-40 pb-20 px-4 border-b border-white/5 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 animate-slow-zoom"
                        style={{ backgroundImage: 'url(/global_network_bg.png)' }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black" />
                </div>
                <div className="max-w-7xl mx-auto text-center relative z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-8xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-neutral-500"
                    >
                        Global Capabilities
                    </motion.h1>
                    <p className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto font-light leading-relaxed">
                        Deployment of autonomous intelligent systems across key economic sectors.
                    </p>
                </div>
            </section>

            <TracingBeam className="px-6 max-w-7xl">
                <div className="relative flex flex-col gap-20 py-20">

                    {/* TRAIDINGLAB Section */}
                    <section id="tradinglab" className="relative py-20 overflow-hidden rounded-3xl border border-white/5 bg-black/50 backdrop-blur-sm">
                        <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/10 via-black to-black pointer-events-none" />
                        <div className="absolute right-0 top-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-emerald-900/10 via-transparent to-transparent blur-3xl" />

                        <div className="max-w-7xl mx-auto px-4 relative z-10">
                            <div className="flex flex-col lg:flex-row items-center gap-20">
                                <div className="w-full lg:w-1/2">
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        className="relative aspect-square rounded-3xl overflow-hidden border border-emerald-500/20 bg-emerald-950/5 group"
                                    >
                                        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
                                        <img
                                            src="/tradinglab_emerald_new.png"
                                            alt="Trading Intelligence"
                                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                                        <div className="absolute bottom-8 left-8 right-8 p-6 rounded-2xl bg-black/60 backdrop-blur-md border border-emerald-500/30 shadow-2xl">
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider">Live Alpha</span>
                                                <div className="flex items-center gap-2">
                                                    <span className="relative flex h-2 w-2">
                                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                                    </span>
                                                    <span className="text-xs text-white uppercase font-mono">Active</span>
                                                </div>
                                            </div>
                                            <div className="flex items-baseline gap-2">
                                                <span className="text-4xl font-bold text-white tracking-widest font-mono">+248.4%</span>
                                                <span className="text-sm text-emerald-500 font-sans font-medium">ROI (YTD)</span>
                                            </div>
                                        </div>
                                    </motion.div>
                                </div>

                                <div className="w-full lg:w-1/2 space-y-8">
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10">
                                        <Activity className="w-4 h-4 text-emerald-400" />
                                        <span className="text-xs font-mono uppercase tracking-wider text-emerald-300">Financial Intelligence</span>
                                    </div>
                                    <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white">TRAIDINGLAB</h2>
                                    <p className="text-xl text-slate-400 leading-relaxed font-light border-l-2 border-emerald-500/30 pl-6">
                                        Autonomous high-frequency trading agents executing strategies with zero emotional latency. We dominate markets through superior predictive modeling.
                                    </p>
                                    <div className="pt-8 flex flex-wrap gap-4">
                                        <button className="group relative px-8 py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold transition-all flex items-center gap-3 overflow-hidden shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:shadow-[0_0_40px_rgba(16,185,129,0.6)]">
                                            <span className="relative z-10 flex items-center gap-2">DEPLOY CAPITAL <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" /></span>
                                        </button>
                                        <Link href="/services/tradinglab">
                                            <button className="group relative px-8 py-4 rounded-full bg-transparent border border-emerald-500/30 hover:bg-emerald-500/10 text-emerald-400 font-bold transition-all flex items-center gap-3">
                                                <span className="relative z-10 flex items-center gap-2">READ MORE</span>
                                            </button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* INTEGRATE Section */}
                    <section id="integrate" className="relative py-20 overflow-hidden bg-black/50 border border-white/5 rounded-3xl backdrop-blur-sm text-left">
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-950/10 via-black to-black pointer-events-none" />
                        <div className="absolute left-0 top-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/10 via-transparent to-transparent blur-3xl" />

                        <div className="max-w-7xl mx-auto px-4 relative z-10">
                            <div className="flex flex-col lg:flex-row-reverse items-center gap-20">
                                <div className="w-full lg:w-1/2">
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        className="relative aspect-square rounded-3xl overflow-hidden border border-cyan-500/20 bg-cyan-950/5 group"
                                    >
                                        <img
                                            src="/service_integrate.png"
                                            alt="System Integration"
                                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                                        <div className="absolute bottom-8 left-8 right-8 p-6 rounded-2xl bg-black/60 backdrop-blur-md border border-cyan-500/30 shadow-2xl">
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="text-xs font-mono text-cyan-400 uppercase tracking-wider">System Sync</span>
                                                <div className="flex items-center gap-2">
                                                    <span className="relative flex h-2 w-2">
                                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                                                    </span>
                                                    <span className="text-xs text-white uppercase font-mono">Connected</span>
                                                </div>
                                            </div>
                                            <div className="flex items-baseline gap-2">
                                                <span className="text-4xl font-bold text-white tracking-widest font-mono">15ms</span>
                                                <span className="text-sm text-cyan-500 font-sans font-medium">Latency</span>
                                            </div>
                                        </div>
                                    </motion.div>
                                </div>

                                <div className="w-full lg:w-1/2 space-y-8 text-right lg:text-left">
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10">
                                        <Zap className="w-4 h-4 text-cyan-400" />
                                        <span className="text-xs font-mono uppercase tracking-wider text-cyan-300">Enterprise Automation</span>
                                    </div>
                                    <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white">INTEGRATE</h2>
                                    <p className="text-xl text-slate-400 leading-relaxed font-light border-l-0 lg:border-l-2 border-cyan-500/30 lg:pl-6">
                                        The central nervous system for modern business. We stitch together disparate CRM and ERP tools into a unified, self-healing workflow.
                                    </p>
                                    <div className="pt-8 flex flex-wrap gap-4 justify-end lg:justify-start">
                                        <button className="group relative px-8 py-4 rounded-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold transition-all flex items-center gap-3 overflow-hidden shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_40px_rgba(6,182,212,0.6)]">
                                            <span className="relative z-10 flex items-center gap-2">LAUNCH INTEGRATION <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" /></span>
                                        </button>
                                        <Link href="/services/integrate">
                                            <button className="group relative px-8 py-4 rounded-full bg-transparent border border-cyan-500/30 hover:bg-cyan-500/10 text-cyan-400 font-bold transition-all flex items-center gap-3">
                                                <span className="relative z-10 flex items-center gap-2">READ MORE</span>
                                            </button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* ModelMentions Section */}
                    <section id="modelmentions" className="relative py-20 overflow-hidden bg-black/50 border border-white/5 rounded-3xl backdrop-blur-sm">
                        <div className="absolute inset-0 bg-gradient-to-b from-yellow-950/10 via-black to-black pointer-events-none" />
                        <div className="absolute right-0 top-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-yellow-900/10 via-transparent to-transparent blur-3xl" />

                        <div className="max-w-7xl mx-auto px-4 relative z-10">
                            <div className="flex flex-col lg:flex-row items-center gap-20">
                                <div className="w-full lg:w-1/2">
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        className="relative aspect-square rounded-3xl overflow-hidden border border-yellow-500/20 bg-yellow-950/5 group"
                                    >
                                        <img
                                            src="/service_modelmentions.png"
                                            alt="Brand Verification"
                                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                                        <div className="absolute bottom-8 left-8 right-8 p-6 rounded-2xl bg-black/60 backdrop-blur-md border border-yellow-500/30 shadow-2xl">
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="text-xs font-mono text-yellow-400 uppercase tracking-wider">Brand Purity</span>
                                                <div className="flex items-center gap-2">
                                                    <span className="relative flex h-2 w-2">
                                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
                                                    </span>
                                                    <span className="text-xs text-white uppercase font-mono">Guarded</span>
                                                </div>
                                            </div>
                                            <div className="flex items-baseline gap-2">
                                                <span className="text-4xl font-bold text-white tracking-widest font-mono">99.9%</span>
                                                <span className="text-sm text-yellow-500 font-sans font-medium">Accuracy</span>
                                            </div>
                                        </div>
                                    </motion.div>
                                </div>

                                <div className="w-full lg:w-1/2 space-y-8">
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-yellow-500/30 bg-yellow-500/10">
                                        <Lock className="w-4 h-4 text-yellow-400" />
                                        <span className="text-xs font-mono uppercase tracking-wider text-yellow-300">Generative Defense</span>
                                    </div>
                                    <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white">ModelMentions</h2>
                                    <p className="text-xl text-slate-400 leading-relaxed font-light border-l-2 border-yellow-500/30 pl-6">
                                        The ultimate shield for your brand in the age of AI hallucinations. We verify, monitor, and optimize your narrative across all major LLMs.
                                    </p>
                                    <div className="pt-8 flex flex-wrap gap-4">
                                        <button className="group relative px-8 py-4 rounded-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold transition-all flex items-center gap-3 overflow-hidden shadow-[0_0_20px_rgba(234,179,8,0.4)] hover:shadow-[0_0_40px_rgba(234,179,8,0.6)]">
                                            <span className="relative z-10 flex items-center gap-2">DEPLOY SENTINEL <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" /></span>
                                        </button>
                                        <Link href="/services/modelmentions">
                                            <button className="group relative px-8 py-4 rounded-full bg-transparent border border-yellow-500/30 hover:bg-yellow-500/10 text-yellow-400 font-bold transition-all flex items-center gap-3">
                                                <span className="relative z-10 flex items-center gap-2">READ MORE</span>
                                            </button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* WebDesign Section */}
                    <section id="webdesign" className="relative py-20 overflow-hidden bg-black/50 border border-white/5 rounded-3xl backdrop-blur-sm text-right lg:text-left">
                        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/10 via-black to-black pointer-events-none" />
                        <div className="absolute left-0 top-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/10 via-transparent to-transparent blur-3xl" />

                        <div className="max-w-7xl mx-auto px-4 relative z-10">
                            <div className="flex flex-col lg:flex-row-reverse items-center gap-20">
                                <div className="w-full lg:w-1/2">
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        className="relative aspect-square rounded-3xl overflow-hidden border border-indigo-500/20 bg-indigo-950/5 group"
                                    >
                                        <img
                                            src="/service_webdesign.png"
                                            alt="Web3 Design"
                                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                                        <div className="absolute bottom-8 left-8 right-8 p-6 rounded-2xl bg-black/60 backdrop-blur-md border border-indigo-500/30 shadow-2xl">
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="text-xs font-mono text-indigo-400 uppercase tracking-wider">Spatial Fidelity</span>
                                                <div className="flex items-center gap-2">
                                                    <span className="relative flex h-2 w-2">
                                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                                                    </span>
                                                    <span className="text-xs text-white uppercase font-mono">Immersive</span>
                                                </div>
                                            </div>
                                            <div className="flex items-baseline gap-2">
                                                <span className="text-4xl font-bold text-white tracking-widest font-mono">120fps</span>
                                                <span className="text-sm text-indigo-500 font-sans font-medium">Experience</span>
                                            </div>
                                        </div>
                                    </motion.div>
                                </div>

                                <div className="w-full lg:w-1/2 space-y-8 text-right lg:text-left">
                                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10">
                                        <Zap className="w-4 h-4 text-indigo-400" />
                                        <span className="text-xs font-mono uppercase tracking-wider text-indigo-300">Spatial Computing</span>
                                    </div>
                                    <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white">WebDesign</h2>
                                    <p className="text-xl text-slate-400 leading-relaxed font-light border-l-0 lg:border-l-2 border-indigo-500/30 lg:pl-6">
                                        Defining the visual language of the Web3 era. We build holographic, high-performance interfaces that feel more like worlds than websites.
                                    </p>
                                    <div className="pt-8 flex flex-wrap gap-4 justify-end lg:justify-start">
                                        <button className="group relative px-8 py-4 rounded-full bg-indigo-500 hover:bg-indigo-400 text-black font-bold transition-all flex items-center gap-3 overflow-hidden shadow-[0_0_20px_rgba(99,102,241,0.4)] hover:shadow-[0_0_40px_rgba(99,102,241,0.6)]">
                                            <span className="relative z-10 flex items-center gap-2">IMAGINE NOW <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" /></span>
                                        </button>
                                        <Link href="/services/webdesign">
                                            <button className="group relative px-8 py-4 rounded-full bg-transparent border border-indigo-500/30 hover:bg-indigo-500/10 text-indigo-400 font-bold transition-all flex items-center gap-3">
                                                <span className="relative z-10 flex items-center gap-2">READ MORE</span>
                                            </button>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                </div>
            </TracingBeam>

            <Footer />
        </main >
    );
}
