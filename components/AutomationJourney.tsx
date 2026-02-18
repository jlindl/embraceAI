'use client';
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Zap, Network, Bot, Workflow, ArrowDown } from 'lucide-react';

const phases = [
    {
        id: '01',
        title: 'The Fragmented Reality',
        subtitle: 'Current State',
        description: 'Businesses struggle with isolated data silos, disconnected tools, and manual workflows that stifle innovation and speed.',
        icon: Network,
        color: 'text-rose-400',
        gradient: 'from-rose-500 to-red-600',
        align: 'left',
        image: '/journey_fragmentation.png'
    },
    {
        id: '02',
        title: 'Intelligent Integration',
        subtitle: 'The Bridge',
        description: 'Our AI agents invisibly weave through your existing infrastructure, connecting disparate systems without disrupting daily operations.',
        icon: Workflow,
        color: 'text-cyan-400',
        gradient: 'from-cyan-400 to-blue-500',
        align: 'right',
        image: '/journey_integration.png'
    },
    {
        id: '03',
        title: 'Autonomous Evolution',
        subtitle: 'Future State',
        description: 'Self-optimizing systems that not only execute tasks but anticipate needs, ensuring your business is always ahead of the curve.',
        icon: Bot,
        color: 'text-emerald-400',
        gradient: 'from-emerald-400 to-green-500',
        align: 'left',
        image: '/journey_evolution.png'
    }
];

export default function AutomationJourney() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end']
    });

    const scaleY = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <section ref={containerRef} className="relative bg-black text-white py-32 overflow-hidden">

            {/* Background Elements */}
            <div className="absolute inset-0 w-full h-full pointer-events-none">
                <div className="absolute top-[10%] left-[20%] w-[30rem] h-[30rem] bg-purple-900/10 rounded-full blur-3xl" />
                <div className="absolute bottom-[20%] right-[10%] w-[25rem] h-[25rem] bg-indigo-900/10 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-4 relative z-10">

                {/* Header Section */}
                <div className="text-center mb-32 max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-6"
                    >
                        <Zap className="w-4 h-4 text-yellow-400 fill-yellow-400/20" />
                        <span className="text-xs font-mono tracking-wider uppercase text-slate-300">The Embrace Automation Arc</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-7xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-slate-500"
                    >
                        End-to-End <br /> Artificial Intelligence
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-slate-400 leading-relaxed"
                    >
                        From chaotic fragmentation to unified autonomy. We take you on a journey to transform your business logic into intelligent, self-driving systems.
                    </motion.p>
                </div>

                {/* Timeline Container */}
                <div className="relative">
                    {/* Center Line Track */}
                    <div className="absolute left-[50%] top-0 bottom-0 w-[2px] bg-white/5 -translate-x-1/2 hidden md:block" />

                    {/* Active Filling Line */}
                    <motion.div
                        style={{ scaleY, transformOrigin: 'top' }}
                        className="absolute left-[50%] top-0 bottom-0 w-[2px] bg-gradient-to-b from-indigo-500 via-purple-500 to-emerald-500 -translate-x-1/2 origin-top hidden md:block shadow-[0_0_15px_rgba(139,92,246,0.6)]"
                    />

                    <div className="flex flex-col gap-32 pb-32">
                        {phases.map((phase, index) => (
                            <PhaseCard key={phase.id} phase={phase} index={index} />
                        ))}
                    </div>
                </div>

                {/* Closing */}
                <div className="text-center mt-20">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block p-[1px] rounded-full bg-gradient-to-r from-transparent via-slate-500 to-transparent"
                    >
                        <button className="px-10 py-4 rounded-full bg-black relative group overflow-hidden transition-all hover:scale-105">
                            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                            <span className="relative z-10 text-white font-medium flex items-center gap-3">
                                Start Your Journey <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
                            </span>
                        </button>
                    </motion.div>
                </div>

            </div>
        </section>
    );
}

function PhaseCard({ phase, index }: { phase: typeof phases[0], index: number }) {
    const isLeft = index % 2 === 0;

    return (
        <div className={cn(
            "flex flex-col md:flex-row items-center justify-between gap-8 md:gap-0 relative",
            isLeft ? "md:flex-row" : "md:flex-row-reverse"
        )}>

            {/* Timeline Node (Center) */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 hidden md:flex items-center justify-center w-12 h-12 rounded-full border-4 border-black bg-neutral-900 shadow-2xl">
                <div className={cn("w-3 h-3 rounded-full animate-pulse", phase.color.replace('text-', 'bg-'))} />
            </div>

            {/* Content Side */}
            <motion.div
                initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={cn(
                    "w-full md:w-[42%] relative group",
                    isLeft ? "md:text-right" : "md:text-left"
                )}
            >
                <div className={cn(
                    "p-8 rounded-3xl border border-white/5 bg-white/[0.02] backdrop-blur-sm hover:bg-white/[0.05] transition-colors duration-500",
                    "hover:border-white/10 hover:shadow-2xl hover:shadow-purple-500/10"
                )}>
                    <div className={cn(
                        "flex items-center gap-4 mb-4",
                        isLeft ? "md:flex-row-reverse" : "md:flex-row"
                    )}>
                        <div className={cn(
                            "p-3 rounded-xl bg-white/5 border border-white/10",
                            phase.color
                        )}>
                            <phase.icon className="w-6 h-6" />
                        </div>
                        <div>
                            <span className="block text-xs font-mono text-slate-500">{phase.id} — {phase.subtitle}</span>
                            <h3 className="text-2xl font-bold text-white">{phase.title}</h3>
                        </div>
                    </div>
                    <p className="text-slate-400 leading-relaxed font-light">
                        {phase.description}
                    </p>
                </div>
            </motion.div>

            {/* Visual/Image Side */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.8, rotate: isLeft ? 10 : -10 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="w-full md:w-[42%] hidden md:block"
            >
                <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black/50 group-hover:shadow-purple-500/20 transition-all duration-500">
                   <div className={cn("absolute inset-0 bg-gradient-to-tr opacity-20 mix-blend-overlay z-10", phase.gradient)} />
                   <img 
                      src={phase.image} 
                      alt={phase.title}
                      className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                   />
                </div>
            </motion.div>

        </div>
    );
}
