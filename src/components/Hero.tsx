"use client";

import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";
import { motion, Variants } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 25, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.65,
      ease: [0.25, 1, 0.5, 1] as const,
    },
  },
};

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden pt-20 pb-16 lg:pt-28 lg:pb-35">
      {/* Background Image */}
      <Image
        src="/bg.png"
        alt="Background"
        fill
        priority
        className="-z-20 object-cover pointer-events-none select-none"
      />

      {/* Background Overlay */}
      <div className="absolute inset-0 -z-10 bg-black/10" />

      {/* Glow Effects */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute top-1/4 left-1/4 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-primary-container/10 blur-[100px]"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, delay: 0.2 }}
        className="absolute top-1/3 right-1/4 -z-10 h-96 w-96 translate-x-1/2 rounded-full bg-tertiary/10 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            <motion.span
              variants={itemVariants}
              className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-primary-container/20 bg-primary-container/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary"
            >
              NEXTPHASE GROWTH HUB
            </motion.span>

            <motion.h1
              variants={itemVariants}
              className="mb-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Move Forward.
              <br />
              Enter The{" "}
              <span className="bg-gradient-to-r from-primary to-tertiary bg-clip-text text-transparent">
                Next Phase.
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mb-10 max-w-xl text-lg leading-relaxed text-text-secondary sm:text-xl"
            >
              Growth through Marketing, Technology & Strategy. Built for
              businesses ready to scale.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row"
            >
              <a
                href="#growth-score"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-container px-6 py-4 text-base font-bold text-white transition-all hover:bg-primary-container/90"
              >
                Analyze My Business
                <ArrowRight className="h-5 w-5" />
              </a>


              <a
                href="#how-we-grow"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-outline-variant/30 px-6 py-4 text-base font-semibold text-white transition-all hover:bg-surface-container/40"
              >
                <Play className="h-4 w-4 fill-white" />
                See How It Works
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}