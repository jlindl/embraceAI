'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Bot, Network, MessageSquare, Palette, ArrowRight, ChevronRight } from 'lucide-react';

const brands = [
    {
        id: 'tradinglab',
        name: 'TradingLab',
        description: 'Algorithmic execution & automated capital deployment.',
        icon: Bot,
        href: '/services/tradinglab',
        image: '/blog_algo_warfare.png', // The Digital Bull
        color: 'text-emerald-400',
        gradient: 'from-emerald-400 to-cyan-500',
        border: 'border-emerald-500/50',
        bg: 'bg-emerald-500/10'
    },
    {
        id: 'integrate',
        name: 'Integrate',
        description: 'End-to-end automations & sovereign agent workflows.',
        icon: Network,
        href: '/services/integrate',
        image: '/blog_hyper_agents.png', // The Glowing Agent
        color: 'text-cyan-400',
        gradient: 'from-cyan-400 to-blue-600',
        border: 'border-cyan-500/50',
        bg: 'bg-cyan-500/10'
    },
    {
        id: 'modelmentions',
        name: 'ModelMentions',
        description: 'Viral brand injection & semantic dominance.',
        icon: MessageSquare,
        href: '/services/modelmentions',
        image: '/blog_seo_death.png', // The Burning Search
        color: 'text-yellow-400',
        gradient: 'from-yellow-400 to-orange-500',
        border: 'border-yellow-500/50',
        bg: 'bg-yellow-500/10'
    },
    {
        id: 'webdesign',
        name: 'WebDesign',
        description: 'Premium UI/UX and holographic interfaces.',
        icon: Palette,
        href: '/services/webdesign',
        image: '/service_webdesign.png',
        color: 'text-purple-400',
        gradient: 'from-purple-400 to-pink-500',
        border: 'border-purple-500/50',
        bg: 'bg-purple-500/10'
    }
];

export default function ServicesMegaMenu() {
    const [hoveredBrand, setHoveredBrand] = useState(brands[0]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="absolute top-full left-1/2 -translate-x-1/2 pt-8 w-[900px] max-w-[95vw]"
        >
            <div className="bg-[#050505]/95 backdrop-blur-2xl border border-white/10 rounded-[2rem] p-2 shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden relative grid grid-cols-[1fr_1.2fr] h-[450px]">

                {/* Left Pane: Navigation List */}
                <div className="flex flex-col p-6 space-y-2 relative z-10">
                    <div className="mb-4 pl-4">
                        <span className="text-xs font-mono uppercase tracking-[0.2em] text-slate-500">Select Protocol</span>
                    </div>
                    {brands.map((brand) => (
                        <Link
                            key={brand.id}
                            href={brand.href}
                            onMouseEnter={() => setHoveredBrand(brand)}
                            className="relative group"
                        >
                            <div className={cn(
                                "relative z-10 flex items-center gap-4 p-4 rounded-xl transition-all duration-300 border border-transparent",
                                hoveredBrand.id === brand.id
                                    ? "bg-white/[0.08] border-white/5"
                                    : "hover:bg-white/[0.04]"
                            )}>
                                <div className={cn(
                                    "w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300",
                                    hoveredBrand.id === brand.id ? cn(brand.bg, brand.color) : "bg-white/5 text-slate-400"
                                )}>
                                    <brand.icon className="w-5 h-5" />
                                </div>

                                <div className="flex-1">
                                    <h4 className={cn(
                                        "font-bold text-base transition-colors flex items-center gap-2",
                                        hoveredBrand.id === brand.id ? "text-white" : "text-slate-300"
                                    )}>
                                        {brand.name}
                                        {hoveredBrand.id === brand.id && (
                                            <ChevronRight className={cn("w-4 h-4 animate-in fade-in slide-in-from-left-2", brand.color)} />
                                        )}
                                    </h4>
                                    <p className={cn(
                                        "text-xs leading-relaxed transition-colors line-clamp-1",
                                        hoveredBrand.id === brand.id ? "text-slate-300" : "text-slate-500"
                                    )}>
                                        {brand.description}
                                    </p>
                                </div>
                            </div>

                            {/* Hover sidebar accent */}
                            {hoveredBrand.id === brand.id && (
                                <motion.div
                                    layoutId="active-indicator"
                                    className={cn("absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r-full bg-gradient-to-b", brand.gradient)}
                                />
                            )}
                        </Link>
                    ))}

                    <div className="mt-auto px-4 pt-4 border-t border-white/5">
                        <Link href="/services" className="flex items-center gap-2 text-xs font-mono text-slate-500 hover:text-white transition-colors uppercase tracking-wider">
                            View all services <ArrowRight className="w-3 h-3" />
                        </Link>
                    </div>
                </div>

                {/* Right Pane: Dynamic Preview */}
                <div className="relative rounded-[1.5rem] overflow-hidden m-2 border border-white/10 bg-black">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={hoveredBrand.id}
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.4 }}
                            className="absolute inset-0"
                        >
                            <div className="absolute inset-0 z-10 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
                            <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/50 to-transparent opacity-80" />

                            <img
                                src={hoveredBrand.image}
                                alt={hoveredBrand.name}
                                className="w-full h-full object-cover"
                            />

                            {/* Overlay Content */}
                            <div className="absolute bottom-0 left-0 p-8 z-20 max-w-[80%]">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 }}
                                >
                                    <div className={cn(
                                        "inline-flex items-center gap-2 px-3 py-1 rounded-full border bg-black/50 backdrop-blur-md mb-4",
                                        hoveredBrand.border
                                    )}>
                                        <div className={cn("w-1.5 h-1.5 rounded-full animate-pulse", hoveredBrand.bg.replace('/10', ''))} />
                                        <span className={cn("text-[10px] font-bold uppercase tracking-widest", hoveredBrand.color)}>
                                            Active Protocol
                                        </span>
                                    </div>
                                    <h3 className="text-3xl font-black text-white mb-2 tracking-tight">
                                        {hoveredBrand.name}
                                    </h3>
                                    <p className="text-slate-300 text-sm leading-relaxed mb-6">
                                        {hoveredBrand.description}
                                    </p>
                                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white">
                                        Open Module <ArrowRight className="w-4 h-4" />
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Scanlines / Grid Overlay */}
                    <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20 pointer-events-none z-10" />
                </div>

            </div>
        </motion.div>
    );
}
