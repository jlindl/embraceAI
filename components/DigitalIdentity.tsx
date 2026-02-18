'use client';
import Lanyard from './Lanyard';

export default function DigitalIdentity() {
    return (
        <section className="relative w-full h-screen bg-black overflow-hidden flex flex-col items-center justify-center">
            {/* Background Text */}
            <div className="absolute top-10 left-0 w-full text-center pointer-events-none z-10">
                <p className="text-white/20 text-sm font-mono tracking-[0.5em] uppercase">
                    Digital Identity
                </p>
            </div>

            <div className="w-full h-full">
                <Lanyard position={[0, 0, 20]} gravity={[0, -40, 0]} />
            </div>

            {/* Footer Text */}
            <div className="absolute bottom-10 w-full text-center pointer-events-none z-10">
                <p className="text-white/30 text-xs font-mono">
                    Interact to Reveal
                </p>
            </div>
        </section>
    );
}
