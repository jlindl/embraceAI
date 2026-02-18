"use client";
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Brain, Sparkles, Zap, ArrowDown } from 'lucide-react';

const phases = [
    {
        id: '01',
        title: 'The Cognitive Ceiling',
        subtitle: 'Biological Trace',
        description: 'The human brain is the most powerful creative engine in existence, but it is bottlenecked by biological bandwidth. Alone, we are limited by how fast we can type, read, and process.',
        icon: Brain,
        color: 'text-indigo-400',
        gradient: 'from-blue-900/50 to-indigo-900/50',
        align: 'left',
        image: '/truth_cognitive_limit.png'
    },
    {
        id: '02',
        title: 'The Neural Prism',
        subtitle: 'Framework Integration',
        description: 'AI is not a replacement; it is a lens. By routing human intent through rigid, intelligent frameworks, we focus scattered creativity into a laser-sharp beam of execution.',
        icon: Sparkles,
        color: 'text-amber-400',
        gradient: 'from-amber-900/50 to-yellow-900/50',
        align: 'right',
        image: '/truth_framework_prism.png'
    },
    {
        id: '03',
        title: 'Infinite Leverage',
        subtitle: 'Amplified Reality',
        description: 'When the biological mind couples with machine speed, the result is not addition—it is multiplication. One architect can build a city. One trader can move a market.',
        icon: Zap,
        color: 'text-cyan-400',
        gradient: 'from-cyan-900/50 to-blue-900/50',
        align: 'left',
        image: '/truth_amplification.png'
    }
];

export default function CognitiveLeverage() {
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

            {/* Background Atmosphere */}
            <div className="absolute inset-0 w-full h-full pointer-events-none">
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-indigo-900/50 to-transparent" />
            </div>

            <div className="max-w-7xl mx-auto px-4 relative z-10">

                {/* Header Section */}
                <div className="text-center mb-40 max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8"
                    >
                        <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                        <span className="text-xs font-mono tracking-[0.2em] uppercase text-indigo-200">The Absolute Truth</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-5xl md:text-8xl font-black tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-slate-600"
                    >
                        INTELLIGENCE <br /> <span className="text-indigo-500">AMPLIFICATION</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-xl md:text-2xl text-slate-400 leading-relaxed font-light max-w-2xl mx-auto"
                    >
                        We do not believe in replacing the human. We believe in building an exoskeleton for the mind.
                    </motion.p>
                </div>

                {/* Timeline Container */}
                <div className="relative">
                    {/* Center Line Track */}
                    <div className="absolute left-[50%] top-0 bottom-0 w-[1px] bg-white/10 -translate-x-1/2 hidden md:block" />

                    {/* Active Filling Line */}
                    <motion.div
                        style={{ scaleY, transformOrigin: 'top' }}
                        className="absolute left-[50%] top-0 bottom-0 w-[4px] bg-gradient-to-b from-indigo-500 via-amber-500 to-cyan-500 -translate-x-1/2 origin-top hidden md:block blur-[4px]"
                    />
                    <motion.div
                        style={{ scaleY, transformOrigin: 'top' }}
                        className="absolute left-[50%] top-0 bottom-0 w-[2px] bg-white -translate-x-1/2 origin-top hidden md:block"
                    />

                    <div className="flex flex-col gap-40 pb-32">
                        {phases.map((phase, index) => (
                            <TruthCard key={phase.id} phase={phase} index={index} />
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}

function TruthCard({ phase, index }: { phase: typeof phases[0], index: number }) {
    const isLeft = index % 2 === 0;

    return (
        <div className={cn(
            "flex flex-col md:flex-row items-center justify-between gap-12 md:gap-0 relative",
            isLeft ? "md:flex-row" : "md:flex-row-reverse"
        )}>

            {/* Timeline Node (Center) */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 hidden md:flex items-center justify-center w-4 h-4 rounded-full bg-black border border-white/50">
                <div className={cn("absolute inset-0 rounded-full opacity-50 blur-md animate-pulse", phase.color.replace('text-', 'bg-'))} />
            </div>

            {/* Content Side */}
            <motion.div
                initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={cn(
                    "w-full md:w-[42%] relative",
                    isLeft ? "md:text-right" : "md:text-left"
                )}
            >
                <div className="flex flex-col gap-4">
                    <div className={cn("flex items-center gap-3", isLeft && "md:flex-row-reverse")}>
                        <phase.icon className={cn("w-6 h-6", phase.color)} />
                        <span className="font-mono text-sm tracking-widest uppercase text-slate-500">{phase.subtitle}</span>
                    </div>

                    <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight">{phase.title}</h3>
                    <p className="text-lg text-slate-400 leading-relaxed font-light">
                        {phase.description}
                    </p>
                </div>
            </motion.div>

            {/* Visual/Image Side */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="w-full md:w-[42%] relative group"
            >
                <div className="absolute -inset-1 rounded-[2.5rem] bg-gradient-to-r from-white/10 to-transparent opacity-20 blur-lg group-hover:opacity-40 transition-opacity duration-700" />
                <div className="relative rounded-[2rem] overflow-hidden border border-white/10 bg-black aspect-[4/3]">
                    <div className={cn("absolute inset-0 bg-gradient-to-tr mix-blend-color opacity-40 will-change-transform z-10", phase.gradient)} />
                    <img
                        src={phase.image}
                        alt={phase.title}
                        className="w-full h-full object-cover scale-100 group-hover:scale-110 transition-transform duration-1000"
                    />

                    {/* Data Overlay Effect */}
                    <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10 mix-blend-overlay" />
                </div>
            </motion.div>

        </div>
    );
}
