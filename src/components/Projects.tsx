"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Globe, Megaphone, TrendingUp, Cpu, Smartphone } from "lucide-react";
import Link from "next/link";

interface Project {
    title: string;
    category: string;
    description: string;
    icon: React.ComponentType<any>;
    metric: string;
    metricLabel: string;
    tech: string[];
    gradient: string;
    borderGlow: string;
    link?: string
}

const categories = ["All", "Technology", "Marketing", "Business Solutions", "Saas"];

const projects: Project[] = [
    {
        title: "Varsha Research Organization",
        category: "Technology",
        description: "A dynamic website for a research organization, showcasing their research papers and publications.",
        icon: Globe,
        metric: "+142%",
        metricLabel: "Conversion Rate",
        tech: ["React.js", "Express", "Razorpay", "Tailwind", "Zenodo", "AWS"],
        gradient: "from-primary-container/20 to-tertiary/20",
        borderGlow: "hover:shadow-primary/10",
        link: "https://varsharesearchorganization.com/"
    },
    {
        title: "ReadmeUp",
        category: "Saas",
        description: "Generate a Professional GitHub README in Seconds with AI.",
        icon: Cpu,
        metric: "-40%",
        metricLabel: "Latency Reduction",
        tech: ["TypeScript", "Vercel", "Gemini", "Next.js"],
        gradient: "from-purple-600/20 to-pink-500/20",
        borderGlow: "hover:shadow-purple-500/10",
        link: "https://readmeup.creovateio.in/"
    },
    {
        title: "HeyChat",
        category: "Saas",
        description: `AI-Powered WhatsApp Bot That Handles Customer Conversations for You.
    Automate support, answer queries instantly, qualify leads, and engage customers 24/7. So your business never misses an opportunity.
    `,
        icon: Cpu,
        metric: "3.2x",
        metricLabel: "Pipeline Value",
        tech: ["TypeScript", "Gemini", "Groq", "Railways", "Docker"],
        gradient: "from-purple-600/20 to-pink-500/20",
        borderGlow: "hover:shadow-purple-500/10",
    },
    {
        title: "Marriage Bureau",
        category: "Technology",
        description: "A matrimonial platform designed to help individuals find their life partners with ease and security.",
        icon: Smartphone,
        metric: "100+",
        metricLabel: "Leads",
        tech: ["SEO", "React", "Growth Funnels", "MongoDB", "Express", "Hostinger"],
        gradient: "from-emerald-600/20 to-teal-500/20",
        borderGlow: "hover:shadow-emerald-500/10",
        link: "https://leelafacility.in/"
    },
    {
        title: "Retina Flow",
        category: "Technology",
        description: "A Multitenant Eye-Care Hospital Software manage Hospitals floor operations and management seamlessly.",
        icon: Smartphone,
        metric: "500+",
        metricLabel: "Active Users",
        tech: ["React Native", "TypeScript", "Web3", "Biometrics"],
        gradient: "from-amber-600/20 to-orange-500/20",
        borderGlow: "hover:shadow-orange-500/10",
    },
    {
        title: "ShriJi Enclave",
        category: "Marketing",
        description: "Empowering a Leading Real Estate Brand with High-Performance Digital Marketing. Generating Quality Leads, Increasing Brand Visibility, and Driving Sustainable Business Growth.",
        icon: Megaphone,
        metric: "700k",
        metricLabel: "Monthly ROAs",
        tech: ["Financial Modeling", "Process Mapping", "Scale Strategy"],
        gradient: "from-red-600/20 to-rose-500/20",
        borderGlow: "hover:shadow-rose-500/10",
        link: "https://shrijideveloper.in/"
    }
];

export default function Projects() {
    const [activeCategory, setActiveCategory] = useState("All");

    const filteredProjects = activeCategory === "All"
        ? projects
        : projects.filter((p) => p.category === activeCategory);

    return (
        <section id="projects" className="py-20 lg:py-28 relative overflow-hidden bg-background">
            {/* Background glow effects */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-[500px] w-[500px] rounded-full bg-primary-container/5 blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-10 -z-10 h-[300px] w-[300px] rounded-full bg-tertiary/5 blur-[100px] pointer-events-none" />

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="text-xs font-bold text-primary uppercase tracking-widest">
                        Case Studies & Success Stories
                    </span>
                    <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
                        Engineered for Scale. Proven by Results.
                    </h2>
                    <p className="mt-4 text-base sm:text-lg text-text-secondary leading-relaxed">
                        Explore how we've helped high-growth businesses and enterprises leverage marketing, technology, and strategic solutions to enter their next phase.
                    </p>
                </div>

                {/* Filter Categories */}
                <div className="flex flex-wrap justify-center items-center gap-3 mb-12">
                    {categories.map((category) => {
                        const isActive = activeCategory === category;
                        return (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`relative px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide transition-all border cursor-pointer ${isActive
                                    ? "bg-primary-container text-white border-primary-container shadow-md shadow-primary/10"
                                    : "bg-surface-container/20 text-on-surface-variant border-outline-variant/10 hover:text-white hover:border-outline-variant/30"
                                    }`}
                            >
                                {category}
                            </button>
                        );
                    })}
                </div>

                {/* Projects Grid */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeCategory}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        variants={{
                            hidden: { opacity: 0 },
                            visible: {
                                opacity: 1,
                                transition: {
                                    staggerChildren: 0.05
                                }
                            },
                            exit: {
                                opacity: 0,
                                y: -10,
                                transition: {
                                    duration: 0.15,
                                    ease: "easeOut"
                                }
                            }
                        }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                    >
                        {filteredProjects.map((project) => {
                            const Icon = project.icon;
                            return (
                                <motion.div
                                    key={project.title}
                                    variants={{
                                        hidden: { opacity: 0, y: 15, scale: 0.96 },
                                        visible: {
                                            opacity: 1,
                                            y: 0,
                                            scale: 1,
                                            transition: {
                                                type: "spring",
                                                stiffness: 150,
                                                damping: 18
                                            }
                                        }
                                    }}
                                    whileHover={{ y: -6 }}
                                    className={`flex flex-col bg-surface-container/20 border border-outline-variant/10 rounded-xl p-6 hover-glow relative group overflow-hidden ${project.borderGlow}`}
                                >
                                    <Link href={project.link || "#"}>
                                        {/* Decorative background gradient */}
                                        <div className={`absolute -right-16 -top-16 w-32 h-32 rounded-full bg-gradient-to-br ${project.gradient} blur-2xl group-hover:scale-150 transition-transform duration-500`} />

                                        {/* Header / Icon */}
                                        <div className="flex items-center justify-between mb-6">
                                            <div className="w-10 h-10 rounded-lg bg-surface-container-high/40 border border-outline-variant/10 flex items-center justify-center text-primary">
                                                <Icon className="w-5 h-5" />
                                            </div>
                                            <span className="text-xs font-bold text-text-secondary uppercase tracking-widest bg-surface-container/40 px-3 py-1 rounded-full border border-outline-variant/10">
                                                {project.category}
                                            </span>
                                        </div>

                                        {/* Content */}
                                        <div className="flex-grow">
                                            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors flex items-center gap-1.5">
                                                {project.title}
                                                <ArrowUpRight className="w-4 h-4 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300 text-primary" />
                                            </h3>
                                            <p className="text-sm text-text-secondary leading-relaxed mb-6">
                                                {project.description}
                                            </p>
                                        </div>

                                        {/* Divider */}
                                        <div className="h-px bg-outline-variant/10 w-full mb-6" />

                                        {/* Metrics & Tech */}
                                        <div className="space-y-5">
                                            {/* Metric */}
                                            <div className="flex flex-col">
                                                <span className="text-3xl font-extrabold text-white tracking-tight leading-none">
                                                    {project.metric}
                                                </span>
                                                <span className="text-[10px] font-bold text-primary tracking-widest uppercase mt-1.5">
                                                    {project.metricLabel}
                                                </span>
                                            </div>

                                            {/* Tech tags */}
                                            <div className="flex flex-wrap gap-1.5">
                                                {project.tech.map((t) => (
                                                    <span
                                                        key={t}
                                                        className="text-[10px] font-semibold text-on-surface-variant/80 bg-surface-container-highest/20 border border-outline-variant/10 px-2 py-0.5 rounded"
                                                    >
                                                        {t}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </AnimatePresence>

                {/* Bottom CTA */}
                <div className="mt-16 text-center">
                    <p className="text-sm text-text-secondary">
                        Ready to achieve similar results?{" "}
                        <a
                            href="#contact"
                            className="text-primary font-bold hover:underline inline-flex items-center gap-1 group"
                        >
                            Partner with NextPhase
                            <span className="group-hover:translate-x-1 transition-transform inline-block">&rarr;</span>
                        </a>
                    </p>
                </div>

            </div>
        </section>
    );
}
