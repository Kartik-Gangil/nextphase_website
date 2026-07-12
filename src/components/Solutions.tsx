"use client";

import { Target, Code, Briefcase, ChevronRight } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const solutions = [
  {
    icon: Target,
    title: "Marketing",
    subtitle: "Get found. Get remembered. Get customers.",
    features: [
      "Digital Marketing",
      "Performance Campaigns",
      "Social Media Growth",
      "Branding & Positioning",
    ],
    link: "#contact",
    linkLabel: "Explore Marketing",
  },
  {
    icon: Code,
    title: "Technology",
    subtitle: "Build systems and digital products that scale.",
    features: [
      "Web Development",
      "Application Development",
      "Automation Solutions",
      "Cloud & Integrations",
    ],
    link: "#contact",
    linkLabel: "Explore Technology",
  },
  {
    icon: Briefcase,
    title: "Business Solutions",
    subtitle: "Turn vision into measurable and sustainable growth.",
    features: [
      "Business Strategy",
      "Process Optimization",
      "Growth Consulting",
      "Operations Management",
    ],
    link: "#contact",
    linkLabel: "Explore Solutions",
  },
];

export default function Solutions() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section
    id="solutions"
      ref={ref}
      className="py-20 lg:py-28 bg-surface-container-lowest/20 relative overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* HEADER */}
        <div className="mb-16 max-w-3xl">
          <span className="text-xs font-bold text-primary uppercase tracking-wider">
            THREE PILLARS. ONE MISSION.
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Solutions That Drive Real Growth
          </h2>
        </div>

        {/* GRID */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* ================= BASE TRACK (Desktop) ================= */}
          <div className="hidden md:block absolute top-10 left-10 right-10 h-[3px] bg-white/10 rounded-full" />

          {/* ================= NODE UNLOCK LINE (Desktop) ================= */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 1.8, ease: "easeInOut" }}
            style={{ originX: 0 }}
            className="hidden md:block absolute top-10 left-10 right-10 h-[3px] bg-gradient-to-r from-primary via-tertiary to-primary rounded-full"
          />

          {/* ================= MOBILE VERTICAL TRACK ================= */}
          <div className="md:hidden absolute left-1/2 top-10 bottom-10 w-[3px] -translate-x-1/2 bg-white/10 rounded-full" />

          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.8, ease: "easeInOut" }}
            style={{ originY: 0 }}
            className="md:hidden absolute left-1/2 top-10 bottom-10 w-[3px] -translate-x-1/2 bg-gradient-to-b from-primary via-tertiary to-primary rounded-full"
          />

          {/* ================= CARDS ================= */}
          {solutions.map((sol, index) => {
            const Icon = sol.icon;

            const delay = index * 0.6;
            const isActive = isInView && delay <= 1.2 + index * 0.6;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  delay: index * 0.4,
                  duration: 0.6,
                }}
                whileHover={{ y: -10 }}
                className="relative bg-surface border border-outline-variant/10 rounded-xl p-8 group transition-all"
              >

                {/* ================= NODE ================= */}
                <motion.div
                  animate={
                    isActive
                      ? {
                        scale: 1,
                        opacity: 1,
                      }
                      : {
                        scale: 0.85,
                        opacity: 0.4,
                      }
                  }
                  transition={{ duration: 0.5 }}
                  className="relative w-12 h-12 mb-6 flex items-center justify-center rounded-lg border"
                >

                  {/* Glow when active */}
                  {isActive && (
                    <motion.div
                      animate={{
                        scale: [1, 1.4, 1],
                        opacity: [0.2, 0.6, 0.2],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                      className="absolute inset-0 bg-primary blur-xl rounded-lg"
                    />
                  )}

                  <Icon
                    className={`w-6 h-6 relative z-10 ${isActive ? "text-primary" : "text-white/40"
                      }`}
                  />
                </motion.div>

                {/* TITLE */}
                <h3
                  className={`text-xl font-bold mb-2 transition-colors ${isActive ? "text-white" : "text-white/60"
                    } group-hover:text-primary`}
                >
                  {sol.title}
                </h3>

                {/* SUBTITLE */}
                <p className="text-sm text-text-secondary mb-6">
                  {sol.subtitle}
                </p>

                {/* FEATURES */}
                <ul className="space-y-3 mb-8">
                  {sol.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <ChevronRight className="w-4 h-4 text-primary" />
                      <span className="text-sm text-white/80">
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                {/* <a
                  href={sol.link}
                  className="inline-flex items-center gap-1 text-sm font-bold text-primary group-hover:gap-2 transition-all"
                >
                  {sol.linkLabel}
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a> */}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}