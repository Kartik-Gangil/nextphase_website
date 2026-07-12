"use client";

import {
  Eye,
  ClipboardList,
  Cpu,
  TrendingUp,
} from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    icon: Eye,
    title: "Discover",
    description:
      "We analyze your business, market and identify hidden growth opportunities.",
  },
  {
    icon: ClipboardList,
    title: "Strategize",
    description:
      "We craft a custom roadmap tailored to your business goals.",
  },
  {
    icon: Cpu,
    title: "Implement",
    description:
      "Our team executes with modern technology and proven systems.",
  },
  {
    icon: TrendingUp,
    title: "Scale",
    description:
      "We continuously optimize and accelerate your business growth.",
  },
];

export default function HowWeHelp() {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    amount: 0.4,
  });

  return (
    <section
      ref={ref}
      id="how-we-grow"
      className="relative overflow-hidden bg-background py-24"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[140px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-24 text-center"
        >
          <span className="mb-4 inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
            OUR PROCESS
          </span>

          <h2 className="mb-6 text-4xl font-extrabold text-white lg:text-5xl">
            How We Help You Grow
          </h2>

          <p className="mx-auto max-w-2xl text-lg text-text-secondary">
            A proven four-step framework that transforms ambitious businesses
            into scalable brands.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Background Line */}
          {/* Desktop Horizontal Line */}
          <div className="absolute left-[12%] right-[12%] top-8 hidden h-[3px] rounded-full bg-white/10 md:block" />

          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 2, ease: "easeInOut" }}
            style={{ originX: 0 }}
            className="absolute left-[12%] right-[12%] top-8 hidden h-[3px] rounded-full bg-gradient-to-r from-primary via-tertiary to-primary md:block"
          />

          {/* Mobile Vertical Line */}
          <div className="absolute left-1/2 top-8 bottom-8 w-[3px] -translate-x-1/2 rounded-full bg-white/10 md:hidden" />

          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 2, ease: "easeInOut" }}
            style={{ originY: 0 }}
            className="absolute left-1/2 top-8 bottom-8 w-[3px] -translate-x-1/2 rounded-full bg-gradient-to-b from-primary via-tertiary to-primary md:hidden"
          />

          <div className="grid grid-cols-1 gap-14 md:grid-cols-4 md:gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={index}
                  initial={{
                    opacity: 0,
                    y: 60,
                  }}
                  animate={
                    isInView
                      ? {
                        opacity: 1,
                        y: 0,
                      }
                      : {}
                  }
                  transition={{
                    delay: index * 0.4,
                    duration: 0.6,
                  }}
                  whileHover={{
                    y: -10,
                  }}
                  className="group relative flex flex-col items-center text-center md:py-0 py-6"
                >
                  {/* Icon */}
                  <motion.div
                    initial={{
                      scale: 0,
                    }}
                    animate={
                      isInView
                        ? {
                          scale: 1,
                        }
                        : {}
                    }
                    transition={{
                      delay: index * 0.4 + 0.2,
                      duration: 0.45,
                      type: "spring",
                      stiffness: 200,
                    }}
                    whileHover={{
                      scale: 1.08,
                    }}
                    className="relative z-20 mb-8"
                  >
                    {/* Glow */}
                    <motion.div
                      animate={{
                        scale: [1, 1.25, 1],
                        opacity: [0.25, 0.5, 0.25],
                      }}
                      transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        delay: index * 0.3,
                      }}
                      className="absolute inset-0 rounded-full bg-primary blur-2xl"
                    />

                    {/* Circle */}
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-primary/30 bg-surface shadow-xl transition-all duration-300 group-hover:border-primary">
                      <Icon
                        className="h-7 w-7 text-primary"
                        strokeWidth={2.2}
                      />
                    </div>

                    {/* Step Number */}
                    <div className="absolute -bottom-2 left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-r from-primary to-tertiary text-xs font-bold text-white shadow-lg">
                      0{index + 1}
                    </div>
                  </motion.div>

                  {/* Card */}
                  <div className="h-full rounded-2xl border border-white/10 bg-surface/50 p-6 backdrop-blur transition-all duration-300 group-hover:border-primary/40 group-hover:shadow-[0_0_30px_rgba(0,150,255,0.12)]">
                    <h3 className="mb-3 text-xl font-bold text-white transition-colors group-hover:text-primary">
                      {step.title}
                    </h3>

                    <p className="text-sm leading-7 text-text-secondary">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}