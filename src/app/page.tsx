"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Metrics from "@/components/Metrics";
import GrowthScore from "@/components/GrowthScore";
import HowWeHelp from "@/components/HowWeHelp";
import Solutions from "@/components/Solutions";
import Industries from "@/components/Industries";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ComingSoon from "@/components/comingSoon";

export default function Home() {
  const [showComingSoon, setShowComingSoon] = useState(false);

  return (
    <>
      <Navbar
        isComingSoon={showComingSoon}
        onToggleComingSoon={() => setShowComingSoon((prev) => !prev)}
      />
      {showComingSoon ? (
        <main className="flex-1 flex flex-col">
          <ComingSoon onBackToSite={() => setShowComingSoon(false)} />
        </main>
      ) : (
        <>
          <main className="flex-1 flex flex-col">
            <Hero />
            <Metrics />
            <GrowthScore isComingSoon={showComingSoon}
              onToggleComingSoon={() => setShowComingSoon(true)} />
            <HowWeHelp />
            <Solutions />
            <Industries />
            <ContactSection />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}
