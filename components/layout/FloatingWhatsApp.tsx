"use client";

import React from "react";
import { MessageCircle } from "lucide-react";

export function FloatingWhatsApp() {
  const message = encodeURIComponent(
    "Hi Fukrey Men's Wear, I want to know about your latest collection and sizes."
  );
  const href = `https://wa.me/919826100000?text=${message}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Fukrey Men's Wear on WhatsApp"
      className="fixed bottom-5 right-5 z-40 hidden md:flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-xs font-bold text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#1ebe5d]"
    >
      <MessageCircle className="h-5 w-5 fill-white" />
      <span>Chat on WhatsApp</span>
    </a>
  );
}
