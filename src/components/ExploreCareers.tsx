"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

const LOGIN_URL = "https://learning.kenac.tech/login/index.php";

const careers = [
  {
    title: "Data Scientist",
    desc: "Analyse complex datasets to drive decisions",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200",
  },
  {
    title: "Machine Learning Engineer",
    desc: "Build and deploy AI and ML systems at scale",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
  },
  {
    title: "Data Analyst",
    desc: "Turn raw data into actionable business insights",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200",
  },
  {
    title: "Content Creator",
    desc: "Create compelling content for digital audiences",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200",
  },
  {
    title: "BI Analyst",
    desc: "Drive strategy with business intelligence tools",
    image: "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=200",
  },
];

export default function ExploreCareers() {
  return (
    <section className="bg-white py-10 border-b border-lxp-border">
      <div className="max-w-screen-xl mx-auto px-4">
        {/* Heading row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="flex items-center justify-between mb-5"
        >
          <h2 className="text-[20px] font-bold text-lxp-text">Explore careers</h2>
          <a href={LOGIN_URL} className="lxp-link text-[14px] flex items-center gap-1">
            Explore all <ChevronRight size={14} />
          </a>
        </motion.div>

        {/* Cards row */}
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
          {careers.map((career, i) => (
            <motion.a
              key={career.title}
              href={LOGIN_URL}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              whileHover={{ scale: 1.02, boxShadow: "0 4px 16px rgba(0,0,0,0.14)" }}
              className="flex-shrink-0 w-[180px] bg-white border border-lxp-border rounded-[4px] overflow-hidden shadow-card cursor-pointer"
              style={{ transition: "box-shadow 0.2s ease, transform 0.2s ease" }}
            >
              <img
                src={career.image}
                alt={career.title}
                className="w-full h-[140px] object-cover"
              />
              <div className="p-3">
                <h3 className="text-[13px] font-bold text-lxp-text mb-0.5">{career.title}</h3>
                <p className="text-[12px] text-lxp-secondary leading-snug">{career.desc}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
