'use client';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import {
    Layers,
    TrendingUp,
    Network,
    Globe,
    ArrowRight
} from 'lucide-react';

const features = [
    {
        id: '01',
        title: 'Venture Studio',
        description: 'Incubating and launching high-growth AI native companies. Providing the operational playbook, talent, and initial capital.',
        icon: Layers,
        color: 'text-fuchsia-400',
        gradient: 'from-fuchsia-500 to-purple-600'
    },
    {
        id: '02',
        title: 'Capital Allocation',
        description: 'Strategic deployment of resources into high-convexity opportunities across the digital asset landscape.',
        icon: TrendingUp,
        color: 'text-amber-400',
        gradient: 'from-amber-400 to-orange-500'
    },
    {
        id: '03',
        title: 'Shared Infrastructure',
        description: 'Unified technical backbone and legal framework allowing rapid deployment of new vertical agents.',
        icon: Network,
        color: 'text-cyan-400',
        gradient: 'from-cyan-400 to-blue-500'
    },
    {
        id: '04',
        title: 'Global Network',
        description: 'A decentralized ecosystem of partners, developers, and institutional liquidity providers spanning 12 jurisdictions.',
        icon: Globe,
        color: 'text-emerald-400',
        gradient: 'from-emerald-400 to-teal-500'
    },
];

export default function Features() {
    return (
        <section className="relative w-full py-32 bg-black text-white px-4">
            <div className="max-w-7xl mx-auto">

                {/* Section Header */}
                <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-8">
                    <div className="max-w-2xl">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 text-white"
                        >
                            Strategic Ecosystem
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-slate-400 text-lg font-light leading-relaxed max-w-lg"
                        >
                            A multi-disciplinary holding company powering the next generation of AI ventures.
                        </motion.p>
                    </div>
                    <div className="hidden md:block">
                        <span className="text-xs font-mono text-slate-600 uppercase tracking-widest">
                            Established 2024
                        </span>
                    </div>
                </div>

                {/* List Layout */}
                <div className="flex flex-col">
                    {features.map((feature, i) => (
                        <motion.div
                            key={feature.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 + (i * 0.1) }}
                            className="group relative border-b border-white/10"
                        >
                            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between py-12 md:py-16 px-4 md:px-8 transition-colors duration-500 group-hover:bg-white/[0.02]">

                                {/* Accent Bar on Hover */}
                                <div className={cn(
                                    "absolute left-0 top-0 bottom-0 w-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-gradient-to-b",
                                    feature.gradient
                                )} />

                                {/* Left: ID & Title */}
                                <div className="flex items-center gap-8 md:w-1/2">
                                    <span className="hidden md:block text-xs font-mono text-slate-600 group-hover:text-white transition-colors">
                                        {feature.id}
                                    </span>
                                    <div className="flex items-center gap-6">
                                        <div className={cn(
                                            "p-3 rounded-xl bg-white/5 border border-white/10 text-slate-300 transition-all duration-300 group-hover:scale-110 group-hover:border-white/20",
                                            feature.color
                                        )}>
                                            <feature.icon className="w-8 h-8" />
                                        </div>
                                        <h3 className="text-2xl md:text-4xl font-semibold tracking-tight text-white group-hover:translate-x-2 transition-transform duration-300">
                                            {feature.title}
                                        </h3>
                                    </div>
                                </div>

                                {/* Right: Description & Action */}
                                <div className="flex items-center justify-between md:w-1/2 mt-6 md:mt-0 pl-16 md:pl-0">
                                    <p className="text-slate-500 text-base md:text-lg font-light leading-relaxed max-w-sm group-hover:text-slate-300 transition-colors">
                                        {feature.description}
                                    </p>
                                    <div className="hidden md:flex items-center justify-center w-12 h-12 rounded-full border border-white/10 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                                        <ArrowRight className="w-5 h-5 text-white" />
                                    </div>
                                </div>

                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
