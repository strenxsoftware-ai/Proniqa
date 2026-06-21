"use client";

import React from "react";

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/919696731313"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[60] flex items-center gap-2 bg-[#25D366] text-white p-3 rounded-full shadow-lg hover:scale-110 transition-all duration-300 group"
      aria-label="Contact us on WhatsApp"
    >
      <div className="bg-white p-1.5 rounded-full">
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="#25D366"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      </div>
      <span className="hidden group-hover:block pr-2 text-[10px] font-bold uppercase tracking-widest whitespace-nowrap">
        Chat with us
      </span>
    </a>
  );
}
