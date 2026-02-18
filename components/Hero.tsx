'use client';
import { motion } from 'framer-motion';
import BrandCard from './BrandCard';
import FloatingLines from './FloatingLines';
import { SparklesCore } from './ui/Sparkles';
import { TextGenerateEffect } from './ui/TextGenerateEffect';
import { useThemeContext } from './ThemeContext';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function Hero() {
    const { hoveredTheme, setHoveredTheme } = useThemeContext();

    const brands = [
        {
            title: 'TRAIDINGLAB',
            description: 'AI powered trading intelligence and automated strategy research.',
            theme: 'trading' as const,
            ctaText: 'SEE MORE',
        },
        {
            title: 'INTEGRATE',
            description: 'Automated systems and AI agents that run modern businesses.',
            theme: 'integrate' as const,
            fullImageMode: true,
            imageSrc: '/integrate_card_premium.png',
            ctaText: 'VISIT SITE',
        },
        {
            title: 'ModelMentions',
            description: 'AI Brand Verification & Optimization for the generative age.',
            theme: 'modelmentions' as const,
            fullImageMode: true,
            imageSrc: '/modelmentions_card.png',
            ctaText: 'VISIT SITE',
        },
        {
            title: 'WebDesign',
            description: 'Holographic, high-performance interfaces for the Web3 era.',
            theme: 'webdesign' as const,
            fullImageMode: true,
            imageSrc: '/web3_design.png',
            ctaText: 'ENQUIRE NOW',
        },
    ];

    return (
        <section className="relative min-h-screen w-full flex flex-col items-center justify-center py-20 md:py-32 px-4 overflow-hidden bg-black text-white antialiased">

            {/* Layer 1: Animated Ambience */}
            <div className="absolute inset-0 w-full h-full pointer-events-none opacity-60 rotate-180">
                <FloatingLines
                    enabledWaves={['top', 'middle', 'bottom']}
                    lineCount={[10, 15, 20]}
                    lineDistance={[8, 6, 4]}
                    bendRadius={5.0}
                    bendStrength={-0.5}
                    interactive={true}
                    parallax={true}
                    accentColor={
                        hoveredTheme === 'trading' ? '#003311' :
                            hoveredTheme === 'integrate' ? '#4A4A4A' :
                                hoveredTheme === 'modelmentions' ? '#332b00' : undefined
                    }
                />
            </div>

            {/* Layer 2: Sparkles (Interactive) */}
            <div className="absolute inset-0 w-full h-full pointer-events-none">
                <SparklesCore
                    id="tsparticlesfullpage"
                    background="transparent"
                    minSize={0.6}
                    maxSize={1.4}
                    particleDensity={100}
                    className="w-full h-full"
                    particleColor="#FFFFFF"
                />
            </div>

            <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-center">
                {/* Main Header */}
                <div className="text-center max-w-5xl mx-auto mb-12 relative px-4">
                    {/* Glitchy/Reveal Title */}
                    <div className="text-center mb-6">
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400">
                            Embrace
                            <br />
                            <span className="relative inline-block transition-all duration-500 min-w-[300px]">
                                {/* Placeholder for layout to prevent jumping, dynamically updates text from the longest possible string or current */}
                                <span className="opacity-0">
                                    {hoveredTheme === 'trading' ? 'TRAIDINGLAB' :
                                        hoveredTheme === 'integrate' ? 'INTEGRATE' :
                                            hoveredTheme === 'modelmentions' ? 'ModelMentions' :
                                                hoveredTheme === 'webdesign' ? 'WebDesign' :
                                                    'AI Solutions'}
                                </span>

                                {/* Default/Purple Theme */}
                                <span
                                    className={cn(
                                        "absolute inset-0 bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 to-purple-300 transition-opacity duration-500",
                                        hoveredTheme ? "opacity-0" : "opacity-100"
                                    )}
                                >
                                    AI Solutions
                                </span>

                                {/* Trading Theme */}
                                <span
                                    className={cn(
                                        "absolute inset-0 bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-green-600 drop-shadow-[0_0_15px_rgba(34,197,94,0.5)] transition-opacity duration-500",
                                        hoveredTheme === 'trading' ? "opacity-100" : "opacity-0"
                                    )}
                                >
                                    TRAIDINGLAB
                                </span>

                                {/* Integrate Theme */}
                                <span
                                    className={cn(
                                        "absolute inset-0 bg-clip-text text-transparent bg-gradient-to-r from-slate-100 via-slate-400 to-slate-200 drop-shadow-[0_0_15px_rgba(100,100,100,0.5)] transition-opacity duration-500",
                                        hoveredTheme === 'integrate' ? "opacity-100" : "opacity-0"
                                    )}
                                >
                                    INTEGRATE
                                </span>

                                {/* ModelMentions Theme */}
                                <span
                                    className={cn(
                                        "absolute inset-0 bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-amber-500 drop-shadow-[0_0_15px_rgba(234,179,8,0.5)] transition-opacity duration-500",
                                        hoveredTheme === 'modelmentions' ? "opacity-100" : "opacity-0"
                                    )}
                                >
                                    ModelMentions
                                </span>

                                {/* WebDesign Theme */}
                                <span
                                    className={cn(
                                        "absolute inset-0 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400 drop-shadow-[0_0_15px_rgba(99,102,241,0.5)] transition-opacity duration-500",
                                        hoveredTheme === 'webdesign' ? "opacity-100" : "opacity-0"
                                    )}
                                >
                                    WebDesign
                                </span>
                            </span>
                        </h1>
                    </div>

                    <div className="flex justify-center">
                        <TextGenerateEffect
                            words="Building intelligent systems that power the next generation of digital businesses"
                            className="text-xl md:text-2xl text-slate-400 font-light tracking-wide leading-relaxed max-w-3xl text-center"
                        />
                    </div>
                </div>

                {/* Brand Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full mb-8 px-2 md:px-0">
                    {brands.map((brand, index) => (
                        <motion.div
                            key={brand.title}
                            className="h-[24rem]"
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.5 + (index * 0.2) }}
                        >
                            <BrandCard
                                {...brand}
                                index={index + 2}
                                onMouseEnter={() => setHoveredTheme(brand.theme)}
                                onMouseLeave={() => setHoveredTheme(null)}
                            />
                        </motion.div>
                    ))}
                </div>

                <Link href="/services">
                    <motion.button
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 1.2 }}
                        className="relative inline-flex h-12 overflow-hidden rounded-full p-[1px] focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50"
                    >
                        <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
                        <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-slate-950 px-8 py-1 text-sm font-medium text-white backdrop-blur-3xl transition-colors hover:bg-slate-900">
                            Explore our ecosystem
                        </span>
                    </motion.button>
                </Link>
            </div>
        </section>
    );
}
