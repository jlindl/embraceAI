'use client';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { ArrowRight, Activity, Cpu, Globe, LucideIcon, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Tilt } from './ui/Tilt';
import { MouseEvent } from 'react';

interface BrandCardProps {
  title: string;
  description: string;
  theme: 'trading' | 'integrate' | 'web3' | 'modelmentions' | 'webdesign';
  index: number;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  fullImageMode?: boolean;
  imageSrc?: string;
  ctaText?: string;
}

export default function BrandCard({ title, description, theme, index, onMouseEnter, onMouseLeave, fullImageMode: propFullImageMode, imageSrc: propImageSrc, ctaText }: BrandCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const themeConfig = {
    trading: {
      icon: Activity,
      imageSrc: '/tradinglab_emerald_new.png',
      fullImageMode: true,
      gradient: 'from-emerald-400 to-cyan-400',
      borderGradient: 'from-emerald-500/50 via-cyan-400/50 to-emerald-500/50',
      iconColor: 'text-emerald-400',
      bgHover: 'group-hover:bg-emerald-500/20',
      label: 'Trading Intelligence',
      shadowColor: 'shadow-emerald-500/20',
      glowColor: 'bg-emerald-500'
    },
    integrate: {
      icon: Cpu,
      imageSrc: '/integrate_card_premium.png',
      logoAsTitle: true,
      logoSrc: '/integrate.png',
      gradient: 'from-slate-100 to-slate-400',
      borderGradient: 'from-slate-200/50 via-white/50 to-slate-200/50',
      iconColor: 'text-white',
      bgHover: 'group-hover:bg-white/20',
      label: 'System Integration',
      shadowColor: 'shadow-slate-500/20',
      glowColor: 'bg-white'
    },
    modelmentions: {
      icon: Sparkles,
      imageSrc: '/modelmentions_final.png',
      logoAsTitle: false,
      logoSrc: '/modelmentions_logo_hover.png',
      fullImageMode: true,
      gradient: 'from-amber-300 to-yellow-500',
      borderGradient: 'from-yellow-400/50 via-amber-300/50 to-yellow-400/50',
      iconColor: 'text-yellow-400',
      bgHover: 'group-hover:bg-yellow-500/20',
      label: 'Brand Verification',
      shadowColor: 'shadow-yellow-500/20',
      glowColor: 'bg-yellow-500'
    },
    web3: {
      icon: Globe,
      gradient: 'from-fuchsia-400 to-purple-400',
      borderGradient: 'from-fuchsia-500/50 via-purple-400/50 to-fuchsia-500/50',
      iconColor: 'text-fuchsia-400',
      bgHover: 'group-hover:bg-fuchsia-500/20',
      label: 'Web3 & Future',
      shadowColor: 'shadow-fuchsia-500/20',
      glowColor: 'bg-fuchsia-500'
    },
    webdesign: {
      icon: Globe,
      gradient: 'from-indigo-400 to-cyan-400',
      borderGradient: 'from-indigo-500/50 via-cyan-400/50 to-indigo-500/50',
      iconColor: 'text-indigo-400',
      bgHover: 'group-hover:bg-indigo-500/20',
      label: 'Web3 Design',
      logoSrc: '/logo_no_background.png',
      shadowColor: 'shadow-indigo-500/20',
      glowColor: 'bg-indigo-500'
    },
  };

  const config = themeConfig[theme as keyof typeof themeConfig] || themeConfig.trading;
  // @ts-ignore
  const imageSrc = propImageSrc || config.imageSrc;
  // @ts-ignore
  const fullImageMode = propFullImageMode ?? config.fullImageMode;
  // @ts-ignore
  const logoAsTitle = config.logoAsTitle;
  // @ts-ignore
  const logoSrc = config.logoSrc;
  const Icon = config.icon;

  return (
    <div
      className="h-full w-full group/card perspective-1000"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onMouseMove={handleMouseMove}
    >
      <Tilt rotationFactor={15} perspective={1000} className="h-full w-full">
        <div className={cn(
          "relative h-full w-full rounded-3xl overflow-hidden transition-all duration-500",
          "border border-white/10 bg-black/40 backdrop-blur-xl",
          "group-hover/card:border-white/20 group-hover/card:shadow-2xl",
          config.shadowColor
        )}>

          {/* Spotlight Effect */}
          <motion.div
            className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover/card:opacity-100"
            style={{
              background: useMotionTemplate`
                radial-gradient(
                  650px circle at ${mouseX}px ${mouseY}px,
                  rgba(255,255,255,0.1),
                  transparent 80%
                )
              `,
            }}
          />

          {/* Animated Gradient Border on Hover */}
          <div className={cn(
            "absolute inset-0 opacity-0 group-hover/card:opacity-100 transition-opacity duration-700 pointer-events-none",
            "bg-gradient-to-br border-2 border-transparent",
            config.borderGradient
          )} style={{ maskImage: 'linear-gradient(black, black)', WebkitMaskImage: 'linear-gradient(black, black)', maskComposite: 'exclude', WebkitMaskComposite: 'xor', padding: '1px' }} />

          {/* Background Image / Gradient */}
          {fullImageMode && imageSrc ? (
            <div className="absolute inset-0 z-0">
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10 opacity-80 group-hover/card:opacity-60 transition-opacity duration-500" />
              <img
                src={imageSrc}
                alt={title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-110"
              />
            </div>
          ) : (
            <div className="absolute inset-0 z-0 overflow-hidden">
              <div className={cn(
                "absolute -right-20 -top-20 h-96 w-96 rounded-full blur-3xl opacity-10 transition-all duration-700 group-hover/card:opacity-30 group-hover/card:scale-110",
                `bg-gradient-to-br ${config.gradient}`
              )} />
              <div className={cn(
                "absolute -left-20 -bottom-20 h-64 w-64 rounded-full blur-3xl opacity-5 transition-all duration-700 group-hover/card:opacity-20",
                `bg-gradient-to-tr ${config.gradient}`
              )} />
            </div>
          )}

          {/* Content Layer */}
          <div className="relative z-20 flex h-full flex-col justify-between p-6 md:p-8">

            {/* Header */}
            <div className="flex items-center justify-between">
              <div className={cn(
                "flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md shadow-lg transition-transform duration-300 group-hover/card:scale-110 group-hover/card:rotate-3",
                config.bgHover
              )}>
                {imageSrc && !logoAsTitle && !fullImageMode ? (
                  <img src={imageSrc} alt={`${title} icon`} className="h-6 w-6 object-contain" />
                ) : (
                  <Icon className={cn("h-6 w-6 transition-colors duration-300", config.iconColor)} />
                )}
              </div>
              <div className="rounded-full border border-white/5 bg-black/20 px-3 py-1 backdrop-blur-md">
                <span className="text-[10px] font-bold tracking-widest text-slate-300 uppercase">
                  {config.label}
                </span>
              </div>
            </div>

            {/* Main Content */}
            <div className="space-y-4">
              {/* Title */}
              <div>
                {logoAsTitle && logoSrc ? (
                  <div className="h-12 flex items-center mb-2">
                    <img src={logoSrc} alt={title} className="h-full w-auto object-contain brightness-0 invert opacity-90 group-hover/card:opacity-100 transition-opacity" />
                  </div>
                ) : (
                  <h3 className="text-3xl font-bold tracking-tight text-white mb-2">
                    {theme === 'trading' ? (
                      <span>TRADING<span className="text-emerald-400">AI</span></span>
                    ) : (
                      <span className={cn("bg-clip-text text-transparent bg-gradient-to-r", config.gradient)}>
                        {title}
                      </span>
                    )}
                  </h3>
                )}

                {/* Description - Hidden initially effectively, shown more clearly on hover if needed, or just cleaner now */}
                <p className="text-sm font-medium leading-relaxed text-slate-300/80 group-hover/card:text-white transition-colors duration-300 line-clamp-3">
                  {description}
                </p>
              </div>

              {/* CTA Button */}
              <button className={cn(
                "group/btn relative w-full overflow-hidden rounded-xl border border-white/10 bg-white/5 px-4 py-3 transition-all duration-300",
                "hover:bg-white/10 hover:border-white/30 hover:shadow-lg active:scale-95"
              )}>
                <div className="flex items-center justify-between">
                  <span className={cn(
                    "text-xs font-bold tracking-widest uppercase transition-colors duration-300",
                    fullImageMode ? "text-white" : config.iconColor
                  )}>
                    {ctaText || 'Explore'}
                  </span>
                  <ArrowRight className={cn(
                    "w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1",
                    fullImageMode ? "text-white" : config.iconColor
                  )}
                  />
                </div>
                {/* Button Glow */}
                <div className={cn(
                  "absolute inset-0 -z-10 opacity-0 group-hover/btn:opacity-20 transition-opacity duration-300 bg-gradient-to-r",
                  config.gradient
                )} />
              </button>
            </div>

          </div>
        </div>
      </Tilt>
    </div>
  );
}
