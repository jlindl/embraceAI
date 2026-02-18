import React from 'react';
import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="w-full py-10 px-4 pt-20 border-t border-white/10 bg-black/40 backdrop-blur-xl relative z-20">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex flex-col items-center md:items-start">
                    <Link href="/" className="flex items-center gap-3 group mb-2">
                        <img
                            src="/logo_no_background.png"
                            alt="Embrace AI"
                            className="h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-110"
                        />
                        <span className="font-bold text-xl tracking-tight text-white group-hover:text-blue-200 transition-colors">
                            Embrace <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-violet-400 to-fuchsia-400 font-extrabold">AI</span>
                        </span>
                    </Link>
                    <p className="text-slate-500 text-sm mt-2">
                        Pioneering the future of digital intelligence.
                    </p>
                </div>

                <div className="flex gap-8 text-sm text-slate-400">
                    <Link href="/services" className="hover:text-white transition-colors">Services</Link>
                    <Link href="/insights" className="hover:text-white transition-colors">Insights</Link>
                    <Link href="/about" className="hover:text-white transition-colors">About</Link>
                    <Link href="#" className="hover:text-white transition-colors">LinkedIn</Link>
                </div>

                <div className="text-slate-600 text-xs">
                    © {new Date().getFullYear()} Embrace AI Solutions. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
