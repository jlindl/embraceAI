'use client';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const agents = [
    {
        title: 'Sentinel',
        role: 'Autonomous Security Auditor',
        description: 'Real-time smart contract verification and threat detection.',
        image: '/web3_sentinel.png',
        gradient: 'from-blue-600/20 to-indigo-600/20',
        tag: 'Security'
    },
    {
        title: 'Nexus',
        role: 'Cross-Chain Oracle',
        description: 'Decentralized data aggregation and consensus validation.',
        image: '/web3_oracle.png',
        gradient: 'from-cyan-500/20 to-teal-500/20',
        tag: 'Infrastructure'
    },
    {
        title: 'Flux',
        role: 'Liquidity Manager',
        description: 'Algorithmic market making and yield optimization across AMMs.',
        image: '/web3_flux.png',
        gradient: 'from-amber-500/20 to-orange-500/20',
        tag: 'DeFi'
    }
];

export default function Web3Agents() {
    return (
        <section className="relative w-full py-32 bg-black text-white px-4">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between">
                    <div className="max-w-2xl">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-6xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-purple-300 to-pink-300"
                        >
                            Decentralized Workforce
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-slate-400 text-lg font-light leading-relaxed"
                        >
                            Autonomous agents operating on-chain, 24/7.
                        </motion.p>
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {agents.map((agent, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 + (i * 0.1) }}
                            className="group relative h-[28rem] w-full overflow-hidden rounded-3xl bg-neutral-900 border border-white/10"
                        >
                            {/* Image Background */}
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                style={{ backgroundImage: `url(${agent.image})` }}
                            />

                            {/* Gradient Overlay */}
                            <div className={cn(
                                "absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 transition-opacity duration-300",
                                agent.gradient
                            )} />

                            {/* Content */}
                            <div className="absolute inset-0 p-8 flex flex-col justify-end">

                                {/* Top Tag */}
                                <div className="absolute top-8 left-8">
                                    <span className="inline-block rounded-full px-3 py-1 text-[10px] font-mono uppercase tracking-widest backdrop-blur-md bg-white/10 text-white border border-white/10">
                                        {agent.tag}
                                    </span>
                                </div>

                                {/* Bottom Content */}
                                <div className="translate-y-4 transition-transform duration-300 group-hover:translate-y-0">
                                    <h3 className="mb-1 text-2xl font-bold text-white">
                                        {agent.title}
                                    </h3>
                                    <p className="mb-2 text-sm font-medium text-indigo-300 uppercase tracking-wider">
                                        {agent.role}
                                    </p>
                                    <p className="text-slate-400 text-sm leading-relaxed mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                                        {agent.description}
                                    </p>

                                    <div className="flex items-center text-xs font-mono text-white/70 group-hover:text-white transition-colors">
                                        <span>Initialize Agent</span>
                                        <ArrowUpRight className="ml-2 h-3 w-3" />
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
