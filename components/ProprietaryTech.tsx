'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SparklesCore } from './ui/Sparkles';
import { Spotlight } from './ui/Spotlight';
import { cn } from '@/lib/utils';
import { Send, CheckCircle2, ArrowRight } from 'lucide-react';

type BrandKey = 'modelmentions' | 'tradinglab' | 'integrate' | 'webdesign';

interface BrandConfig {
    key: BrandKey;
    name: string;
    tagline: string;
    colors: {
        primary: string;
        gradient: string;
        glow: string;
        border: string;
    };
    fields: string[];
}

const brands: Record<BrandKey, BrandConfig> = {
    modelmentions: {
        key: 'modelmentions',
        name: 'ModelMentions',
        tagline: 'Brand Verification & SEO',
        colors: {
            primary: 'text-yellow-400',
            gradient: 'from-yellow-400 to-amber-500',
            glow: 'shadow-yellow-500/20',
            border: 'border-yellow-500/30'
        },
        fields: ['Brand Name', 'Focus Keywords', 'Current Status']
    },
    tradinglab: {
        key: 'tradinglab',
        name: 'TRAIDINGLAB',
        tagline: 'Algorithmic Capital',
        colors: {
            primary: 'text-emerald-400',
            gradient: 'from-emerald-400 to-cyan-600',
            glow: 'shadow-emerald-500/20',
            border: 'border-emerald-500/30'
        },
        fields: ['Investment Capital', 'Strategy Type', 'Risk Level']
    },
    integrate: {
        key: 'integrate',
        name: 'INTEGRATE',
        tagline: 'Enterprise Automation',
        colors: {
            primary: 'text-slate-300',
            gradient: 'from-slate-300 via-slate-500 to-slate-700',
            glow: 'shadow-white/20',
            border: 'border-white/20'
        },
        fields: ['Company Size', 'Current CRM', 'Primary Goal']
    },
    webdesign: {
        key: 'webdesign',
        name: 'WebDesign',
        tagline: 'Holographic Interfaces',
        colors: {
            primary: 'text-indigo-400',
            gradient: 'from-indigo-400 via-purple-400 to-cyan-400',
            glow: 'shadow-indigo-500/30',
            border: 'border-indigo-500/40'
        },
        fields: ['Project Type', 'Desired Style', 'Timeline']
    }
};

export default function ProprietaryTech() {
    const [activeTab, setActiveTab] = useState<BrandKey>('webdesign');
    const [formState, setFormState] = useState({ name: '', email: '', message: '', custom: {} as Record<string, string> });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const activeBrand = brands[activeTab];

    const validate = () => {
        const newErrors: Record<string, string> = {};
        if (!formState.name) newErrors.name = 'Identity required';
        if (!formState.email) newErrors.email = 'Channel required';
        else if (!/\S+@\S+\.\S+/.test(formState.email)) newErrors.email = 'Invalid frequency';
        if (!formState.message) newErrors.message = 'Parameters required';

        activeBrand.fields.forEach(field => {
            if (!formState.custom[field]) newErrors[field] = 'Required input';
        });

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            setIsSubmitting(true);
            // Simulate network request
            await new Promise(resolve => setTimeout(resolve, 2000));
            setIsSubmitting(false);
            setIsSuccess(true);
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <section className="relative w-full min-h-screen py-32 bg-black overflow-hidden flex items-center justify-center">
            <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill={activeTab === 'modelmentions' ? 'yellow' : activeTab === 'tradinglab' ? 'emerald' : activeTab === 'integrate' ? 'white' : 'indigo'} />

            {/* Dynamic Background */}
            <div className="absolute inset-0 transition-colors duration-1000 bg-black">
                <div className={cn(
                    "absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] opacity-20 blur-[120px] rounded-full transition-all duration-1000",
                    activeTab === 'modelmentions' ? "bg-yellow-600" :
                        activeTab === 'tradinglab' ? "bg-emerald-600" :
                            activeTab === 'integrate' ? "bg-slate-600" :
                                "bg-indigo-600"
                )} />
            </div>

            <div className="max-w-7xl mx-auto px-4 relative z-10 w-full">

                <div className="text-center mb-16 space-y-4">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-5xl md:text-8xl font-bold tracking-tighter text-white"
                    >
                        GET IN <span className={cn("text-transparent bg-clip-text bg-gradient-to-r transition-all duration-500", activeBrand.colors.gradient)}>TOUCH</span>
                    </motion.h2>
                    <p className="text-slate-400 text-lg uppercase tracking-[0.3em]">Select Your Service</p>
                </div>

                {/* Tabs */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {(Object.values(brands) as BrandConfig[]).map((brand) => (
                        <button
                            key={brand.key}
                            onClick={() => {
                                setActiveTab(brand.key);
                                setIsSuccess(false);
                                setErrors({});
                            }}
                            className={cn(
                                "relative px-6 py-3 rounded-full text-sm font-bold tracking-wider transition-all duration-300 uppercase overflow-hidden",
                                activeTab === brand.key ? "text-white" : "text-slate-500 hover:text-white"
                            )}
                        >
                            {activeTab === brand.key && (
                                <motion.span
                                    layoutId="activeTabBackground"
                                    className={cn("absolute inset-0 bg-white/10 border backdrop-blur-md rounded-full", brand.colors.border, brand.colors.glow)}
                                    initial={false}
                                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                />
                            )}
                            <span className="relative z-10">{brand.name}</span>
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">

                    {/* Visual Side */}
                    <div className="order-2 lg:order-1 relative">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, x: -50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 50 }}
                                transition={{ duration: 0.5 }}
                                className="relative rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm p-8 md:p-12 min-h-[500px] flex flex-col justify-between"
                            >
                                <div>
                                    <div className={cn("w-12 h-1 mb-8", activeBrand.colors.primary.replace('text-', 'bg-'))} />
                                    <h3 className="text-4xl font-bold text-white mb-2">{activeBrand.name}</h3>
                                    <p className={cn("text-xl font-medium mb-6", activeBrand.colors.primary)}>{activeBrand.tagline}</p>
                                    <p className="text-slate-400 leading-relaxed text-lg">
                                        Ready to deploy? Our systems are standing by to process your request.
                                        Fill out the parameters on the right to initiate a secure handshake with our team.
                                    </p>
                                </div>

                                <div className="mt-12 space-y-4">
                                    <div className="flex items-center gap-4 text-slate-300">
                                        <CheckCircle2 className={cn("w-5 h-5", activeBrand.colors.primary)} />
                                        <span>24/7 Automated Response</span>
                                    </div>
                                    <div className="flex items-center gap-4 text-slate-300">
                                        <CheckCircle2 className={cn("w-5 h-5", activeBrand.colors.primary)} />
                                        <span>Encrypted Communication</span>
                                    </div>
                                    <div className="flex items-center gap-4 text-slate-300">
                                        <CheckCircle2 className={cn("w-5 h-5", activeBrand.colors.primary)} />
                                        <span>Direct Engineer Access</span>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Form Side */}
                    <div className="order-1 lg:order-2">
                        <AnimatePresence mode="wait">
                            {isSuccess ? (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="min-h-[500px] flex flex-col items-center justify-center text-center p-8 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm"
                                >
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: "spring", stiffness: 200, damping: 10, delay: 0.2 }}
                                        className={cn("w-24 h-24 rounded-full flex items-center justify-center mb-6 bg-gradient-to-tr", activeBrand.colors.gradient)}
                                    >
                                        <CheckCircle2 className="w-12 h-12 text-black" />
                                    </motion.div>
                                    <h3 className="text-3xl font-bold text-white mb-2">Message Sent</h3>
                                    <p className="text-slate-400 max-w-sm">
                                        Your request has been received by the {activeBrand.name} team. We will get back to you shortly.
                                    </p>
                                </motion.div>
                            ) : (
                                <motion.form
                                    key={activeTab}
                                    variants={containerVariants}
                                    initial="hidden"
                                    animate="show"
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="space-y-6"
                                    onSubmit={handleSubmit}
                                >
                                    <div className="grid grid-cols-2 gap-6">
                                        <motion.div variants={itemVariants} className="space-y-2">
                                            <div className="flex justify-between">
                                                <label className="text-xs font-mono uppercase text-slate-500 ml-2 tracking-widest">Full Name</label>
                                                {errors.name && <span className="text-xs text-red-500 font-bold tracking-wider">{errors.name}</span>}
                                            </div>
                                            <input
                                                type="text"
                                                placeholder="Name"
                                                value={formState.name}
                                                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                                                className={cn(
                                                    "w-full bg-white/5 border rounded-xl px-4 py-4 text-white focus:outline-none focus:ring-1 focus:ring-white/30 focus:border-white/30 transition-all duration-300 placeholder:text-slate-600 focus:scale-[1.02] backdrop-blur-xl hover:bg-white/10 shadow-lg shadow-black/20",
                                                    errors.name ? "border-red-500/50 focus:border-red-500" : "border-white/10"
                                                )}
                                            />
                                        </motion.div>
                                        <motion.div variants={itemVariants} className="space-y-2">
                                            <div className="flex justify-between">
                                                <label className="text-xs font-mono uppercase text-slate-500 ml-2 tracking-widest">Email Address</label>
                                                {errors.email && <span className="text-xs text-red-500 font-bold tracking-wider">{errors.email}</span>}
                                            </div>
                                            <input
                                                type="email"
                                                placeholder="Email"
                                                value={formState.email}
                                                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                                                className={cn(
                                                    "w-full bg-white/5 border rounded-xl px-4 py-4 text-white focus:outline-none focus:ring-1 focus:ring-white/30 focus:border-white/30 transition-all duration-300 placeholder:text-slate-600 focus:scale-[1.02] backdrop-blur-xl hover:bg-white/10 shadow-lg shadow-black/20",
                                                    errors.email ? "border-red-500/50 focus:border-red-500" : "border-white/10"
                                                )}
                                            />
                                        </motion.div>
                                    </div>

                                    {activeBrand.fields.map((field, idx) => (
                                        <motion.div variants={itemVariants} key={idx} className="space-y-2">
                                            <div className="flex justify-between">
                                                <label className="text-xs font-mono uppercase text-slate-500 ml-2 tracking-widest">{field}</label>
                                                {errors[field] && <span className="text-xs text-red-500 font-bold tracking-wider">{errors[field]}</span>}
                                            </div>
                                            <input
                                                type="text"
                                                placeholder={`Enter ${field}...`}
                                                value={formState.custom[field] || ''}
                                                onChange={(e) => setFormState({ ...formState, custom: { ...formState.custom, [field]: e.target.value } })}
                                                className={cn(
                                                    "w-full bg-white/5 border rounded-xl px-4 py-4 text-white focus:outline-none focus:ring-1 focus:ring-white/30 focus:border-white/30 transition-all duration-300 placeholder:text-slate-600 focus:scale-[1.02] backdrop-blur-xl hover:bg-white/10 shadow-lg shadow-black/20",
                                                    errors[field] ? "border-red-500/50 focus:border-red-500" : "border-white/10"
                                                )}
                                            />
                                        </motion.div>
                                    ))}

                                    <motion.div variants={itemVariants} className="space-y-2">
                                        <div className="flex justify-between">
                                            <label className="text-xs font-mono uppercase text-slate-500 ml-2 tracking-widest">Project Details</label>
                                            {errors.message && <span className="text-xs text-red-500 font-bold tracking-wider">{errors.message}</span>}
                                        </div>
                                        <textarea
                                            rows={4}
                                            placeholder="Tell us about your project..."
                                            value={formState.message}
                                            onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                                            className={cn(
                                                "w-full bg-white/5 border rounded-xl px-4 py-4 text-white focus:outline-none focus:ring-1 focus:ring-white/30 focus:border-white/30 transition-all duration-300 placeholder:text-slate-600 resize-none focus:scale-[1.02] backdrop-blur-xl hover:bg-white/10 shadow-lg shadow-black/20",
                                                errors.message ? "border-red-500/50 focus:border-red-500" : "border-white/10"
                                            )}
                                        />
                                    </motion.div>

                                    <motion.button
                                        variants={itemVariants}
                                        disabled={isSubmitting}
                                        className={cn(
                                            "w-full py-5 rounded-xl font-bold text-lg tracking-wide uppercase flex items-center justify-center gap-3 transition-all duration-300 hover:gap-5 group relative overflow-hidden hover:scale-[1.02] active:scale-[0.98] shadow-xl",
                                            activeBrand.colors.border,
                                            "border",
                                            isSubmitting && "opacity-50 cursor-not-allowed"
                                        )}
                                    >
                                        <span className={cn(
                                            "absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity bg-gradient-to-r via-white/20 animate-pulse",
                                            activeBrand.colors.gradient
                                        )} />
                                        <span className={cn(
                                            "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full"
                                        )} style={{ transitionDuration: '1.5s' }} />

                                        <span className="relative z-10 flex items-center gap-3">
                                            {isSubmitting ? 'Sending...' : 'Submit Request'} {!isSubmitting && <ArrowRight className="w-5 h-5" />}
                                        </span>
                                    </motion.button>
                                </motion.form>
                            )}
                        </AnimatePresence>
                    </div>

                </div>

            </div>
        </section>
    );
}
