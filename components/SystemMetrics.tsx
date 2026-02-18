'use client';
import React from 'react';
import { SpotlightCard } from './ui/Spotlight';
import { Cpu, Globe, Share2, ShieldCheck, Zap } from 'lucide-react';

const features = [
    {
        title: 'Hyper-Computational Fabric',
        description: 'Distributed processing nodes dynamically allocated across a global mesh network, ensuring zero-latency execution for complex AI models.',
        icon: <Cpu className="w-8 h-8 text-indigo-400" />,
    },
    {
        title: 'Neural Consensus Layer',
        description: 'Self-validating autonomous agents operated by a trustless verification protocol, eliminating single points of failure.',
        icon: <Share2 className="w-8 h-8 text-cyan-400" />,
    },
    {
        title: 'Sovereign Data Silos',
        description: 'End-to-end encrypted memory banks that ensure complete user ownership and compliance with global data standards.',
        icon: <ShieldCheck className="w-8 h-8 text-emerald-400" />,
    },
];

export default function SystemMetrics() {
    return (
        <section className="relative w-full py-32 bg-black text-white px-4 border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-20">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
                            HYPERSTRUCTURE
                        </h2>
                        <p className="text-slate-500 font-mono text-sm tracking-[0.2em] uppercase">
                            Core Infrastructure Layer
                        </p>
                    </div>
                    <div className="hidden md:block w-px h-16 bg-gradient-to-b from-white/20 to-transparent" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, idx) => (
                        <SpotlightCard key={idx} className="rounded-3xl p-8 min-h-[300px] flex flex-col justify-between group">
                            <div className="relative z-10">
                                <div className="mb-6 p-4 rounded-full bg-white/5 w-fit border border-white/10 group-hover:bg-white/10 transition-colors">
                                    {feature.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">
                                    {feature.title}
                                </h3>
                                <p className="text-slate-400 leading-relaxed font-light">
                                    {feature.description}
                                </p>
                            </div>

                            {/* Decorative line */}
                            <div className="relative z-10 mt-8 w-12 h-1 bg-gradient-to-r from-white/20 to-transparent group-hover:w-full transition-all duration-700 ease-out" />
                        </SpotlightCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
