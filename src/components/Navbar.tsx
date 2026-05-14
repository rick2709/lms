"use client";

import { motion, useScroll } from "framer-motion";
import { useState, useEffect } from "react";
import { Search, GraduationCap, ChevronDown, Menu, X } from "lucide-react";

const LOGIN_URL = "https://learning.kenac.tech/login/index.php";

const navLinks = [
  { label: "Explore", hasDropdown: true },
  { label: "Degrees", hasDropdown: true },
  { label: "Certificates", hasDropdown: true },
  { label: "For Business", hasDropdown: false },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.on("change", (v) => setScrolled(v > 10));
  }, [scrollY]);

  return (
    <header
      className={`sticky top-0 z-50 bg-white border-b border-lxp-border transition-shadow duration-200 ${
        scrolled ? "shadow-nav" : ""
      }`}
    >
      <div className="max-w-screen-xl mx-auto px-4 h-[60px] flex items-center gap-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-1.5 flex-shrink-0 mr-2">
          <GraduationCap size={22} className="text-lxp-blue" strokeWidth={2.5} />
          <span className="text-xl font-bold text-lxp-blue leading-none">LXP</span>
        </a>

        {/* Nav links — desktop */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.label}
              className="flex items-center gap-0.5 px-3 py-1.5 text-[14px] text-lxp-text hover:text-lxp-blue transition-colors rounded"
            >
              {link.label}
              {link.hasDropdown && <ChevronDown size={13} strokeWidth={2} />}
            </button>
          ))}
        </nav>

        {/* Search bar — desktop */}
        <div className="hidden lg:flex flex-1 max-w-[380px] relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-lxp-muted pointer-events-none"
          />
          <input
            type="text"
            placeholder="What do you want to learn?"
            className="w-full border border-[#D0D0D0] rounded-[4px] pl-9 pr-4 py-2 text-[14px] text-lxp-text placeholder-lxp-muted focus:outline-none focus:border-lxp-blue focus:ring-1 focus:ring-lxp-blue/20 transition-all"
          />
        </div>

        {/* Spacer */}
        <div className="flex-1 lg:flex-none" />

        {/* Right actions — desktop */}
        <div className="hidden lg:flex items-center gap-2">
          <a
            href={LOGIN_URL}
            className="text-[14px] text-lxp-text hover:text-lxp-blue transition-colors px-2 py-1"
          >
            Log In
          </a>
          <a
            href={LOGIN_URL}
            className="text-[14px] text-lxp-blue border border-lxp-blue rounded-[4px] px-4 py-[7px] hover:bg-lxp-tag transition-colors font-semibold"
          >
            Join for Free
          </a>
          <a
            href={LOGIN_URL}
            className="text-[14px] text-white bg-lxp-blue rounded-[4px] px-4 py-[7px] hover:bg-lxp-blue-hover transition-colors font-semibold"
          >
            Get Started
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-2 text-lxp-secondary hover:text-lxp-text"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Open menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden bg-white border-t border-lxp-border px-4 py-4 flex flex-col gap-3"
        >
          {/* Mobile search */}
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-lxp-muted" />
            <input
              type="text"
              placeholder="What do you want to learn?"
              className="w-full border border-[#D0D0D0] rounded-[4px] pl-9 pr-4 py-2.5 text-[14px] focus:outline-none focus:border-lxp-blue"
            />
          </div>
          {navLinks.map((link) => (
            <button key={link.label} className="text-left text-[14px] text-lxp-text py-2 border-b border-lxp-border">
              {link.label}
            </button>
          ))}
          <a
            href={LOGIN_URL}
            className="text-center text-[14px] text-white bg-lxp-blue rounded-[4px] py-2.5 font-semibold mt-1"
          >
            Get Started
          </a>
        </motion.div>
      )}
    </header>
  );
}
