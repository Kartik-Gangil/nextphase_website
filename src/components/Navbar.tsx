"use client";

import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";

const navLinksContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.1,
    },
  },
};

const navLinkItem = {
  hidden: { y: -10, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Navbar({
  isComingSoon,
  onToggleComingSoon,
}: {
  isComingSoon: boolean;
  onToggleComingSoon: () => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const handleMobileNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    // Small delay to let the exit animation start before scrolling
    setTimeout(() => {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }, 150);
  };

  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-2 z-50 w-full glass border-b border-outline-variant/10 rounded-4xl"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-2"
          >
            <Image src="/app_icon-removebg-preview.png" alt="App Icon" width={30} height={30} />
            <span className="text-xl font-extrabold text-white tracking-tight">
              Next<span className="text-primary-container">Phase</span>
            </span>
          </motion.div>

          <motion.div
            variants={navLinksContainer}
            initial="hidden"
            animate="show"
            className="hidden md:flex items-center gap-8"
          >
            <motion.a variants={navLinkItem} href="#hero" className="text-sm font-medium text-on-surface-variant hover:text-white transition-colors">Home</motion.a>
            <motion.a variants={navLinkItem} href="#projects" className="text-sm font-medium text-on-surface-variant hover:text-white transition-colors">Projects</motion.a>
            <motion.a variants={navLinkItem} href="#growth-score" className="text-sm font-medium text-on-surface-variant hover:text-white transition-colors">Growth Hub</motion.a>
            <motion.a variants={navLinkItem} href="#how-we-grow" className="text-sm font-medium text-on-surface-variant hover:text-white transition-colors">Approach</motion.a>
            <motion.a variants={navLinkItem} href="#industries" className="text-sm font-medium text-on-surface-variant hover:text-white transition-colors">Industries</motion.a>
            <motion.a variants={navLinkItem} href="#contact" className="text-sm font-medium text-on-surface-variant hover:text-white transition-colors">Contact</motion.a>
            <motion.button variants={navLinkItem} onClick={() => {
              setIsOpen(false);
              onToggleComingSoon();
            }} className="text-sm font-medium text-on-surface-variant hover:cursor-pointer hover:text-white transition-colors">Blog</motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="hidden md:flex items-center gap-3"
          >
            {/* <button
              type="button"
              onClick={onToggleComingSoon}
              className="inline-flex items-center justify-center rounded-lg border border-primary-container/30 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-surface-container/40"
            >
              {isComingSoon ? "Back to Site" : "Coming Soon"}
            </button> */}
            <a
              href="#growth-score"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-container px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-container/90 transition-all hover-glow"
            >
              Analyze My Business
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-on-surface-variant hover:text-white focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden glass border-t border-outline-variant/10 px-4 pt-4 pb-6 space-y-3 overflow-hidden"
          >
            <a
              href="#hero"
              onClick={(e) => handleMobileNavClick(e, "#hero")}
              className="block px-3 py-2 rounded-md text-base font-medium text-on-surface-variant hover:text-white hover:bg-surface-container"
            >
              Home
            </a>
            <a
              href="#projects"
              onClick={(e) => handleMobileNavClick(e, "#projects")}
              className="block px-3 py-2 rounded-md text-base font-medium text-on-surface-variant hover:text-white hover:bg-surface-container"
            >
              Projects
            </a>
            <a
              href="#growth-score"
              onClick={(e) => handleMobileNavClick(e, "#growth-score")}
              className="block px-3 py-2 rounded-md text-base font-medium text-on-surface-variant hover:text-white hover:bg-surface-container"
            >
              Growth Hub
            </a>
            <a
              href="#how-we-grow"
              onClick={(e) => handleMobileNavClick(e, "#how-we-grow")}
              className="block px-3 py-2 rounded-md text-base font-medium text-on-surface-variant hover:text-white hover:bg-surface-container"
            >
              Approach
            </a>
            <a
              href="#industries"
              onClick={(e) => handleMobileNavClick(e, "#industries")}
              className="block px-3 py-2 rounded-md text-base font-medium text-on-surface-variant hover:text-white hover:bg-surface-container"
            >
              Industries
            </a>
            <a
              href="#contact"
              onClick={(e) => handleMobileNavClick(e, "#contact")}
              className="block px-3 py-2 rounded-md text-base font-medium text-on-surface-variant hover:text-white hover:bg-surface-container"
            >
              Contact
            </a>
            <button
              onClick={() => {
                setIsOpen(false);
                onToggleComingSoon();
              }}
              className="block px-3 py-2 rounded-md text-base font-medium text-on-surface-variant hover:text-white hover:bg-surface-container"
            >
              Blog
            </button>
            {/* <button
              type="button"
             
              className="flex w-full items-center justify-center rounded-lg border border-primary-container/30 px-4 py-3 text-sm font-semibold text-white hover:bg-surface-container/40"
            >
              {isComingSoon ? "Back to Site" : "Coming Soon"}
            </button> */}
            <div className="pt-4 border-t border-outline-variant/10">
              <a
                href="#growth-score"
                onClick={(e) => handleMobileNavClick(e, "#growth-score")}
                className="flex items-center justify-center gap-2 rounded-lg bg-primary-container px-4 py-3 text-sm font-semibold text-white hover:bg-primary-container/90 transition-all w-full"
              >
                Analyze My Business
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
