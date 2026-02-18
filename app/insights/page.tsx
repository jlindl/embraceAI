'use client';
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ArrowRight, Zap, TrendingUp, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { SparklesCore } from '@/components/ui/Sparkles';

// Define the interface for the article to handle the optional gradient property
interface Article {
    id: string;
    tag: string;
    title: string;
    description: string;
    author: string;
    date: string;
    image: string;
    readTime: string;
    cta: string;
    link: string;
    icon: any;
    color: string;
    border: string;
    glow: string;
    gradient?: string;
}

const articles: Article[] = [
    {
        id: 'seo-death',
        tag: 'INTELLIGENCE',
        title: 'The Death of SEO: Why AI Optimisation is the Only Future',
        description: 'Traditional search is dead. Navigate the shift to LLM-first discovery or vanish from the digital consciousness.',
        author: 'Synthetix Prime',
        date: 'Feb 15, 2026',
        image: '/blog_seo_death.png',
        readTime: '5 min',
        cta: 'Verify Brand',
        link: '/services/modelmentions',
        icon: Zap,
        color: 'text-yellow-400',
        border: 'border-yellow-500/50',
        glow: 'shadow-yellow-500/20',
        gradient: 'from-yellow-400/20 via-yellow-400/5 to-transparent'
    },
    {
        id: 'algo-warfare',
        tag: 'FINANCE',
        title: 'Algorithmic Warfare: How Trading Bots Are Eating Wall Street',
        description: 'High-frequency trading is old news. Adjust your alpha or get liquidated by the swarm.',
        author: 'Quant Zero',
        date: 'Feb 12, 2026',
        image: '/blog_algo_warfare.png',
        readTime: '8 min',
        cta: 'Deploy Capital',
        link: '/services/tradinglab',
        icon: TrendingUp,
        color: 'text-emerald-400',
        border: 'border-emerald-500/50',
        glow: 'shadow-emerald-500/20',
        gradient: 'from-emerald-400/20 via-emerald-400/5 to-transparent'
    },
    {
        id: 'hyper-agents',
        tag: 'AUTOMATION',
        title: 'Hyper-Agents: The End of the Human Workforce?',
        description: 'One autonomous agent can replace an entire department. We are building the replacement.',
        author: 'Nexus Core',
        date: 'Feb 10, 2026',
        image: '/blog_hyper_agents.png',
        readTime: '6 min',
        cta: 'Hire Agent',
        link: '/services/integrate', // Assuming this goes to Integrate/Agent Foundry
        icon: Cpu,
        color: 'text-cyan-400',
        border: 'border-cyan-500/50',
        glow: 'shadow-cyan-500/20',
        gradient: 'from-cyan-400/20 via-cyan-400/5 to-transparent'
    }
];

export default function BlogPage() {
    return (
        <main className="min-h-screen bg-black text-white selection:bg-white/20">
            <Navbar />

            {/* Background Ambient Layers */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
                <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-purple-900/20 to-transparent blur-[100px]" />
                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-900/20 blur-[100px]" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 pt-40 pb-20">

                {/* Hero Header */}
                <div className="flex flex-col items-center text-center mb-32 relative">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mb-8 relative"
                    >
                        <div className="absolute inset-0 bg-indigo-500 blur-xl opacity-20 animate-pulse" />
                        <span className="relative z-10 inline-block px-6 py-2 text-xs font-mono tracking-[0.3em] font-bold text-indigo-300 border border-indigo-500/30 rounded-full bg-black/50 backdrop-blur-xl">
                            TRANSMISSIONS LOG
                        </span>
                    </motion.div>

                    <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-8 text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-slate-500">
                        INSIGHTS
                    </h1>

                    <div className="h-1 w-24 bg-gradient-to-r from-transparent via-indigo-500 to-transparent mb-12" />

                    <p className="text-xl md:text-2xl text-slate-400 max-w-3xl font-light leading-relaxed">
                        Decode the signal from the noise. Our research into <span className="text-white">Applied Intelligence</span>, <span className="text-white">Algorithmic Theory</span>, and <span className="text-white">Systemic Automation</span>.
                    </p>
                </div>

                {/* Blog Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {articles.map((article, idx) => (
                        <Link href={article.link} key={article.id} className="group cursor-pointer">
                            <motion.article
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1, duration: 0.5 }}
                                className={cn(
                                    "relative h-full flex flex-col bg-[#050505] rounded-[2rem] overflow-hidden border transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl",
                                    "border-white/5 group-hover:border-white/10"
                                )}
                            >
                                {/* Glowing Border Gradient on Hover */}
                                <div className={cn(
                                    "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none",
                                    "bg-gradient-to-b from-transparent via-transparent to-black/80"
                                )} />

                                <div className={cn(
                                    "absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                                    article.color.replace('text-', 'bg-')
                                )} />

                                {/* Image Container */}
                                <div className="relative aspect-[4/3] w-full overflow-hidden">
                                    <div className={cn("absolute inset-0 z-10 opacity-0 group-hover:opacity-20 transition-opacity duration-500 mix-blend-overlay bg-gradient-to-tr", article.gradient || "from-white to-transparent")} />
                                    <img
                                        src={article.image}
                                        alt={article.title}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter grayscale group-hover:grayscale-0"
                                    />

                                    {/* Tag */}
                                    <div className="absolute top-6 left-6 z-20">
                                        <span className={cn(
                                            "px-3 py-1 text-[10px] font-bold tracking-widest uppercase bg-black/80 backdrop-blur-md border rounded flex items-center gap-2",
                                            article.border, article.color
                                        )}>
                                            <article.icon className="w-3 h-3" />
                                            {article.tag}
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-8 flex flex-col flex-grow relative z-10 bg-gradient-to-b from-[#050505] to-black">
                                    <div className="flex items-center gap-4 text-xs font-mono text-slate-500 mb-6">
                                        <span>{article.date}</span>
                                        <span className="w-1 h-1 rounded-full bg-slate-700" />
                                        <span>{article.readTime} READ</span>
                                    </div>

                                    <h3 className="text-2xl md:text-3xl font-bold leading-tight text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-400 transition-all">
                                        {article.title}
                                    </h3>

                                    <p className="text-slate-400 text-sm leading-relaxed mb-8 line-clamp-3">
                                        {article.description}
                                    </p>

                                    <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-slate-700 to-black border border-white/10 flex items-center justify-center">
                                                <span className="text-[10px] font-bold text-white">{article.author.charAt(0)}</span>
                                            </div>
                                            <span className="text-xs font-mono text-slate-400">{article.author}</span>
                                        </div>

                                        <button className={cn(
                                            "flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-colors",
                                            article.color
                                        )}>
                                            {article.cta} <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                                        </button>
                                    </div>
                                </div>
                            </motion.article>
                        </Link>
                    ))}
                </div>

            </div>
            <Footer />
        </main>
    );
}
