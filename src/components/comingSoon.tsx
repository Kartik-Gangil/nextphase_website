"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function ComingSoon({ onBackToSite }: { onBackToSite: () => void }) {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0B1D3A]">

            {/* Background Glow */}
            <div className="absolute w-[600px] h-[600px] bg-[#0A66C2]/20 blur-[140px] rounded-full top-[-200px] left-[-200px]" />
            <div className="absolute w-[500px] h-[500px] bg-white/10 blur-[160px] rounded-full bottom-[-200px] right-[-200px]" />

            <div className="relative z-10 text-center px-6">

                {/* Logo / Brand */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="flex justify-center mb-6"
                >
                    <div className="flex items-center gap-3">
                       <Image src="/app_icon-removebg-preview.png" alt="App Icon" width={30} height={30} />
                        <span className="text-white text-2xl font-bold tracking-wide">
                            NextPhase
                        </span>
                    </div>
                </motion.div>

                {/* Heading */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-4xl md:text-6xl font-extrabold text-white leading-tight"
                >
                    Something Big is <span className="text-[#0A66C2]">Coming Soon</span>
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="mt-5 text-lg text-white/70 max-w-xl mx-auto"
                >
                    We’re building a next-generation platform to help businesses move forward,
                    scale faster, and enter the next phase of growth.
                </motion.p>

                {/* Email Box */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 }}
                    className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
                >
                    <input
                        type="email"
                        placeholder="Enter your email"
                        className="px-5 py-3 rounded-xl w-72 bg-[#1A1F2B] text-white outline-none border border-white/10 focus:border-[#0A66C2]"
                    />
                    <button className="px-6 py-3 rounded-xl bg-[#0A66C2] text-white font-semibold hover:bg-[#0952a3] transition">
                        Notify Me
                    </button>
                </motion.div>

                <motion.button
                    type="button"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    onClick={onBackToSite}
                    className="mt-8 rounded-full border border-white/20 px-5 py-2 text-sm font-semibold text-white/80 transition hover:text-white hover:cursor-pointer"
                >
                    Back to website
                </motion.button>

                {/* Footer Tagline */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="mt-10 text-sm text-white/40"
                >
                    Move Forward. Enter The Next Phase.
                </motion.p>
            </div>

            {/* Floating Animation Elements */}
            <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-20 left-20 w-4 h-4 bg-[#0A66C2] rounded-full opacity-50"
            />

            <motion.div
                animate={{ y: [0, 30, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute bottom-20 right-20 w-6 h-6 bg-white/30 rounded-full"
            />
        </section>
    );
}