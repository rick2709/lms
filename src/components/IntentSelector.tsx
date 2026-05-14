"use client";

import { motion } from "framer-motion";

const LOGIN_URL = "https://learning.kenac.tech/login/index.php";

const intents = [
  { icon: "🚀", label: "Start my career" },
  { icon: "🔄", label: "Change my career" },
  { icon: "📈", label: "Grow in my current role" },
  { icon: "🌍", label: "Explore topics outside of work" },
];

export default function IntentSelector() {
  return (
    <section className="bg-lxp-bg-alt py-12 border-b border-lxp-border">
      <div className="max-w-screen-xl mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-[22px] font-bold text-lxp-text text-center mb-8"
        >
          What brings you to LXP today?
        </motion.h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {intents.map((intent, i) => (
            <motion.a
              key={intent.label}
              href={LOGIN_URL}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              whileHover={{ scale: 1.02, borderColor: "#0056D2" }}
              className="flex flex-col items-center text-center gap-3 p-6 bg-white border border-lxp-border rounded-[4px] hover:shadow-card cursor-pointer"
              style={{ transition: "border-color 0.2s, box-shadow 0.2s, transform 0.2s" }}
            >
              <span className="text-[32px]">{intent.icon}</span>
              <span className="text-[14px] font-semibold text-lxp-text leading-snug">
                {intent.label}
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
