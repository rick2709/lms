"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const LOGIN_URL = "https://learning.kenac.tech/login/index.php";

export default function DualPromoBanner() {
  return (
    <section className="max-w-screen-xl mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-4">
        {/* Panel 1 — Navy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="relative overflow-hidden rounded-[4px] bg-lxp-navy p-8 flex flex-col justify-between min-h-[200px]"
        >
          <div className="absolute inset-0 shimmer-bg pointer-events-none" />
          <div className="relative z-10">
            <span className="bg-lxp-star text-black text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm">
              LXP PLUS
            </span>
            <h3 className="mt-3 text-white font-bold text-[18px] leading-snug max-w-[280px]">
              Build skills that make you shine with 40% off 3 months of LXP Plus
            </h3>
          </div>
          <div className="relative z-10 mt-5">
            <a
              href={LOGIN_URL}
              className="inline-flex items-center gap-2 text-white border border-white/60 rounded-[4px] px-4 py-2 text-[13px] font-semibold hover:bg-white/10 transition-colors"
            >
              Save now on LXP Plus <ArrowRight size={14} />
            </a>
          </div>
        </motion.div>

        {/* Panel 2 — White */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="relative overflow-hidden rounded-[4px] bg-white border border-lxp-border p-8 flex gap-6 items-center min-h-[200px]"
        >
          <div className="flex-1">
            <p className="text-[11px] font-bold uppercase tracking-widest text-lxp-blue mb-2">
              LXP for Business
            </p>
            <h3 className="text-lxp-text font-bold text-[18px] leading-snug mb-5">
              Move your business forward and empower your teams
            </h3>
            <a
              href={LOGIN_URL}
              className="inline-flex items-center gap-2 text-lxp-blue border border-lxp-blue rounded-[4px] px-4 py-2 text-[13px] font-semibold hover:bg-lxp-tag transition-colors"
            >
              Try LXP for Business <ArrowRight size={14} />
            </a>
          </div>
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=300"
            alt="Business team"
            className="hidden sm:block w-[120px] h-[120px] object-cover rounded-[4px] flex-shrink-0"
          />
        </motion.div>
      </div>
    </section>
  );
}
