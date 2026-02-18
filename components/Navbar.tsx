'use client';
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { cn } from '@/lib/utils';

import { useThemeContext } from './ThemeContext';

import ServicesMegaMenu from './ServicesMegaMenu';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const { hoveredTheme } = useThemeContext();
    const [isServicesHovered, setIsServicesHovered] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={cn(
                "fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 transition-all duration-300",
                scrolled ? "pt-4" : "pt-6"
            )}
        >
            <div
                className={cn(
                    "relative flex items-center justify-between px-8 py-3 rounded-full transition-all duration-300 backdrop-blur-md border border-white/10",
                    scrolled
                        ? "bg-black/50 w-[90%] md:w-[60%] shadow-lg shadow-purple-500/10"
                        : "bg-transparent w-[95%] md:w-[80%] border-transparent"
                )}
            >
                {/* Logo */}
                <Link href="/" className="relative flex items-center gap-2 group -ml-12">
                    {/* Spacer to reserve width without forcing height */}
                    <div className="w-28 h-10" />
                    <img
                        src="/logo_no_background.png"
                        alt="Embrace AI"
                        className={cn(
                            "absolute left-0 top-1/2 -translate-y-1/2 h-24 w-auto max-w-none object-contain transition-all duration-300 group-hover:scale-105",
                            hoveredTheme === 'trading' && "brightness-0 saturate-100 invert-[68%] sepia-[47%] saturate-[698%] hue-rotate-[101deg] brightness-[92%] contrast-[86%] drop-shadow-[0_0_5px_rgba(34,197,94,0.5)]",
                            hoveredTheme === 'integrate' && "brightness-0 saturate-100 invert-[80%] sepia-[0%] saturate-[0%] hue-rotate-[0deg] brightness-[90%] contrast-[90%] drop-shadow-[0_0_5px_rgba(255,255,255,0.3)]",
                            hoveredTheme === 'modelmentions' && "brightness-0 saturate-100 invert-[85%] sepia-[21%] saturate-[1286%] hue-rotate-[358deg] brightness-[102%] contrast-[104%] drop-shadow-[0_0_5px_rgba(234,179,8,0.5)]"
                        )}
                    />
                    <span className={cn(
                        "font-bold text-xl tracking-tight text-white transition-colors ml-1",
                        hoveredTheme === 'trading' ? "text-emerald-300" :
                            hoveredTheme === 'integrate' ? "text-slate-200" :
                                hoveredTheme === 'modelmentions' ? "text-yellow-400" :
                                    "group-hover:text-blue-200"
                    )}
                    >
                        Embrace <span className={cn(
                            "text-transparent bg-clip-text font-extrabold transition-all duration-300",
                            hoveredTheme === 'trading' ? "bg-gradient-to-r from-emerald-400 to-green-500" :
                                hoveredTheme === 'integrate' ? "bg-gradient-to-r from-slate-100 via-slate-300 to-slate-400" :
                                    hoveredTheme === 'modelmentions' ? "bg-gradient-to-r from-yellow-300 to-amber-500" :
                                        "bg-gradient-to-r from-sky-400 via-violet-400 to-fuchsia-400"
                        )}>AI</span>
                    </span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8">
                    <NavLink href="/about">About</NavLink>

                    {/* Services Dropdown Wrapper */}
                    <div
                        className="relative h-full flex items-center"
                        onMouseEnter={() => setIsServicesHovered(true)}
                        onMouseLeave={() => setIsServicesHovered(false)}
                    >
                        <div className="py-4"> {/* Padding for safe hover area */}
                            <NavLink href="/services">Services</NavLink>
                        </div>

                        <AnimatePresence>
                            {isServicesHovered && (
                                <ServicesMegaMenu />
                            )}
                        </AnimatePresence>
                    </div>

                    <NavLink href="/insights">Insights</NavLink>
                </div>

                {/* CTA */}
                <div className="flex items-center gap-4">
                    <Link href="/contact">
                        <button className="hidden md:inline-flex px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 text-sm font-medium transition-all hover:scale-105 text-white">
                            Contact Us
                        </button>
                    </Link>
                </div>
            </div>
        </motion.nav >
    );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <Link
            href={href}
            className="relative text-sm font-medium text-slate-300 hover:text-white transition-colors group"
        >
            {children}
            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300 group-hover:w-full" />
        </Link>
    );
}
