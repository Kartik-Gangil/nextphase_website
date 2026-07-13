"use client"
import { ArrowUp, Mail, Phone, MapPin } from "lucide-react";
import Image from "next/image";

export default function Footer({
  isComingSoon,
  onToggleComingSoon,
}: {
  isComingSoon: boolean;
  onToggleComingSoon: () => void;
}) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant/10 pt-16 pb-8 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 mb-12">

          {/* Logo & Description */}
          <div className="md:col-span-4 flex flex-col items-start text-left ">
            <div className="flex items-center gap-2 mb-6">
              <Image src="/app_icon-removebg-preview.png" alt="App Icon" width={30} height={30} />
              <span className="text-xl font-extrabold text-white tracking-tight">
                Next<span className="text-primary-container">Phase</span>
              </span>
            </div>

            <p className="text-sm text-text-secondary leading-relaxed mb-6 font-medium max-w-sm">
              Empowering the next generation of industry leaders through data-driven precision and visionary strategy. Let&apos;s enter your next phase of growth together.
            </p>

            {/* Socials */}
            <div className="flex items-center gap-4">
              <a
                href="https://share.google/02RpYUd1icpT4ykCi"
                target="_blank"
                rel="noreferrer noopener"
                className="w-8 h-8 rounded-lg bg-surface border border-outline-variant/10 flex items-center justify-center text-text-secondary hover:text-white hover:border-primary/45 transition-all"
              >

                <Image src={"https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/960px-Google_%22G%22_logo.svg.png"}
                  width={1000} height={1000} alt="Linkedin" />
              </a>
              <a
                href="https://www.instagram.com/nextphase.inn/"
                target="_blank"
                rel="noreferrer noopener"
                className="w-8 h-8 rounded-lg bg-surface border border-outline-variant/10 flex items-center justify-center text-text-secondary hover:text-white hover:border-primary/45 transition-all"
              >

                <Image src={"https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg"}
                  width={1000} height={1000} alt="instagram" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61590275174869&sk=reels_tab"
                target="_blank"
                rel="noreferrer noopener"
                className="w-8 h-8 rounded-lg bg-surface border border-outline-variant/10 flex items-center justify-center text-text-secondary hover:text-white hover:border-primary/45 transition-all"
              >

                <Image src={"https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg"}
                  width={1000} height={1000} alt="facebook" />
              </a>

            </div>
          </div>

          {/* Links Column 1: Solutions */}
          <div className="md:col-span-2 text-left">
            <h4 className="text-xs font-bold text-white tracking-wider uppercase mb-5">Solutions</h4>
            <ul className="space-y-3.5">
              <li>
                <a href="#solutions" className="text-sm font-semibold text-text-secondary hover:text-white transition-colors">Marketing</a>
              </li>
              <li>
                <a href="#solutions" className="text-sm font-semibold text-text-secondary hover:text-white transition-colors">Technology</a>
              </li>
              <li>
                <a href="#solutions" className="text-sm font-semibold text-text-secondary hover:text-white transition-colors">Business Solutions</a>
              </li>
            </ul>
          </div>

          {/* Links Column 2: Company */}
          <div className="md:col-span-2 text-left">
            <h4 className="text-xs font-bold text-white tracking-wider uppercase mb-5">Company</h4>
            <ul className="space-y-3.5">
              <li>
                <a href="#how-we-grow" className="text-sm font-semibold text-text-secondary hover:text-white transition-colors">Our Approach</a>
              </li>
              <li>
                <button onClick={(e) => onToggleComingSoon()} className="hover:cursor-pointer text-sm font-semibold text-text-secondary hover:text-white transition-colors">About Us</button>
              </li>
              <li>
                <button onClick={(e) => onToggleComingSoon()} className="hover:cursor-pointer text-sm font-semibold text-text-secondary hover:text-white transition-colors">Careers</button>
              </li>
              {/* <li>
                <a href="#solutions" className="text-sm font-semibold text-text-secondary hover:text-white transition-colors">Case Studies</a>
              </li> */}
            </ul>
          </div>

          {/* Links Column 3: Resources */}
          <div className="md:col-span-2 text-left">
            <h4 className="text-xs font-bold text-white tracking-wider uppercase mb-5">Resources</h4>
            <ul className="space-y-3.5">
              <li>
                <button onClick={(e) => onToggleComingSoon()} className="hover:cursor-pointer text-sm font-semibold text-text-secondary hover:text-white transition-colors">Profile</button>
              </li>
              <li>
                <button onClick={(e) => onToggleComingSoon()} className="hover:cursor-pointer text-sm font-semibold text-text-secondary hover:text-white transition-colors">Blog</button>
              </li>
              <li>
                <button onClick={(e) => onToggleComingSoon()} className="hover:cursor-pointer text-sm font-semibold text-text-secondary hover:text-white transition-colors">Case Studies</button>
              </li>
              {/* <li>
                <a href="#how-we-grow" className="text-sm font-semibold text-text-secondary hover:text-white transition-colors">Profile</a>
              </li>
              <li>
                <a href="#how-we-grow" className="text-sm font-semibold text-text-secondary hover:text-white transition-colors">Blog</a>
              </li>
              <li>
                <a href="#solutions" className="text-sm font-semibold text-text-secondary hover:text-white transition-colors">Case Studies</a>
              </li> */}
            </ul>
          </div>

          {/* Links Column 4: Contact */}
          <div className="md:col-span-2 text-left space-y-4">
            <h4 className="text-xs font-bold text-white tracking-wider uppercase mb-5">Contact</h4>
            <div className="flex items-start gap-2.5 text-sm font-semibold text-text-secondary">
              <Mail className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
              <a href="mailto:contact@nextphase.in" className="hover:text-white transition-colors break-all">
                contact@nextphase.in
              </a>
            </div>
            <div className="flex items-start gap-2.5 text-sm font-semibold text-text-secondary">
              <Phone className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
              <a href="tel:+917470451658" className="hover:text-white transition-colors">
                +917470451658
              </a>
            </div>
            <div className="flex items-start gap-2.5 text-sm font-semibold text-text-secondary">
              <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
              <span>Gwalior/Jaipur</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-outline-variant/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-semibold text-text-secondary">
            &copy; 2026 NEXTPHASE. ALL RIGHTS RESERVED.
          </p>

          <div className="flex items-center gap-6 text-xs font-semibold text-text-secondary">
            <a href="#contact" className="hover:text-white transition-colors">PRIVACY POLICY</a>
            <a href="#contact" className="hover:text-white transition-colors">TERMS & CONDITIONS</a>
            <button
              title="Scroll to top"
              onClick={scrollToTop}
              className="w-8 h-8 rounded-full border border-outline-variant/10 bg-surface flex items-center justify-center text-text-secondary hover:text-white hover:border-primary/45 hover:scale-110 transition-all cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
