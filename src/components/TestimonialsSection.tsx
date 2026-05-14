"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    avatar: "https://i.pravatar.cc/48?img=1",
    name: "Tariro M.",
    location: "Zimbabwe",
    quote:
      "LXP gave me the skills to finally switch careers. Within 2 months of completing the Data Analysis track, I had 3 job interview callbacks. Absolutely life-changing.",
    stars: 5,
  },
  {
    avatar: "https://i.pravatar.cc/48?img=2",
    name: "Simba K.",
    location: "South Africa",
    quote:
      "The course quality is on par with anything I've seen internationally. The certificates are recognised by my employer and gave me the confidence to believe in my potential.",
    stars: 5,
  },
  {
    avatar: "https://i.pravatar.cc/48?img=3",
    name: "Nyasha C.",
    location: "Zimbabwe",
    quote:
      "I used to feel stuck in my role. After LXP's Leadership programme, my manager nominated me for a promotion. I can't recommend it enough.",
    stars: 5,
  },
  {
    avatar: "https://i.pravatar.cc/48?img=4",
    name: "Rudo F.",
    location: "Zambia",
    quote:
      "Flexible, affordable, and incredibly practical. LXP is the best investment I've made in myself. The instructors actually know what they're teaching.",
    stars: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-white py-12 border-b border-lxp-border">
      <div className="max-w-screen-xl mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-[22px] font-bold text-lxp-text mb-7"
        >
          Why people choose LXP
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="bg-white shadow-card rounded-[4px] p-5 flex flex-col gap-3"
            >
              {/* Stars */}
              <div className="flex gap-0.5">
                {[...Array(t.stars)].map((_, si) => (
                  <Star key={si} size={14} fill="#F5A623" color="#F5A623" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-[13px] text-lxp-secondary leading-relaxed line-clamp-3 flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Reviewer */}
              <div className="flex items-center gap-3 pt-2 border-t border-lxp-border">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border border-lxp-border"
                />
                <div>
                  <p className="text-[13px] font-bold text-lxp-text">{t.name}</p>
                  <p className="text-[12px] text-lxp-muted">{t.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
