"use client";

import { motion } from "framer-motion";
import { useState, useRef } from "react";
import { Star, ChevronRight } from "lucide-react";

const LOGIN_URL = "https://learning.kenac.tech/login/index.php";

const tabs = ["Business Roles", "Data Roles", "Tech Roles"];

const allCards = {
  "Business Roles": [
    { org: "Google", title: "Foundations of Digital Marketing and E-commerce", type: "Professional Certificate", rating: 4.8, reviews: "12,403", level: "Beginner", duration: "3-6 months" },
    { org: "Meta", title: "Social Media Marketing", type: "Professional Certificate", rating: 4.7, reviews: "9,812", level: "Beginner", duration: "7 months" },
    { org: "Deloitte", title: "Leadership and Management", type: "Specialization", rating: 4.7, reviews: "5,640", level: "Intermediate", duration: "4-6 months" },
    { org: "Google", title: "Project Management", type: "Professional Certificate", rating: 4.8, reviews: "20,111", level: "Beginner", duration: "6 months" },
    { org: "IBM", title: "Business Analytics", type: "Specialization", rating: 4.6, reviews: "7,344", level: "Intermediate", duration: "4 months" },
  ],
  "Data Roles": [
    { org: "IBM", title: "Data Analyst", type: "Professional Certificate", rating: 4.6, reviews: "34,789", level: "Beginner", duration: "4 months" },
    { org: "Google", title: "Data Analytics", type: "Professional Certificate", rating: 4.8, reviews: "45,210", level: "Beginner", duration: "6 months" },
    { org: "Microsoft", title: "Power BI Data Analyst", type: "Professional Certificate", rating: 4.7, reviews: "8,201", level: "Intermediate", duration: "3-5 months" },
    { org: "IBM", title: "Data Science", type: "Professional Certificate", rating: 4.7, reviews: "28,934", level: "Beginner", duration: "11 months" },
    { org: "DeepLearning.AI", title: "Data Engineering", type: "Specialization", rating: 4.8, reviews: "4,120", level: "Intermediate", duration: "5 months" },
  ],
  "Tech Roles": [
    { org: "Meta", title: "Back-End Developer", type: "Professional Certificate", rating: 4.7, reviews: "5,640", level: "Beginner", duration: "8 months" },
    { org: "Microsoft", title: "Azure Developer Associate", type: "Professional Certificate", rating: 4.7, reviews: "6,890", level: "Intermediate", duration: "4 months" },
    { org: "Google", title: "IT Support", type: "Professional Certificate", rating: 4.8, reviews: "62,104", level: "Beginner", duration: "6 months" },
    { org: "IBM", title: "Full Stack Software Developer", type: "Professional Certificate", rating: 4.6, reviews: "14,230", level: "Beginner", duration: "12 months" },
    { org: "Microsoft", title: "Cybersecurity Analyst", type: "Professional Certificate", rating: 4.7, reviews: "9,445", level: "Intermediate", duration: "6 months" },
  ],
};

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-1">
      <Star size={12} fill="#F5A623" color="#F5A623" />
      <span className="text-[13px] font-semibold text-lxp-star">{rating.toFixed(1)}</span>
    </span>
  );
}

export default function InDemandCareers() {
  const [activeTab, setActiveTab] = useState("Business Roles");
  const scrollRef = useRef<HTMLDivElement>(null);

  const cards = allCards[activeTab as keyof typeof allCards];

  return (
    <section className="bg-white py-10 border-b border-lxp-border">
      <div className="max-w-screen-xl mx-auto px-4">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-[20px] font-bold text-lxp-text mb-5"
        >
          Prepare for an in-demand career
        </motion.h2>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-[13px] font-semibold px-4 py-2 rounded-full border transition-all duration-200 ${
                activeTab === tab
                  ? "bg-lxp-blue text-white border-lxp-blue"
                  : "bg-white text-lxp-secondary border-lxp-border hover:border-lxp-blue hover:text-lxp-blue"
              }`}
            >
              {tab} ↑
            </button>
          ))}
        </div>

        {/* Cards row */}
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto no-scrollbar pb-2"
          >
            {cards.map((card, i) => (
              <motion.a
                key={`${activeTab}-${i}`}
                href={LOGIN_URL}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                whileHover={{ scale: 1.02, boxShadow: "0 4px 16px rgba(0,0,0,0.14)" }}
                className="flex-shrink-0 w-[240px] bg-white border border-lxp-border rounded-[4px] p-4 flex flex-col gap-2 shadow-card cursor-pointer"
                style={{ transition: "box-shadow 0.2s ease" }}
              >
                {/* Org badge */}
                <div className="inline-flex">
                  <span className="bg-lxp-bg-alt text-lxp-secondary text-[11px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-sm border border-lxp-border">
                    {card.org}
                  </span>
                </div>

                <h3 className="text-[14px] font-bold text-lxp-text line-clamp-2 leading-snug">
                  {card.title}
                </h3>

                <p className="text-[12px] font-semibold text-lxp-blue">{card.type}</p>

                <div className="flex items-center gap-2 flex-wrap">
                  <StarRating rating={card.rating} />
                  <span className="text-[12px] text-lxp-muted">({card.reviews})</span>
                </div>

                <p className="text-[12px] text-lxp-muted mt-auto">
                  {card.level} · {card.duration}
                </p>
              </motion.a>
            ))}
          </div>

          {/* Right arrow */}
          <button
            onClick={() => scrollRef.current?.scrollBy({ left: 260, behavior: "smooth" })}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 bg-white border border-lxp-border rounded-full flex items-center justify-center shadow-card hover:shadow-card-hover transition-shadow z-10"
          >
            <ChevronRight size={18} className="text-lxp-secondary" />
          </button>
        </div>
      </div>
    </section>
  );
}
