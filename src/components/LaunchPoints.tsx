"use client";

import { motion } from "framer-motion";

const LOGIN_URL = "https://learning.kenac.tech/login/index.php";

const cards = [
  {
    icon: "🚀",
    title: "Launch a new career",
    desc: "Get started with a new career path with job-ready skills and professional certificates.",
  },
  {
    icon: "🏢",
    title: "LXP for Business",
    desc: "Equip your team with in-demand skills. Upskill and reskill at scale with LXP Business.",
  },
  {
    icon: "🎓",
    title: "Earn a Certificate",
    desc: "Get job-ready with a recognised qualification from leading organisations and universities.",
  },
];

export default function LaunchPoints() {
  return (
    <section className="bg-white py-10 border-b border-lxp-border">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {cards.map((card, i) => (
            <motion.a
              key={card.title}
              href={LOGIN_URL}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              whileHover={{ scale: 1.02, borderColor: "#0056D2" }}
              className="flex items-start gap-4 p-5 border border-lxp-border rounded-[4px] bg-white hover:shadow-card cursor-pointer transition-all duration-200"
              style={{ transition: "border-color 0.2s, box-shadow 0.2s, transform 0.2s" }}
            >
              <span className="text-[28px] flex-shrink-0 mt-0.5">{card.icon}</span>
              <div>
                <h3 className="text-[15px] font-bold text-lxp-text mb-1">{card.title}</h3>
                <p className="text-[13px] text-lxp-secondary leading-relaxed">{card.desc}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
