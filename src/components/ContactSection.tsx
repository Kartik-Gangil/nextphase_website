"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Phone, Mail, Calendar, ShieldCheck, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

export default function ContactSection() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [dateTime, setDateTime] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !dateTime) {
      alert("Please fill in Name, Email, and Preferred Time.");
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await fetch("/api/contact/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName,
          email,
          dateTime,
          message,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }
      // Reset form
      setFullName("");
      setEmail("");
      setDateTime("");
      setMessage("");
      
      setIsSubmitted(true)

    } catch (error: any) {
      alert(error.message || "Something went wrong.");
    }
    finally {
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
      }, 1500);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-surface-container-lowest relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-10 right-10 -z-10 h-72 w-72 rounded-full bg-primary-container/5 blur-[100px]" />
      <div className="absolute bottom-10 left-10 -z-10 h-72 w-72 rounded-full bg-tertiary/5 blur-[100px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Top Header */}
        <div className="text-left mb-16 max-w-3xl">
          <span className="text-xs font-bold text-primary tracking-wider uppercase mb-3 block">
            GET IN TOUCH
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-6">
            Moving Forward, <span className="bg-gradient-to-r from-primary to-tertiary bg-clip-text text-transparent">Together.</span>
          </h2>
          <p className="text-base sm:text-lg text-text-secondary leading-relaxed font-medium">
            Whether you&apos;re looking to scale your operations, refine your marketing strategy, or integrate cutting-edge technology, our team is ready to guide your next phase of growth.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">

          {/* Left Column: Sarah Chen Strategist profile & Contact details */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">

            {/* Sarah Chen Card */}
            <div className="rounded-xl border border-outline-variant/10 bg-surface p-6 sm:p-8 flex flex-col items-center sm:items-start text-center sm:text-left shadow-xl relative overflow-hidden group">
              {/* Soft lighting overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-container/5 to-transparent pointer-events-none" />

              {/* Profile Image & Name */}
              <div className="flex flex-col sm:flex-row items-center gap-6 mb-6 w-full">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-primary/20 flex-shrink-0">
                  <Image
                    src="/radhamohan.png"
                    alt="Sarah Chen"
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">Radhamohan Sharma</h3>
                  <p className="text-xs font-bold text-primary tracking-widest uppercase">
                    CEO & Founder
                  </p>
                </div>
              </div>

              {/* Quote */}
              <blockquote className="text-sm sm:text-base text-on-surface-variant font-medium italic leading-relaxed mb-6 border-l-2 border-primary-container/40 pl-4 text-left">
                &ldquo;I help visionaries bridge the gap between where they are and where they want to be. Let&apos;s design your roadmap to-market leadership.&rdquo;
              </blockquote>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4 w-full border-t border-outline-variant/10 pt-6">
                <div>
                  <div className="text-lg sm:text-xl font-extrabold text-white">5+</div>
                  <div className="text-[10px] sm:text-xs font-bold text-text-secondary tracking-wider uppercase">
                    YEARS EXPERIENCE
                  </div>
                </div>
                <div>
                  <div className="text-lg sm:text-xl font-extrabold text-white">30+</div>
                  <div className="text-[10px] sm:text-xs font-bold text-text-secondary tracking-wider uppercase">
                    BRANDS SERVED
                  </div>
                </div>
              </div>
            </div>

            {/* General Contact Info Blocks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              <a
                href="tel:+917470451658"
                className="flex items-center gap-4 rounded-lg border border-outline-variant/10 bg-surface/50 p-4 hover:border-primary/30 transition-all text-left"
              >
                <div className="w-10 h-10 rounded-lg bg-primary-container/10 border border-primary-container/20 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-text-secondary tracking-wider uppercase">PHONE SUPPORT</div>
                  <div className="text-sm font-bold text-white mt-0.5 hover:text-primary transition-colors">
                    +917470451658
                  </div>
                </div>
              </a>

              <a
                href="mailto:hello@nextphase.io"
                className="flex items-center gap-4 rounded-lg border border-outline-variant/10 bg-surface/50 p-4 hover:border-primary/30 transition-all text-left"
              >
                <div className="w-10 h-10 rounded-lg bg-primary-container/10 border border-primary-container/20 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-text-secondary tracking-wider uppercase">EMAIL GENERAL</div>
                  <div className="text-sm font-bold text-white mt-0.5 hover:text-primary transition-colors">
                    contact@nextphase.in
                  </div>
                </div>
              </a>
            </div>

          </div>

          {/* Right Column: Interactive Booking Form */}
          <div className="lg:col-span-7 bg-surface border border-outline-variant/10 p-6 sm:p-8 rounded-xl shadow-xl flex flex-col justify-center min-h-[500px]">
            {isSubmitted ? (
              <div className="text-center py-12 px-4 animate-fade-in flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6 text-emerald-400">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Consultation Request Received!</h3>
                <p className="text-sm text-text-secondary max-w-md mx-auto leading-relaxed mb-8">
                  Thank you, <span className="text-white font-semibold">{fullName}</span>. One of our senior partners will contact you at <span className="text-white font-semibold">{email}</span> to confirm your session scheduled for <span className="text-white font-semibold">{dateTime.replace("T", " ")}</span>.
                </p>
                <button
                  onClick={() => {
                    setIsSubmitted(false);
                    setFullName("");
                    setEmail("");
                    setDateTime("");
                    setMessage("");
                  }}
                  className="inline-flex items-center gap-2 text-xs font-bold text-primary hover:underline"
                >
                  Book another session
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleBook} className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-tertiary" />
                    Connect with us
                  </h3>
                  <p className="text-xs sm:text-sm text-text-secondary font-medium">
                    Book a free 30 min Consultation with our senior partners.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col text-left">
                    <label htmlFor="fullName" className="text-xs font-bold text-text-secondary uppercase mb-2">Full Name *</label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      title="Full Name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full bg-surface-container border border-outline-variant/20 rounded px-4 py-3 text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all text-sm font-medium"
                    />
                  </div>
                  <div className="flex flex-col text-left">
                    <label htmlFor="email" className="text-xs font-bold text-text-secondary uppercase mb-2">Email Address *</label>
                    <input
                      id="email"
                      type="email"
                      required
                      title="Email Address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="john@company.com"
                      className="w-full bg-surface-container border border-outline-variant/20 rounded px-4 py-3 text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all text-sm font-medium"
                    />
                  </div>
                </div>

                <div className="">
                  {/* <div className="flex flex-col text-left">
                    <label htmlFor="country" className="text-xs font-bold text-text-secondary uppercase mb-2">Country</label>
                    <select
                      id="country"
                      title="Country"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      className="w-full bg-surface-container border border-outline-variant/20 rounded px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all text-sm font-medium"
                    >
                      <option value="United States">United States</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="India">India</option>
                      <option value="Canada">Canada</option>
                      <option value="Australia">Australia</option>
                    </select>
                  </div> */}
                  <div className="flex flex-col text-left">
                    <label htmlFor="dateTime" className="text-xs font-bold text-text-secondary uppercase mb-2">Preferred Time & Date *</label>
                    <input
                      id="dateTime"
                      type="datetime-local"
                      required
                      title="Preferred Time and Date"
                      value={dateTime}
                      onChange={(e) => setDateTime(e.target.value)}
                      className="w-full bg-surface-container border border-outline-variant/20 rounded px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all text-sm font-medium"
                    />
                  </div>
                </div>

                <div className="flex flex-col text-left">
                  <label htmlFor="message" className="text-xs font-bold text-text-secondary uppercase mb-2">Your Message</label>
                  <textarea
                    id="message"
                    title="Your Message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help your business enter its next phase?"
                    className="w-full bg-surface-container border border-outline-variant/20 rounded px-4 py-3 text-white placeholder:text-text-secondary/50 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all text-sm font-medium resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 rounded bg-primary-container px-6 py-4 text-base font-bold text-white hover:bg-primary-container/90 transition-all hover-glow disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isSubmitting ? "Processing booking..." : "Book Free Consultation →"}
                </button>

                <div className="flex items-center justify-center gap-2 text-xs text-text-secondary/70 font-semibold mt-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  Your information is encrypted and never shared.
                </div>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
