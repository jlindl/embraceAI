'use client';

import DomeGallery from './DomeGallery';

// Fallback to existing frontier images if generation is limited
const images = [
    // --- Batch 1 ---
    { src: '/dome_node_grid.png', alt: 'Global Grid' },
    { src: '/dome_node_matrix.png', alt: 'Matrix Code' },
    { src: '/dome_node_system.png', alt: 'Core System' },
    { src: '/dome_node_code.png', alt: 'Source Code' },
    { src: '/dome_node_cipher.png', alt: 'Encryption' },
    { src: '/dome_node_nexus.png', alt: 'Nexus Hub' },
    { src: '/dome_node_pulse.png', alt: 'System Pulse' },
    { src: '/dome_node_void.png', alt: 'Singularity' },
    { src: '/dome_node_synapse.png', alt: 'Synapse' },
    { src: '/dome_node_core.png', alt: 'Quantum Core' },
    { src: '/dome_node_flux.png', alt: 'Data Flux' },
    { src: '/dome_node_sentinel.png', alt: 'Sentinel' },

    // --- Batch 2 (Frontier Mix) ---
    { src: '/frontier_orbital.png', alt: 'Orbital Station' },
    { src: '/frontier_agi.png', alt: 'AGI Brain' },
    { src: '/frontier_quantum.png', alt: 'Quantum Chip' },
    { src: '/frontier_fusion.png', alt: 'Fusion Drive' },
    { src: '/frontier_synbio.png', alt: 'Bio Lab' },

    // --- Batch 3 (Repetition for Density) ---
    { src: '/dome_node_grid.png', alt: 'Grid Node' },
    { src: '/dome_node_matrix.png', alt: 'Digital Rain' },
    { src: '/dome_node_system.png', alt: 'Mainframe' },
    { src: '/dome_node_synapse.png', alt: 'Neural Path' },
    { src: '/dome_node_code.png', alt: 'Algorithm' },
    { src: '/dome_node_cipher.png', alt: 'Security' },
    { src: '/dome_node_nexus.png', alt: 'Linkage' },
    { src: '/dome_node_pulse.png', alt: 'Heartbeat' },
    { src: '/dome_node_void.png', alt: 'Event Horizon' },
    { src: '/dome_node_core.png', alt: 'Processor' },
    { src: '/dome_node_flux.png', alt: 'Flow State' },
    { src: '/dome_node_sentinel.png', alt: 'Firewall' },

    // --- Batch 4 (Maximum Saturation) ---
    { src: '/dome_node_grid.png', alt: 'Coordinate System' },
    { src: '/dome_node_matrix.png', alt: 'Data Stream' },
    { src: '/dome_node_system.png', alt: 'Architecture' },
    { src: '/dome_node_synapse.png', alt: 'Thought' },
    { src: '/dome_node_code.png', alt: 'Syntax' },
    { src: '/dome_node_nexus.png', alt: 'Connector' },
    { src: '/dome_node_pulse.png', alt: 'Life Signal' },
    { src: '/dome_node_void.png', alt: 'Null Space' },
    { src: '/frontier_orbital.png', alt: 'Satellite' },
    { src: '/frontier_agi.png', alt: 'Artificial Mind' },
    { src: '/frontier_quantum.png', alt: 'Qubit' },
    { src: '/frontier_fusion.png', alt: 'Tokamak' },
];

export default function NeuralDome() {
    return (
        <section className="relative w-full h-[120vh] bg-black overflow-hidden flex flex-col items-center justify-center">

            {/* Background Ambient */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1a1a1a_0%,_#000000_70%)] pointer-events-none" />

            {/* Section Title */}
            <div className="absolute top-20 left-0 w-full z-20 flex flex-col items-center justify-center pointer-events-none">
                <div className="w-[1px] h-20 bg-gradient-to-b from-transparent to-white/30 mb-6" />
                <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-white text-center drop-shadow-2xl">
                    GLOBAL INTELLIGENCE
                </h2>
                <p className="text-white/40 text-sm font-mono tracking-[0.5em] uppercase mt-4 mb-8">
                    The Neural Lattice
                </p>

                {/* Interaction Hint */}
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md animate-pulse">
                    <div className="w-2 h-2 bg-indigo-500 rounded-full animate-ping" />
                    <span className="text-[10px] font-mono uppercase tracking-widest text-indigo-300">Interactive Model • Drag to Rotate</span>
                </div>
            </div>

            {/* Background Image Layer */}
            <div className="absolute inset-0 z-0 opacity-60">
                <img
                    src="/deep_space_neural_bg.png"
                    alt="Deep Space Neural Network"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/60" /> {/* Dimming layer */}
            </div>

            <div className="relative z-10 w-full h-full scale-110">
                <DomeGallery
                    images={images}
                    fit={0.65}
                    minRadius={300}
                    maxRadius={800}
                    overlayBlurColor="#000000"
                    openedImageWidth="500px"
                    openedImageHeight="500px"
                    imageBorderRadius="4px"
                    openedImageBorderRadius="8px"
                    grayscale={false}
                />
            </div>

        </section>
    );
}
