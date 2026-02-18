'use client';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const projects = [
    {
        title: 'TraidingLab',
        category: 'Fintech',
        description: 'Next-generation algorithmic trading infrastructure handling $2B+ in annual volume.',
        image: '/trading_viz.png', // Will need to move generated file here
        gradient: 'from-emerald-500/80 to-teal-500/80'
    },
    {
        title: 'Integrate',
        category: 'Enterprise',
        description: 'Neural network orchestration for Fortune 500 supply chains.',
        image: '/network_viz.png', // Will need to move generated file here
        gradient: 'from-purple-500/80 to-indigo-500/80'
    }
];

export default function Portfolio() {
    return (
        <section className="relative w-full py-32 bg-black text-white px-4">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="mb-20">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 text-white"
                    >
                        Venture Spotlight
                    </motion.h2>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {projects.map((project, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 + (i * 0.1) }}
                            className="group relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-neutral-900 border border-white/10"
                        >
                            {/* Image Background */}
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                style={{ backgroundImage: `url(${project.image})` }}
                            />

                            {/* Overlay Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90" />

                            {/* Content */}
                            <div className="absolute inset-0 p-8 flex flex-col justify-end items-start">
                                <div className="mb-auto flex w-full justify-end">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 transition-all duration-300 group-hover:bg-white group-hover:text-black">
                                        <ArrowUpRight className="h-5 w-5" />
                                    </div>
                                </div>

                                <span className={cn("mb-3 inline-block rounded-full px-3 py-1 text-xs font-medium uppercase tracking-wider backdrop-blur-md bg-white/10 text-white")}>
                                    {project.category}
                                </span>

                                <h3 className="mb-2 text-3xl font-bold text-white">
                                    {project.title}
                                </h3>

                                <p className="max-w-md text-slate-300 font-light leading-relaxed">
                                    {project.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
