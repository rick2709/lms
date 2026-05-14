"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Star } from "lucide-react";

const LOGIN_URL = "https://learning.kenac.tech/login/index.php";

const categoryTabs = [
  "All",
  "Artificial Intelligence",
  "Data Science",
  "Computer Science",
  "Information Technology",
  "Personal Development",
  "Business",
  "Design",
  "Marketing",
];

const allCourses = [
  {
    thumbnail: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400",
    badge: "AI",
    badgeColor: "bg-purple-100 text-purple-700",
    org: "IBM",
    title: "AI for Professionals Collection",
    type: "Professional Certificate",
    rating: 4.8,
    reviews: "45,221",
    category: "Artificial Intelligence",
  },
  {
    thumbnail: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400",
    badge: "DATA",
    badgeColor: "bg-blue-100 text-blue-700",
    org: "IBM",
    title: "Python for Data Science & AI",
    type: "Specialization",
    rating: 4.6,
    reviews: "89,034",
    category: "Data Science",
  },
  {
    thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400",
    badge: "DESIGN",
    badgeColor: "bg-pink-100 text-pink-700",
    org: "Google",
    title: "UI/UX Design Fundamentals",
    type: "Certificate",
    rating: 4.7,
    reviews: "23,109",
    category: "Design",
  },
  {
    thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400",
    badge: "MARKETING",
    badgeColor: "bg-green-100 text-green-700",
    org: "Google",
    title: "Digital Marketing & E-commerce",
    type: "Certificate",
    rating: 4.8,
    reviews: "67,450",
    category: "Marketing",
  },
  {
    thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400",
    badge: "IT",
    badgeColor: "bg-red-100 text-red-700",
    org: "Microsoft",
    title: "Cybersecurity Fundamentals",
    type: "Certificate",
    rating: 4.6,
    reviews: "18,330",
    category: "Information Technology",
  },
  {
    thumbnail: "https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400",
    badge: "BUSINESS",
    badgeColor: "bg-yellow-100 text-yellow-700",
    org: "Deloitte",
    title: "Leadership & Management",
    type: "Specialization",
    rating: 4.7,
    reviews: "34,002",
    category: "Business",
  },
];

function CourseCard({ course, i }: { course: (typeof allCourses)[0]; i: number }) {
  return (
    <motion.a
      href={LOGIN_URL}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: i * 0.06 }}
      whileHover={{ scale: 1.02, boxShadow: "0 4px 16px rgba(0,0,0,0.14)" }}
      className="bg-white border border-lxp-border rounded-[4px] overflow-hidden flex flex-col shadow-card cursor-pointer"
      style={{ transition: "box-shadow 0.2s ease, transform 0.2s ease" }}
    >
      {/* Thumbnail */}
      <div className="relative">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-[140px] object-cover"
        />
        <div className={`absolute top-2 left-2 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm ${course.badgeColor}`}>
          {course.badge}
        </div>
        <div className="absolute top-2 right-2 bg-white rounded-sm px-1.5 py-0.5">
          <span className="text-[10px] font-bold text-lxp-secondary">{course.org}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-1.5 flex-1">
        <h3 className="text-[14px] font-bold text-lxp-text line-clamp-2 leading-snug">{course.title}</h3>
        <p className="text-[12px] font-semibold text-lxp-blue">{course.type}</p>
        <div className="flex items-center gap-1.5 mt-auto pt-1">
          <Star size={12} fill="#F5A623" color="#F5A623" />
          <span className="text-[13px] font-semibold text-lxp-star">{course.rating}</span>
          <span className="text-[12px] text-lxp-muted">({course.reviews})</span>
        </div>
      </div>
    </motion.a>
  );
}

export default function ExploreCategories() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? allCourses
    : allCourses.filter((c) => c.category === activeCategory);

  const visible = filtered.length > 0 ? filtered : allCourses;

  return (
    <section id="courses" className="bg-white py-10 border-b border-lxp-border">
      <div className="max-w-screen-xl mx-auto px-4">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-[20px] font-bold text-lxp-text mb-5"
        >
          Explore categories
        </motion.h2>

        {/* Category tabs */}
        <div className="flex gap-2 flex-wrap mb-7">
          {categoryTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveCategory(tab)}
              className={`text-[13px] px-3 py-1.5 rounded-full transition-all duration-200 font-semibold ${
                activeCategory === tab
                  ? "bg-lxp-blue text-white"
                  : "bg-lxp-bg-alt text-lxp-secondary hover:bg-lxp-border"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Course grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {visible.map((course, i) => (
              <CourseCard key={`${activeCategory}-${i}`} course={course} i={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* See all link */}
        <div className="mt-6">
          <a href={LOGIN_URL} className="lxp-link text-[14px]">
            See all courses →
          </a>
        </div>
      </div>
    </section>
  );
}
