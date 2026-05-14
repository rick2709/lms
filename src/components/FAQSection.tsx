"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Is LXP accredited and are LXP certificates recognised by employers?",
    a: "Yes. LXP partners with leading organisations including Google, IBM, Microsoft, and Deloitte to offer industry-recognised certificates. Many LXP graduates have used their certificates to secure promotions, salary reviews, and new job offers.",
  },
  {
    q: "Is LXP Plus worth it, and what is included?",
    a: "LXP Plus gives you unlimited access to 200+ courses, professional certificates, specialisations, and guided projects. It includes offline learning, certificates for every course, and early access to new content. With our 40% discount, it's exceptionally affordable.",
  },
  {
    q: "Does LXP offer free courses?",
    a: "Yes — many individual courses on LXP can be audited for free. You can access course materials, videos, and quizzes without paying. To earn a certificate or access all graded assignments, you'll need to enrol with a paid plan.",
  },
  {
    q: "What are the most popular courses on LXP?",
    a: "Our most popular courses include Google Data Analytics, Python for Data Science & AI, IBM Full Stack Developer, Meta Front-End Developer, and AI for Everyone. These courses have thousands of active learners and consistently high ratings.",
  },
  {
    q: "How can LXP help me get a job or advance my career?",
    a: "LXP provides job-ready professional certificates developed directly by top employers. Our career services include resume review tools, interview prep guides, and a job board. 94% of LXP learners who completed a professional certificate reported a positive career outcome.",
  },
  {
    q: "What is LXP for Business, and how much does it cost?",
    a: "LXP for Business allows organisations to upskill their teams with full access to our course library, admin dashboards, progress tracking, and custom learning paths. Pricing is per seat and scales with your team size. Contact us for a custom quote.",
  },
];

function FAQItem({ faq, isOpen, onToggle }: { faq: (typeof faqs)[0]; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-lxp-border">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-4 text-left gap-4 hover:text-lxp-blue transition-colors group"
      >
        <span className="text-[15px] font-semibold text-lxp-text group-hover:text-lxp-blue transition-colors">
          {faq.q}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0"
        >
          <ChevronDown size={18} className="text-lxp-muted" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-[14px] text-lxp-secondary leading-relaxed max-w-3xl">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="bg-white py-12 border-b border-lxp-border">
      <div className="max-w-screen-xl mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-[20px] font-bold text-lxp-text mb-6"
        >
          Frequently asked questions
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="max-w-3xl"
        >
          <div className="border-t border-lxp-border">
            {faqs.map((faq, i) => (
              <FAQItem
                key={i}
                faq={faq}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
