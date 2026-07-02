"use client";

import { useEffect, useRef } from "react";
import { BarChart3, Briefcase, Zap, ThumbsUp } from "lucide-react";
import { motion, useMotionValue, useSpring, useInView, animate, Variants } from "motion/react";

const metrics = [
  {
    icon: BarChart3,
    targetValue: 500,
    suffix: "+",
    label: "BUSINESSES ANALYZED",
  },
  {
    icon: Briefcase,
    targetValue: 30,
    suffix: "+",
    label: "PROJECTS DELIVERED",
  },
  {
    icon: Zap,
    targetValue: 3,
    suffix: "",
    label: "CORE GROWTH PILLARS",
  },
  {
    icon: ThumbsUp,
    targetValue: 98,
    suffix: "%",
    label: "CLIENT SATISFACTION",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    }
  }
};

const itemVariants : Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  }
};

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 30,
    stiffness: 100,
  });
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      const animation = animate(motionValue, value, {
        duration: 2.0,
        ease: [0.22, 1, 0.36, 1],
      });
      return () => animation.stop();
    }
  }, [isInView, motionValue, value]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Math.floor(latest).toString() + suffix;
      }
    });
  }, [springValue, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

export default function Metrics() {
  return (
    <section className="border-y border-outline-variant/10 bg-[#010813] py-10 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 items-center"
        >
          {metrics.map((metric, index) => {
            const IconComponent = metric.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="flex items-center gap-4 px-4 py-2 border-r last:border-r-0 border-outline-variant/10 col-span-1"
              >
                <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-lg bg-primary-container/10 border border-primary-container/20">
                  <IconComponent className="w-6 h-6 text-primary" strokeWidth={2} />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-none mb-1">
                    <AnimatedCounter value={metric.targetValue} suffix={metric.suffix} />
                  </span>
                  <span className="text-[10px] sm:text-xs font-bold text-text-secondary tracking-widest uppercase">
                    {metric.label}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
