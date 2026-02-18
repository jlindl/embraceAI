'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import {
    Cpu,
    Activity,
    Search,
    ChevronRight,
    Zap,
    Bot,
    ArrowRight,
    Wifi
} from 'lucide-react';

import { Tilt } from './ui/Tilt';
import Link from 'next/link';

const agents = [
    {
        id: 'orchestrator',
        name: 'ORCHESTRATOR',
        role: 'Enterprise Workflow Core',
        brand: 'Integrate',
        theme: 'integrate',
        description: 'Self-healing workflow automation.',
        stats: { val: 99, label: 'Autonomy' },
        image: '/agent_integrate.png',
        icon: Bot,
        accent: 'text-cyan-400',
        border: 'border-cyan-500/50',
        shadow: 'shadow-cyan-500/20',
        bg: 'bg-cyan-950/20',
        link: '/services'
    },
    {
        id: 'strategist',
        name: 'STRATEGIST',
        role: 'Algorithmic Capital Engine',
        brand: 'TraidingLab',
        theme: 'trading',
        description: 'Quantitative market dominance.',
        stats: { val: 248, label: 'ROI %' },
        image: '/agent_trading.png',
        icon: Activity,
        accent: 'text-emerald-400',
        border: 'border-emerald-500/50',
        shadow: 'shadow-emerald-500/20',
        bg: 'bg-emerald-950/20',
        link: '/services/tradinglab'
    },
    {
        id: 'guardian',
        name: 'GUARDIAN',
        role: 'Brand Verification Matrix',
        brand: 'ModelMentions',
        theme: 'modelmentions',
        description: 'Immutable digital reputation defense.',
        stats: { val: 99.9, label: 'Accuracy' },
        image: '/agent_seo.png',
        icon: Search,
        accent: 'text-yellow-400',
        border: 'border-yellow-500/50',
        shadow: 'shadow-yellow-500/20',
        bg: 'bg-yellow-950/20',
        link: '/services'
    },
    {
        id: 'architect',
        name: 'ARCHITECT',
        role: 'Holographic Interface Designer',
        brand: 'WebDesign',
        theme: 'webdesign',
        description: 'Generative spatial UI paradigms.',
        stats: { val: 120, label: 'FPS' },
        image: '/web3_design.png',
        icon: Zap,
        accent: 'text-indigo-400',
        border: 'border-indigo-500/50',
        shadow: 'shadow-indigo-500/20',
        bg: 'bg-indigo-950/20',
        link: '/services'
    }
];

export default function AgentFoundry() {


    return (
        <section className="relative w-full py-20 bg-black text-white overflow-hidden min-h-screen flex flex-col items-center justify-center">

            {/* Global Scanning Line */}
            <div className="absolute inset-0 pointer-events-none z-0">
                <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent absolute top-0 animate-scan-y opacity-30" />
            </div>

            {/* Header */}
            <div className="w-full max-w-7xl mx-auto px-4 mb-12 relative z-10 flex flex-col items-center">
                <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-md animate-pulse">
                    <Wifi className="w-4 h-4 text-emerald-400 animate-ping absolute opacity-20" />
                    <Wifi className="w-4 h-4 text-emerald-400 relative" />
                    <span className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-400 font-bold">System Online</span>
                </div>
                <h2 className="text-6xl md:text-9xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-800 text-center uppercase">
                    Agent Foundry
                </h2>
                <p className="text-slate-400 max-w-2xl text-center mt-4 text-lg font-light tracking-wide">
                    Select an autonomous operator to initialize deployment.
                </p>
            </div>

            {/* Kinetic Grid */}
            <div className="w-full max-w-[1600px] mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
                {agents.map((agent, index) => (
                    <Tilt
                        key={agent.id}
                        className="relative h-[600px] group perspective-1000"
                        rotationFactor={12}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className={cn(
                                "relative w-full h-full rounded-3xl border border-white/5 overflow-hidden transition-all duration-500 ease-out",
                                "group-hover:z-50 group-hover:scale-[1.05] group-hover:shadow-2xl",
                                agent.bg, agent.border
                            )}
                        >
                            {/* Animated Background Grid */}
                            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10 group-hover:opacity-20 transition-opacity duration-500" />

                            {/* Scanning Light Effect inside Card */}
                            <div className={cn(
                                "absolute w-full h-[50%] bg-gradient-to-b from-transparent via-white/5 to-transparent -translate-y-full group-hover:translate-y-[200%] transition-transform duration-1000 ease-in-out pointer-events-none opacity-0 group-hover:opacity-100"
                            )} />

                            {/* Agent Image */}
                            <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
                                <motion.img
                                    src={agent.image}
                                    alt={agent.name}
                                    className="h-[80%] w-auto object-contain transition-transform duration-500 group-hover:scale-110 group-hover:-translate-y-4 filter grayscale-[0.5] group-hover:grayscale-0 drop-shadow-2xl"
                                />
                            </div>

                            {/* Content Overlay */}
                            <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black via-black/80 to-transparent flex flex-col justify-end h-1/2 transition-all duration-300">

                                {/* Top Meta */}
                                <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start opacity-50 group-hover:opacity-100 transition-opacity">
                                    <agent.icon className={cn("w-8 h-8", agent.accent)} />
                                    <span className="font-mono text-4xl font-bold text-white/10">{`0${index + 1}`}</span>
                                </div>

                                <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
                                    <span className={cn("text-xs font-mono uppercase tracking-widest block mb-2", agent.accent)}>
                                        {agent.brand}
                                    </span>
                                    <h3 className="text-3xl font-bold text-white mb-2 leading-none uppercase">
                                        {agent.name}
                                    </h3>
                                    <div className="h-1 w-12 bg-white/20 rounded-full mb-4 group-hover:w-full group-hover:bg-white transition-all duration-500" />

                                    <p className="text-sm text-slate-400 line-clamp-2 md:line-clamp-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                                        {agent.description}
                                    </p>

                                    {/* Action Buttons */}
                                    <div className="flex flex-col gap-3 mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">
                                        <button className={cn(
                                            "w-full py-3 rounded-lg font-bold text-black uppercase tracking-wider flex items-center justify-center gap-2 hover:scale-105 transition-transform",
                                            agent.accent.replace('text-', 'bg-').replace('-400', '-500')
                                        )}>
                                            Deploy Sequence <ChevronRight className="w-4 h-4" />
                                        </button>
                                        <Link href={agent.link} className="w-full">
                                            <button className="w-full py-3 rounded-lg border border-white/20 font-mono text-xs uppercase tracking-widest text-slate-300 hover:bg-white/10 transition-colors flex items-center justify-center gap-2">
                                                System Data <ArrowRight className="w-3 h-3" />
                                            </button>
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            {/* Status Indicator */}
                            <div className="absolute top-6 right-6 flex items-center gap-2">
                                <div className={cn("w-2 h-2 rounded-full animate-pulse", agent.accent.replace('text-', 'bg-'))} />
                                <span className={cn("text-[10px] font-mono uppercase opacity-60", agent.accent)}>Standby</span>
                            </div>

                        </motion.div>
                    </Tilt>
                ))}
            </div>
        </section>
    );
}
