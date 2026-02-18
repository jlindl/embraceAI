'use client';
import { motion } from 'framer-motion';
import GlassSurface from './GlassSurface';

export default function Perception() {
    return (
        <section className="relative w-full py-40 bg-black overflow-hidden flex flex-col items-center justify-center">

            {/* Title */}
            <div className="relative z-10 text-center mb-32">
                <motion.h2
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="text-6xl md:text-9xl font-bold tracking-tighter text-white mix-blend-difference"
                >
                    PERCEPTION
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-neutral-500 mt-4 tracking-[0.5em] text-sm uppercase"
                >
                    Reality is malleable
                </motion.p>
            </div>

            {/* The Artifacts Container */}
            <div className="flex flex-col md:flex-row gap-20 items-center justify-center relative z-10">

                {/* Artifact 1: The Prism (Chromatic Split) */}
                <div className="relative group">
                    <div className="absolute inset-0 bg-gradient-to-tr from-rose-500 via-transparent to-cyan-500 opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-60" />
                    <GlassSurface
                        width={280}
                        height={360}
                        borderRadius={4}
                        borderWidth={0}
                        opacity={0.1}
                        brightness={1.2}
                        mixBlendMode="color-dodge"
                        displace={0} // Sharp edges
                        distortionScale={200} // Extreme chromatic shift
                        redOffset={-20}
                        blueOffset={20}
                        className="cursor-crosshair"
                    >
                        <div className="h-full w-full flex items-center justify-center">
                            <div className="w-[1px] h-32 bg-white/50" />
                        </div>
                    </GlassSurface>
                    <p className="mt-6 text-center text-xs font-mono text-neutral-600 uppercase tracking-widest group-hover:text-white transition-colors">Fig. 01 — Prism</p>
                </div>

                {/* Artifact 2: The Lens (Magnification/Distortion) */}
                <div className="relative group">
                    <div className="absolute inset-0 bg-white/20 blur-[100px] rounded-full opacity-20 transition-all duration-500 group-hover:opacity-40" />
                    <GlassSurface
                        width={320}
                        height={320}
                        borderRadius={999} // Circular
                        borderWidth={0}
                        opacity={0.05}
                        brightness={1.4}
                        mixBlendMode="hard-light"
                        displace={40} // Heavy displacement
                        distortionScale={-150} // Fish-eye invert
                        redOffset={0}
                        blueOffset={0}
                        className="cursor-crosshair"
                    >
                        <div className="h-full w-full flex items-center justify-center border border-white/10 rounded-full">
                            <div className="w-2 h-2 bg-white rounded-full" />
                        </div>
                    </GlassSurface>
                    <p className="mt-6 text-center text-xs font-mono text-neutral-600 uppercase tracking-widest group-hover:text-white transition-colors">Fig. 02 — Lens</p>
                </div>

                {/* Artifact 3: The Flux (Organic Displacement) */}
                <div className="relative group">
                    <div className="absolute inset-0 bg-emerald-900/40 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    <GlassSurface
                        width={280}
                        height={360}
                        borderRadius={140}
                        borderWidth={0}
                        opacity={0.15}
                        brightness={1.1}
                        mixBlendMode="exclusion"
                        displace={15}
                        distortionScale={50}
                        redOffset={5}
                        greenOffset={15}
                        blueOffset={5}
                        className="cursor-crosshair"
                    >
                        <div className="h-full w-full flex flex-col justify-between p-8">
                            <div className="w-full h-[1px] bg-white/20" />
                            <div className="w-full h-[1px] bg-white/20" />
                            <div className="w-full h-[1px] bg-white/20" />
                            <div className="w-full h-[1px] bg-white/20" />
                            <div className="w-full h-[1px] bg-white/20" />
                        </div>
                    </GlassSurface>
                    <p className="mt-6 text-center text-xs font-mono text-neutral-600 uppercase tracking-widest group-hover:text-white transition-colors">Fig. 03 — Flux</p>
                </div>

            </div>

            {/* Ambient Light for Refraction Source */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[50vh] bg-gradient-to-r from-transparent via-white/5 to-transparent blur-3xl pointer-events-none" />

        </section>
    );
}
