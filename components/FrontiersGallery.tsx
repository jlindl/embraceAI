'use client';
import { motion } from 'framer-motion';
import CircularGallery from './CircularGallery';
import { SparklesCore } from './ui/Sparkles';
import { Crosshair, Scan, Signal } from 'lucide-react';

const items = [
    { image: '/product_tradinglab.png', text: 'Crypto Deployment ($TRAID)' },
    { image: '/web3_gaming.png', text: 'Gaming AI Brains' },
    { image: '/web3_design.png', text: 'Holographic Web Design' },
    { image: '/web3_governance.png', text: 'Decentralized Governance' },
    { image: '/web3_sentinel.png', text: 'Web3 Security' }
];

export default function FrontiersGallery() {
    return (
        <section className="relative w-full py-32 bg-black text-white px-4 overflow-hidden">

            {/* --- LAYER 0: WARP FIELD BACKGROUND --- */}
            <div className="absolute inset-0 w-full h-full pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black z-10" />
                {/* High speed stars */}
                <SparklesCore
                    id="warp-stars"
                    background="transparent"
                    minSize={0.5}
                    maxSize={2}
                    particleDensity={50}
                    className="w-full h-full opacity-50"
                    particleColor="#FFFFFF"
                />
            </div>

            {/* --- LAYER 1: TECH HUD OVERLAY --- */}
            <div className="absolute inset-0 w-full h-full pointer-events-none z-20">
                {/* Horizontal Scanline */}
                <div className="absolute top-0 left-0 w-full h-1 bg-cyan-500/20 shadow-[0_0_20px_rgba(6,182,212,0.5)] animate-[scan_4s_linear_infinite]"
                    style={{ animation: 'scan 8s linear infinite' }} />

                {/* Corner Brackets */}
                <div className="absolute top-10 left-10 w-32 h-32 border-l-2 border-t-2 border-cyan-500/30 rounded-tl-3xl" />
                <div className="absolute top-10 right-10 w-32 h-32 border-r-2 border-t-2 border-cyan-500/30 rounded-tr-3xl" />
                <div className="absolute bottom-10 left-10 w-32 h-32 border-l-2 border-b-2 border-cyan-500/30 rounded-bl-3xl" />
                <div className="absolute bottom-10 right-10 w-32 h-32 border-r-2 border-b-2 border-cyan-500/30 rounded-br-3xl" />

                {/* HUD Widgets */}
                <div className="absolute top-16 left-16 flex items-center gap-2 text-cyan-500/60 font-mono text-xs">
                    <Crosshair className="w-4 h-4 animate-spin-slow" />
                    <span>SECTOR: FRONTIER_09</span>
                </div>
                <div className="absolute bottom-16 right-16 flex items-center gap-2 text-cyan-500/60 font-mono text-xs text-right">
                    <span>SYSTEM: ONLINE</span>
                    <Signal className="w-4 h-4 animate-pulse" />
                </div>
            </div>

            {/* --- LAYER 2: CONTENT --- */}
            <div className="max-w-7xl mx-auto mb-16 relative z-30 text-center">
                {/* Glitch Title */}
                <div className="relative inline-block">
                    <motion.h2
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-7xl font-bold tracking-tighter mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-500 relative z-10"
                    >
                        ARCHITECTING TOMORROW
                    </motion.h2>
                    {/* Decorative Blur behind title */}
                    <div className="absolute inset-0 bg-cyan-500/20 blur-3xl rounded-full opacity-20" />
                </div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-slate-400 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto"
                >
                    <span className="text-cyan-400 font-mono text-sm tracking-widest uppercase block mb-4">Transmission Incoming...</span>
                    The next frontier is decentralized and autonomous. We are building the infrastructure for the Web3 era, from AI gaming economies to holographic interfaces.
                </motion.p>
            </div>

            {/* --- LAYER 3: THE GALLERY --- */}
            <div className="h-[600px] w-full relative z-30">
                <CircularGallery
                    items={items}
                    bend={3}
                    textColor="#ffffff"
                    borderRadius={0.05}
                />
            </div>

            {/* Custom Keyframes for Scanline (Global styles usually, but inline here for speed if valid or relying on tailwind config if set up) */}
            <style jsx global>{`
                @keyframes scan {
                    0% { top: -10%; opacity: 0; }
                    10% { opacity: 1; }
                    90% { opacity: 1; }
                    100% { top: 110%; opacity: 0; }
                }
                .animate-spin-slow {
                    animation: spin 3s linear infinite;
                }
            `}</style>
        </section>
    );
}
