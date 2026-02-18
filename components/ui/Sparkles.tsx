"use client";
import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export const SparklesCore = ({
    id,
    background,
    minSize,
    maxSize,
    particleDensity,
    className,
    particleColor,
}: {
    id?: string;
    background?: string;
    minSize?: number;
    maxSize?: number;
    particleDensity?: number;
    className?: string;
    particleColor?: string;
}) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [context, setContext] = useState<CanvasRenderingContext2D | null>(null);
    const [particles, setParticles] = useState<any[]>([]);
    const [animationId, setAnimationId] = useState<number | null>(null);

    useEffect(() => {
        if (canvasRef.current) {
            setContext(canvasRef.current.getContext("2d"));
        }
    }, []);

    useEffect(() => {
        if (context) {
            const pxRatio = window.devicePixelRatio || 1;
            const initParticles = () => {
                const p = [];
                const canvas = canvasRef.current;
                if (!canvas) return;

                canvas.width = canvas.parentElement!.clientWidth * pxRatio;
                canvas.height = canvas.parentElement!.clientHeight * pxRatio;
                canvas.style.width = `${canvas.parentElement!.clientWidth}px`;
                canvas.style.height = `${canvas.parentElement!.clientHeight}px`;
                context.scale(pxRatio, pxRatio);

                for (let i = 0; i < (particleDensity || 50); i++) {
                    p.push({
                        x: Math.random() * canvas.width,
                        y: Math.random() * canvas.height,
                        size: Math.random() * ((maxSize || 2) - (minSize || 0.5)) + (minSize || 0.5),
                        speedX: Math.random() * 0.5 - 0.25,
                        speedY: Math.random() * 0.5 - 0.25,
                    });
                }
                setParticles(p);
            };

            initParticles();

            const render = () => {
                if (!context || !canvasRef.current) return;
                context.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

                // Background
                if (background) {
                    context.fillStyle = background;
                    context.fillRect(0, 0, canvasRef.current.width, canvasRef.current.height);
                }

                particles.forEach((p) => {
                    context.beginPath();
                    context.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                    context.fillStyle = particleColor || "#ffffff";
                    context.fill();

                    p.x += p.speedX;
                    p.y += p.speedY;

                    if (p.x < 0) p.x = canvasRef.current!.width;
                    if (p.x > canvasRef.current!.width) p.x = 0;
                    if (p.y < 0) p.y = canvasRef.current!.height;
                    if (p.y > canvasRef.current!.height) p.y = 0;
                });

                const id = requestAnimationFrame(render);
                setAnimationId(id);
            };

            render();

            const handleResize = () => {
                if (animationId) cancelAnimationFrame(animationId);
                initParticles();
                render();
            };

            window.addEventListener("resize", handleResize);
            return () => {
                if (animationId) cancelAnimationFrame(animationId);
                window.removeEventListener("resize", handleResize);
            }
        }
    }, [context, minSize, maxSize, particleDensity, particleColor, background]);

    return (
        <canvas
            ref={canvasRef}
            id={id}
            className={cn("opacity-100", className)}
        />
    );
};
