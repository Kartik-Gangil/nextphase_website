"use client";

import React, { useState, useEffect } from "react";
import { Check, ShieldCheck, RefreshCw } from "lucide-react";

export default function GrowthScore({
  isComingSoon,
  onToggleComingSoon,
}: {
  isComingSoon: boolean;
  onToggleComingSoon: () => void;
}) {
  // Form states
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [city, setCity] = useState("");
  const [industry, setIndustry] = useState("");

  // Score visualization states
  const [score, setScore] = useState(0);
  const [targetScore, setTargetScore] = useState(82);
  const [isCalculating, setIsCalculating] = useState(false);
  const [isCalculated, setIsCalculated] = useState(true); // Default loaded with example data

  // Animation for the score progress circle
  useEffect(() => {
    let animationFrame: number;
    const animate = () => {
      setScore((prev) => {
        if (prev < targetScore) {
          const next = prev + 2;
          animationFrame = requestAnimationFrame(animate);
          return next > targetScore ? targetScore : next;
        }
        if (prev > targetScore) {
          const next = prev - 2;
          animationFrame = requestAnimationFrame(animate);
          return next < targetScore ? targetScore : next;
        }
        return prev;
      });
    };

    if (isCalculated) {
      animate();
    }

    return () => cancelAnimationFrame(animationFrame);
  }, [targetScore, isCalculated]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !businessName || !industry) {
      alert("Please fill in the required fields (Full Name, Business Name, and Industry) to calculate your score.");
      return;
    }

    setIsCalculating(true);
    setIsCalculated(false);
    setScore(0);

    // Simulate calculation
    setTimeout(() => {
      // Generate a mock score based on business inputs length or random factor
      const calculatedScore = Math.floor(Math.random() * 25) + 70; // 70 to 94
      setTargetScore(calculatedScore);
      setIsCalculating(false);
      setIsCalculated(true);
    }, 1500);
  };

  const getScoreStatus = (val: number) => {
    if (val >= 85) return { text: "Outstanding Growth Plan", color: "bg-green-100 text-green-800 border-green-200" };
    if (val >= 75) return { text: "Strong Potential", color: "bg-emerald-50 text-emerald-700 border-emerald-200" };
    return { text: "Moderate Opportunity", color: "bg-blue-50 text-blue-800 border-blue-200" };
  };

  const scoreStatus = getScoreStatus(score);

  // SVG dashOffset math
  const radius = 100;
  const strokeWidth = 10;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <section id="growth-score" className="bg-white text-slate-900 py-20 lg:py-28 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-left mb-16 max-w-3xl">
          <span className="text-xs font-bold text-primary-container tracking-wider uppercase mb-3 block">
            GET CLARITY. DRIVE GROWTH.
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight mb-4">
            Get Your Business Growth Score In Under <span className="text-primary-container">60 Seconds</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-medium">
            Answer a few quick questions and get a personalized growth snapshot.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* Form Side */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200/60 p-6 sm:p-8 rounded-xl shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col text-left">
                  <label className="text-xs font-bold text-slate-700 uppercase mb-2">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full bg-white border border-slate-300 rounded px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 transition-all text-sm font-medium"
                  />
                </div>
                <div className="flex flex-col text-left">
                  <label className="text-xs font-bold text-slate-700 uppercase mb-2">Mobile Number</label>
                  <input
                    type="tel"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-white border border-slate-300 rounded px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 transition-all text-sm font-medium"
                  />
                </div>
              </div>

              <div className="flex flex-col text-left">
                <label className="text-xs font-bold text-slate-700 uppercase mb-2">Business Name *</label>
                <input
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="ACME Corp"
                  className="w-full bg-white border border-slate-300 rounded px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 transition-all text-sm font-medium"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col text-left">
                  <label className="text-xs font-bold text-slate-700 uppercase mb-2">City</label>
                  <select
                    title="Select your city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded px-4 py-3 text-slate-900 focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 transition-all text-sm font-medium"
                  >
                    <option value="">Select City...</option>
                    <option value="New York">New York</option>
                    <option value="San Francisco">San Francisco</option>
                    <option value="London">London</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="flex flex-col text-left">
                  <label className="text-xs font-bold text-slate-700 uppercase mb-2">Industry *</label>
                  <select
                    required
                    title="Select your Industry"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded px-4 py-3 text-slate-900 focus:outline-none focus:border-primary-container focus:ring-2 focus:ring-primary-container/20 transition-all text-sm font-medium"
                  >
                    <option value="">Select Industry...</option>
                    <option value="SaaS / Software">SaaS / Software</option>
                    <option value="Fintech / Finance">Fintech / Finance</option>
                    <option value="Healthcare / Medtech">Healthcare / Medtech</option>
                    <option value="E-commerce / Retail">E-commerce / Retail</option>
                    <option value="Agency / Services">Agency / Services</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                // disabled={isCalculating}
                onClick={onToggleComingSoon}
                className="w-full flex items-center justify-center gap-2 rounded bg-primary-container px-6 py-4 text-base font-bold text-white hover:bg-primary-container/95 transition-all focus:ring-4 focus:ring-primary-container/20 shadow-md cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isCalculating ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    Calculating Your Growth Score...
                  </>
                ) : (
                  <>
                    Get My Growth Score →
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-slate-500 font-semibold mt-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                Your information is safe and confidential.
              </div>
            </form>
          </div>

          {/* Visualization Side */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center border border-slate-200/80 rounded-2xl p-8 bg-white shadow-lg w-full">
            {/* Score Ring container */}
            <div className="relative flex items-center justify-center w-52 h-52">
              <svg className="w-full h-full transform -rotate-90">
                {/* Background path */}
                <circle
                  cx="104"
                  cy="104"
                  r={radius}
                  stroke="#e2e8f0"
                  strokeWidth={strokeWidth}
                  fill="transparent"
                />
                {/* Animated active path */}
                <circle
                  cx="104"
                  cy="104"
                  r={radius}
                  stroke="#0a66c2"
                  strokeWidth={strokeWidth}
                  fill="transparent"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  className="transition-all duration-500 ease-out"
                />
              </svg>

              {/* Central Text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-xs font-bold text-slate-500 tracking-wider uppercase">Your Growth Score</span>
                <span className="text-5xl font-extrabold text-slate-900 tracking-tighter my-1">
                  {score}
                </span>
                <span className="text-xs font-bold text-slate-500">/ 100</span>
              </div>
            </div>

            {/* Score Badge */}
            {isCalculated && (
              <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold tracking-wide border mt-6 ${scoreStatus.color}`}>
                {scoreStatus.text}
              </span>
            )}

            <div className="w-full border-t border-slate-100 my-8" />

            <div className="text-center w-full">
              <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mb-4 block">
                SCORE IS BASED ON
              </span>
              <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
                {[
                  "Marketing Health",
                  "Technology Readiness",
                  "Brand Visibility",
                  "Growth Potential"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-left col-span-1">
                    <div className="flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-blue-50 text-primary-container">
                      <Check className="w-3.5 h-3.5" strokeWidth={3} />
                    </div>
                    <span className="text-xs font-bold text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
