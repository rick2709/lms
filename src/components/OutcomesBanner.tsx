"use client";

import { motion, useInView, useMotionValue, animate } from "framer-motion";
import { useEffect, useRef } from "react";

const PERCENTAGE = 94;
const CIRCUMFERENCE = 2 * Math.PI * 54; // r=54

function AnimatedPercent({ target, inView }: { target: number; inView: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const count = useMotionValue(0);

  useEffect(() => {
    if (inView) {
      const controls = animate(count, target, { duration: 2, ease: "easeOut" });
      return controls.stop;
    }
  }, [inView, target, count]);

  useEffect(() => {
    return count.on("change", (v) => {
      if (ref.current) ref.current.textContent = Math.round(v) + "%";
    });
  }, [count]);

  return <span ref={ref}>0%</span>;
}

export default function OutcomesBanner() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const strokeDashoffset = inView
    ? CIRCUMFERENCE - (PERCENTAGE / 100) * CIRCUMFERENCE
    : CIRCUMFERENCE;

  return (
    <section ref={ref} className="bg-lxp-navy py-14">
      <div className="max-w-screen-xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
        {/* Left: Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4 }}
        >
          <div className="text-white font-extrabold mb-3" style={{ fontSize: "clamp(52px, 8vw, 80px)", lineHeight: 1 }}>
            <AnimatedPercent target={PERCENTAGE} inView={inView} />
          </div>

          <p className="text-white font-bold text-[18px] mb-3 max-w-md leading-snug">
            of LXP learners reported a positive career outcome
          </p>
          <p className="text-white/70 text-[14px] leading-relaxed max-w-md">
            They reported getting job-ready skills, increased knowledge, and improved confidence — all through LXP.
          </p>
          <a href="#" className="inline-block mt-5 text-[14px] font-semibold text-white underline underline-offset-2 hover:text-lxp-teal transition-colors">
            Learn more →
          </a>
        </motion.div>

        {/* Right: Donut chart */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center items-center"
        >
          <div className="relative w-[200px] h-[200px]">
            <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
              {/* Track */}
              <circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="10"
              />
              {/* Progress */}
              <motion.circle
                cx="60"
                cy="60"
                r="54"
                fill="none"
                stroke="#00BFB3"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                initial={{ strokeDashoffset: CIRCUMFERENCE }}
                animate={inView ? { strokeDashoffset } : {}}
                transition={{ duration: 2, ease: "easeOut" }}
              />
            </svg>
            {/* Center label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-white font-extrabold text-[32px] leading-none">
                <AnimatedPercent target={PERCENTAGE} inView={inView} />
              </span>
              <span className="text-white/60 text-[11px] mt-1 font-semibold uppercase tracking-wide">
                Positive outcome
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
