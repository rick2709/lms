"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const LOGIN_URL = "https://learning.kenac.tech/login/index.php";

const columns = [
  {
    heading: "Most popular ↑",
    items: [
      { title: "Google Data Analytics", type: "Professional Certificate", rating: 4.8 },
      { title: "Python for Everybody", type: "Specialization", rating: 4.8 },
      { title: "IBM Data Science", type: "Professional Certificate", rating: 4.7 },
      { title: "Meta Front-End Developer", type: "Professional Certificate", rating: 4.7 },
    ],
  },
  {
    heading: "Hot new releases ↑",
    items: [
      { title: "AI for Everyone (2025 Edition)", type: "Course", rating: 4.9 },
      { title: "Prompt Engineering for Developers", type: "Specialization", rating: 4.8 },
      { title: "Power BI + DAX Masterclass", type: "Course", rating: 4.7 },
      { title: "Generative AI with LLMs", type: "Specialization", rating: 4.8 },
    ],
  },
  {
    heading: "Trending now ↑",
    items: [
      { title: "Cybersecurity for Absolute Beginners", type: "Course", rating: 4.6 },
      { title: "Cloud Computing Fundamentals", type: "Specialization", rating: 4.7 },
      { title: "Excel Skills for Business", type: "Specialization", rating: 4.8 },
      { title: "Digital Marketing Analytics", type: "Course", rating: 4.6 },
    ],
  },
];

export default function NewAndPopular() {
  return (
    <section className="bg-lxp-bg-alt py-10 border-b border-lxp-border">
      <div className="max-w-screen-xl mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-[20px] font-bold text-lxp-text mb-6"
        >
          New and popular
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {columns.map((col, ci) => (
            <motion.div
              key={col.heading}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: ci * 0.08 }}
            >
              <h3 className="text-[13px] font-bold text-lxp-blue mb-4 pb-2 border-b border-lxp-border">
                {col.heading}
              </h3>
              <div className="flex flex-col gap-0">
                {col.items.map((item, ii) => (
                  <a
                    key={item.title}
                    href={LOGIN_URL}
                    className="flex items-start gap-3 py-3 border-b border-lxp-border hover:bg-white px-2 -mx-2 rounded transition-colors cursor-pointer group"
                  >
                    <span className="text-[13px] font-bold text-lxp-muted w-5 flex-shrink-0 mt-0.5">
                      {ii + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-bold text-lxp-text line-clamp-2 leading-snug group-hover:text-lxp-blue transition-colors">
                        {item.title}
                      </p>
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="text-[11px] text-lxp-secondary">{item.type}</span>
                        <span className="text-lxp-muted">·</span>
                        <Star size={10} fill="#F5A623" color="#F5A623" />
                        <span className="text-[11px] font-semibold text-lxp-star">{item.rating}</span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
