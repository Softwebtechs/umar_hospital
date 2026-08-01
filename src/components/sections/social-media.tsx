"use client";

import React, { useEffect, useState } from "react";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import { ArrowUp } from "lucide-react";

const buttons = [
  {
    type: "whatsapp",
    href: "https://wa.me/918873734019?text=Hello! I would like to book an appointment with a doctor at Umar Emergency Clinic.",
    bgColor: "#5cb832",
    icon: <FaWhatsapp />,
    label: "Chat on WhatsApp",
  },
  {
    type: "call",
    href: "tel:+919006884451",
    bgColor: "#e5352a",
    icon: <FaPhoneAlt />,
    label: "Call +91 90068 84451",
  },
  {
    type: "top",
    href: "#home",
    bgColor: "#2f56b5",
    icon: <ArrowUp />,
    label: "Back to Top",
  },
];

const FloatingSocialButtons = () => {
  const [showButtons, setShowButtons] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowButtons(window.scrollY > 200);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (href: string) => {
    if (href.startsWith("#")) {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      className={`fixed bottom-4 right-4 z-50 flex flex-col gap-3 transition-opacity duration-500 sm:bottom-6 sm:right-6 ${
        showButtons ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      {buttons.map((btn) => (
        <a
          key={btn.type}
          href={btn.href.startsWith("#") ? undefined : btn.href}
          onClick={() => btn.href.startsWith("#") && handleClick(btn.href)}
          target={btn.href.startsWith("#") ? undefined : "_blank"}
          rel={btn.href.startsWith("#") ? undefined : "noopener noreferrer"}
          aria-label={btn.label}
          className="group relative flex h-12 w-12 cursor-pointer items-center justify-center rounded-full text-lg text-white shadow-xl transition-transform duration-300 hover:scale-110 hover:no-underline sm:h-13 sm:w-13 sm:text-xl"
          style={{ backgroundColor: btn.bgColor }}
        >
          {btn.icon}

          {/* Tooltip — desktop only, avoids overflow on small screens */}
          <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-md bg-[#1f2937] px-3 py-1.5 text-xs font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 lg:block">
            {btn.label}
            <span className="absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 translate-x-1/2 rotate-45 bg-[#1f2937]" />
          </span>
        </a>
      ))}
    </div>
  );
};

export default FloatingSocialButtons;
