"use client";

import { motion } from "framer-motion";

const logos = [
  "Google", "IBM", "Microsoft", "University of Zimbabwe",
  "Econet", "DeepLearning.AI", "Stanford Online",
  "University of Cape Town", "Meta", "Amazon",
];

export default function TrustLogos() {
  return (
    <section className="bg-lxp-bg-alt border-y border-lxp-border py-8">
      <div className="max-w-screen-xl mx-auto px-4">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-[14px] text-lxp-muted mb-6"
        >
          Learn from 100+ leading instructors and organisations
        </motion.p>

        <div className="relative overflow-hidden">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-lxp-bg-alt to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-lxp-bg-alt to-transparent z-10 pointer-events-none" />

          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-1">
            {logos.map((logo, i) => (
              <motion.div
                key={logo}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className="flex-shrink-0 flex items-center justify-center border border-lxp-border rounded-[4px] bg-white px-5 py-3 min-w-[120px] h-[56px]"
              >
                <span className="text-[13px] font-semibold text-lxp-muted whitespace-nowrap">
                  {logo}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
