"use client";

import { GraduationCap } from "lucide-react";

const footerCols = [
  {
    heading: "Skills",
    links: [
      "Artificial Intelligence",
      "Data Analysis",
      "Digital Marketing",
      "Excel",
      "Python",
      "Web Design",
      "SQL",
    ],
  },
  {
    heading: "Certificates",
    links: [
      "Google Digital Marketing",
      "Data Analytics",
      "IT Support",
      "Project Management",
      "UX Design",
      "Cybersecurity",
    ],
  },
  {
    heading: "Courses",
    links: [
      "AI for Everyone",
      "Business Essentials",
      "AI in Healthcare",
      "Financial Modelling",
      "Leadership & Mgmt",
      "Cloud Computing",
    ],
  },
  {
    heading: "Career Resources",
    links: [
      "Resume Tips",
      "Interview Prep",
      "Salary Reports",
      "Job Board",
      "Career Guides",
    ],
  },
  {
    heading: "LXP",
    links: ["About", "What we offer", "Leadership", "Blog", "Careers", "Press", "Terms", "Privacy", "Accessibility"],
  },
];

const socials = [
  {
    label: "LinkedIn",
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Twitter / X",
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    svg: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer id="footer" className="bg-lxp-bg-alt border-t border-lxp-border">
      {/* Main footer grid */}
      <div className="max-w-screen-xl mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-8">
          {footerCols.map((col) => (
            <div key={col.heading}>
              <h4 className="text-[12px] font-bold uppercase tracking-wider text-lxp-text mb-3">
                {col.heading}
              </h4>
              <ul className="flex flex-col gap-1.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[13px] text-lxp-secondary hover:text-lxp-blue transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* App store badges */}
        <div className="flex gap-3 mb-8 border-t border-lxp-border pt-6">
          <div className="flex items-center gap-2 border border-lxp-border rounded-[4px] px-4 py-2 bg-white">
            <span className="text-lg">🍎</span>
            <div>
              <p className="text-[9px] text-lxp-muted uppercase font-semibold">Download on the</p>
              <p className="text-[13px] font-bold text-lxp-text">App Store</p>
            </div>
          </div>
          <div className="flex items-center gap-2 border border-lxp-border rounded-[4px] px-4 py-2 bg-white">
            <span className="text-lg">▶</span>
            <div>
              <p className="text-[9px] text-lxp-muted uppercase font-semibold">Get it on</p>
              <p className="text-[13px] font-bold text-lxp-text">Google Play</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-lxp-border pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4 flex-wrap">
            <a href="#" className="flex items-center gap-1.5">
              <GraduationCap size={18} className="text-lxp-blue" />
              <span className="font-bold text-lxp-blue text-[16px]">LXP</span>
            </a>
            {/* Social icons */}
            <div className="flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="w-8 h-8 flex items-center justify-center border border-lxp-border rounded-[4px] text-lxp-muted hover:text-lxp-blue hover:border-lxp-blue transition-all"
                >
                  {s.svg}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:items-end gap-1">
            <p className="text-[12px] text-lxp-muted">© 2026 LXP. All rights reserved.</p>
            <p className="text-[12px] text-lxp-muted">
              Powered by{" "}
              <a href="https://kenac.tech" className="text-lxp-blue hover:underline" target="_blank" rel="noopener noreferrer">
                Kenac Technologies
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
