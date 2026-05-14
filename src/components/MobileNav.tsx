"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Home, Search, BookOpen, Tag, User } from "lucide-react";

const LOGIN_URL = "https://learning.kenac.tech/login/index.php";

const navItems = [
  { id: "home", label: "Home", icon: Home, href: "#" },
  { id: "search", label: "Search", icon: Search, href: "#" },
  { id: "courses", label: "Courses", icon: BookOpen, href: "#courses" },
  { id: "offers", label: "Offers", icon: Tag, href: "#" },
  { id: "login", label: "Login", icon: User, href: LOGIN_URL, external: true },
];

export default function MobileNav() {
  const [active, setActive] = useState("home");

  return (
    <motion.nav
      initial={{ y: 60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3, delay: 0.3, ease: "easeOut" }}
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-lxp-border"
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <div className="flex items-stretch h-[60px]">
        {navItems.map((item) => {
          const isActive = active === item.id;
          const Icon = item.icon;

          return (
            <a
              key={item.id}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              onClick={() => !item.external && setActive(item.id)}
              className="flex-1 flex flex-col items-center justify-center gap-0.5 transition-colors"
            >
              <Icon
                size={22}
                className="transition-colors duration-150"
                color={isActive ? "#0056D2" : "#767676"}
                strokeWidth={isActive ? 2.5 : 1.8}
              />
              <span
                className="text-[10px] font-semibold transition-colors duration-150"
                style={{ color: isActive ? "#0056D2" : "#767676" }}
              >
                {item.label}
              </span>
            </a>
          );
        })}
      </div>
    </motion.nav>
  );
}
