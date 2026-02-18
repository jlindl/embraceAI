"use client";
import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Singularity() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], [-50, 50]);
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

    useEffect(() => {
        if (!canvasRef.current || !containerRef.current) return;

        // --- THREE.JS SETUP ---
        const scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x000000, 0.002);

        // Camera Setup - Cinematic wide angle
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.z = 15;
        camera.position.y = 5;
        camera.lookAt(0, 0, 0);

        const renderer = new THREE.WebGLRenderer({
            canvas: canvasRef.current,
            alpha: true,
            antialias: true,
            powerPreference: "high-performance"
        });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // --- ACCRETION DISK (THE DATA SWARM) ---
        // Create thousands of particles orbiting the center
        const particlesGeometry = new THREE.BufferGeometry();
        const particleCount = 7000;

        const posArray = new Float32Array(particleCount * 3);
        const colorArray = new Float32Array(particleCount * 3);
        const sizeArray = new Float32Array(particleCount);

        const color1 = new THREE.Color("#4f46e5"); // Indigo
        const color2 = new THREE.Color("#06b6d4"); // Cyan
        const color3 = new THREE.Color("#d946ef"); // Fuchsia

        for (let i = 0; i < particleCount; i++) {
            // Spiral Distribution
            const angle = Math.random() * Math.PI * 2;
            const radius = 4 + Math.random() * 8; // Ring range
            const spiralOffset = angle + (radius * 0.5); // Twist

            const x = Math.cos(spiralOffset) * radius;
            const z = Math.sin(spiralOffset) * radius;
            // Flattened disk with some wave
            const y = (Math.random() - 0.5) * 0.5 + Math.sin(radius * 2) * 0.2;

            posArray[i * 3] = x;
            posArray[i * 3 + 1] = y;
            posArray[i * 3 + 2] = z;

            // Colors mixed based on radius
            const mixedColor = color1.clone().lerp(color2, Math.random()).lerp(color3, (radius - 4) / 8);
            colorArray[i * 3] = mixedColor.r;
            colorArray[i * 3 + 1] = mixedColor.g;
            colorArray[i * 3 + 2] = mixedColor.b;

            sizeArray[i] = Math.random() * 2;
        }

        particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
        particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));

        // Custom Shader Material for glowing dots
        // Using default PointsMaterial for reliability but tweaking blending
        const particlesMaterial = new THREE.PointsMaterial({
            size: 0.03,
            vertexColors: true,
            blending: THREE.AdditiveBlending,
            transparent: true,
            opacity: 0.8,
            depthWrite: false,
        });

        const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
        scene.add(particlesMesh);

        // --- THE EVENT HORIZON (BLACK HOLE) ---
        const holeGeometry = new THREE.SphereGeometry(3.5, 32, 32);
        const holeMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
        const holeMesh = new THREE.Mesh(holeGeometry, holeMaterial);
        scene.add(holeMesh);

        // --- THE PHOTON RING (GLOWING HALO) ---
        // A ring immediately around the hole
        const ringGeometry = new THREE.TorusGeometry(3.6, 0.05, 16, 100);
        const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending });
        const ringMesh = new THREE.Mesh(ringGeometry, ringMaterial);
        ringMesh.rotation.x = Math.PI / 2; // Flat
        scene.add(ringMesh);

        // --- ANIMATION ---
        const clock = new THREE.Clock();

        // Mouse Interaction
        let mouseX = 0;
        let mouseY = 0;
        const handleMouseMove = (event: MouseEvent) => {
            mouseX = (event.clientX / window.innerWidth) * 2 - 1;
            mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
        };
        window.addEventListener('mousemove', handleMouseMove);

        // Resize Handler
        const handleResize = () => {
            if (!containerRef.current) return;
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };
        window.addEventListener('resize', handleResize);

        const animate = () => {
            const elapsedTime = clock.getElapsedTime();

            // Rotate the entire particle system
            particlesMesh.rotation.y = elapsedTime * 0.1;

            // Subtle camera movement (breathing)
            camera.position.x += (mouseX * 2 - camera.position.x) * 0.02;
            camera.position.y += (5 + mouseY * 2 - camera.position.y) * 0.02;
            camera.lookAt(0, 0, 0);

            // Pulse the photon ring
            ringMesh.scale.x = 1 + Math.sin(elapsedTime * 3) * 0.02;
            ringMesh.scale.y = 1 + Math.sin(elapsedTime * 3) * 0.02;

            renderer.render(scene, camera);
            requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('resize', handleResize);
            // Cleanup Three.js
            particlesGeometry.dispose();
            particlesMaterial.dispose();
            holeGeometry.dispose();
            holeMaterial.dispose();
            ringGeometry.dispose();
            ringMaterial.dispose();
            renderer.dispose();
        };

    }, []);

    return (
        <section ref={containerRef} className="relative w-full h-screen overflow-hidden bg-black flex items-center justify-center">
            {/* 3D Canvas Layer */}
            <canvas ref={canvasRef} className="absolute inset-0 z-0" />

            {/* Gradient Overlay for blending */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black z-10 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50 z-10 pointer-events-none" />

            {/* Content Layer (Parallaxed) */}
            <motion.div
                style={{ y, opacity }}
                className="relative z-20 text-center px-4 max-w-5xl mx-auto mix-blend-screen"
            >
                <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-white/20 bg-white/5 backdrop-blur-md mb-8">
                    <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
                    </span>
                    <span className="font-mono text-sm tracking-[0.3em] text-indigo-200">HYPERSTRUCTURE v2.0</span>
                </div>

                <h2 className="text-6xl md:text-9xl font-black tracking-tighter text-white mb-8 drop-shadow-[0_0_50px_rgba(79,70,229,0.5)]">
                    THE <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-indigo-200 to-indigo-500">SINGULARITY</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16 text-left">
                    <div className="space-y-4 border-l-2 border-indigo-500/30 pl-6 backdrop-blur-sm">
                        <h3 className="text-2xl font-bold text-white">Infinite Scale</h3>
                        <p className="text-indigo-200/60 leading-relaxed">
                            Our decentralized neural fabric expands autonomously. As data density increases, so does computational gravity.
                        </p>
                    </div>
                    <div className="space-y-4 border-l-2 border-cyan-500/30 pl-6 backdrop-blur-sm">
                        <h3 className="text-2xl font-bold text-white">Zero Latency</h3>
                        <p className="text-cyan-200/60 leading-relaxed">
                            Event-driven architecture operating at the edge of the network. Decisions happen faster than human perception.
                        </p>
                    </div>
                    <div className="space-y-4 border-l-2 border-fuchsia-500/30 pl-6 backdrop-blur-sm">
                        <h3 className="text-2xl font-bold text-white">Self-Healing</h3>
                        <p className="text-fuchsia-200/60 leading-relaxed">
                            A biological restructuring protocol that detects voids and re-routes intelligence instantly.
                        </p>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
