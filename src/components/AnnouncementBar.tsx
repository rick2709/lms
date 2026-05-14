"use client";

import { useState } from "react";
import { X } from "lucide-react";

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-lxp-navy text-white text-[13px] py-2 px-4 flex items-center justify-center relative">
      <span>
        🎓 Limited Time: Save 40% on all LXP courses — Use code{" "}
        <strong>LEARN40</strong>
      </span>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-4 text-white/70 hover:text-white transition-colors"
        aria-label="Close announcement"
      >
        <X size={14} />
      </button>
    </div>
  );
}
