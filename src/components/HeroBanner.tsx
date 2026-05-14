"use client";

import { motion } from "framer-motion";

const LOGIN_URL = "https://learning.kenac.tech/login/index.php";

const FADE_UP = {
  initial: { opacity: 0, y: 15 },
  animate: { opacity: 1, y: 0 },
};

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden" style={{ background: "linear-gradient(120deg, #1F1F6B 55%, #00BFB3 100%)" }}>
      {/* Subtle shimmer sweep */}
      <div className="absolute inset-0 shimmer-bg pointer-events-none" />

      <div className="relative max-w-screen-xl mx-auto px-4 py-12 md:py-16 grid md:grid-cols-5 gap-6 items-center">
        {/* Left: Text — 3 cols */}
        <div className="md:col-span-3">
          {/* Eyebrow badge */}
          <motion.div
            {...FADE_UP}
            transition={{ duration: 0.4, delay: 0 }}
            className="inline-block"
          >
            <span className="bg-lxp-star text-black text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm">
              LXP PLUS
            </span>
          </motion.div>

          <motion.h1
            {...FADE_UP}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mt-4 text-white font-bold leading-tight"
            style={{ fontSize: "clamp(26px, 4vw, 38px)" }}
          >
            Save 40% on skills that
            <br />
            make you shine
          </motion.h1>

          <motion.p
            {...FADE_UP}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mt-3 text-white/85 text-[14px] leading-relaxed max-w-lg"
          >
            Give yourself the best career glow-up with unlimited access to 200+ courses,
            programmes, and professional certificates.
          </motion.p>

          <motion.div
            {...FADE_UP}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="mt-6"
          >
            <a
              href={LOGIN_URL}
              className="inline-flex items-center justify-center bg-white text-lxp-blue font-semibold text-[14px] px-6 py-3 rounded-[4px] hover:bg-gray-50 transition-colors"
            >
              Save now on LXP Plus
            </a>
          </motion.div>

          <motion.p
            {...FADE_UP}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="mt-3 text-white/50 text-[12px]"
          >
            Terms apply. Limited time only.
          </motion.p>
        </div>

        {/* Right: Image + offer overlay — 2 cols */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="md:col-span-2 relative flex items-end justify-center"
        >
          {/* Big 40% off text */}
          <div className="absolute top-0 left-0 z-10 pointer-events-none select-none">
            <p
              className="text-white font-extrabold leading-none"
              style={{ fontSize: "clamp(64px, 10vw, 110px)", opacity: 0.15 }}
            >
              40%
            </p>
            <p className="text-white font-bold text-[18px] -mt-4" style={{ opacity: 0.4 }}>
              off
            </p>
          </div>

          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500"
            alt="Happy learner at laptop"
            className="relative z-10 w-full max-w-[340px] object-cover rounded-[4px]"
            style={{ maxHeight: "320px", objectPosition: "top" }}
          />
        </motion.div>
      </div>
    </section>
  );
}
