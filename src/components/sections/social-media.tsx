"use client";

import React, { useEffect, useState } from "react";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import { ArrowUp, MessageCircle, Phone } from "lucide-react";

/* =========================================================
   CONTACT DETAILS
========================================================= */

const PHONE_NUMBER = "+919006884451";

const WHATSAPP_LINK = `https://wa.me/918873734019?text=${encodeURIComponent(
  "Hello! I would like to book an appointment with a doctor at Umar Emergency Clinic."
)}`;

/* =========================================================
   FLOATING BUTTON
========================================================= */

type FloatingButtonProps = {
  label: string;
  children: React.ReactNode;
  className: string;
  href?: string;
  onClick?: () => void;
  external?: boolean;
  delay?: string;
  pulse?: boolean;
};

const FloatingButton = ({
  label,
  children,
  className,
  href,
  onClick,
  external = false,
  delay = "0ms",
  pulse = false,
}: FloatingButtonProps) => {
  const commonClasses = `
    group relative
    flex h-[46px] w-[46px]
    items-center justify-center
    rounded-[15px]
    border border-white/70
    text-white
    shadow-[0_8px_25px_rgba(38,59,114,0.18)]
    backdrop-blur-md
    transition-all duration-300
    hover:-translate-y-1
    hover:scale-[1.04]
    hover:shadow-[0_14px_30px_rgba(38,59,114,0.25)]
    focus:outline-none
    focus-visible:ring-2
    focus-visible:ring-[#4066c9]
    focus-visible:ring-offset-2
    sm:h-[50px]
    sm:w-[50px]
    sm:rounded-2xl
  `;

  const content = (
    <>
      {/* =====================================================
          PULSE
      ===================================================== */}

      {pulse && (
        <>
          <span className="pointer-events-none absolute inset-0 -z-10 rounded-[15px] bg-[#5cb832]/25 sm:rounded-2xl">
            <span className="absolute inset-0 animate-ping rounded-[15px] bg-[#5cb832]/20 sm:rounded-2xl" />
          </span>

          <span className="absolute -right-[2px] -top-[2px] flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#77ce49] opacity-60" />

            <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-white bg-[#5cb832]" />
          </span>
        </>
      )}

      {/* =====================================================
          ICON
      ===================================================== */}

      <span className="relative z-10 flex items-center justify-center text-[18px] sm:text-[20px]">
        {children}
      </span>

      {/* =====================================================
          DESKTOP TOOLTIP
      ===================================================== */}

      <span
        role="tooltip"
        className="
          pointer-events-none
          absolute right-[calc(100%+12px)] top-1/2
          hidden -translate-y-1/2
          translate-x-2
          whitespace-nowrap
          rounded-xl
          border border-white/10
          bg-[#263b72]
          px-3 py-2
          text-[10px] font-bold
          text-white
          opacity-0
          shadow-xl
          transition-all duration-300
          group-hover:translate-x-0
          group-hover:opacity-100
          lg:block
        "
      >
        {label}

        <span className="absolute -right-1 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 bg-[#263b72]" />
      </span>
    </>
  );

  const style = {
    transitionDelay: delay,
  };

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        aria-label={label}
        title={label}
        className={`${commonClasses} ${className} hover:no-underline`}
        style={style}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`${commonClasses} ${className}`}
      style={style}
    >
      {content}
    </button>
  );
};

/* =========================================================
   MAIN COMPONENT
========================================================= */

const FloatingSocialButtons = () => {
  const [visible, setVisible] = useState(false);
  const [showTop, setShowTop] = useState(false);

  /* =========================================================
     SCROLL
  ========================================================= */

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;

      setVisible(scrollY > 120);
      setShowTop(scrollY > 600);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* =========================================================
     BACK TO TOP
  ========================================================= */

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* =====================================================
          DESKTOP / TABLET FLOATING ACTIONS
      ===================================================== */}

      <div
        className={`
          fixed
          bottom-[calc(18px+env(safe-area-inset-bottom))]
          right-3
          z-[80]
          flex flex-col
          items-end
          gap-2.5
          transition-all
          duration-500
          sm:bottom-[calc(24px+env(safe-area-inset-bottom))]
          sm:right-5
          lg:right-6
          ${
            visible
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-5 opacity-0"
          }
        `}
        aria-label="Quick contact actions"
      >
        {/* ===================================================
            BACK TO TOP
        =================================================== */}

        <div
          className={`
            transition-all duration-300
            ${
              showTop
                ? "translate-y-0 scale-100 opacity-100"
                : "pointer-events-none translate-y-2 scale-90 opacity-0"
            }
          `}
        >
          <FloatingButton
            label="Back to Top"
            onClick={scrollToTop}
            delay="100ms"
            className="
              bg-white
              !text-[#3154a5]
              shadow-[0_8px_25px_rgba(38,59,114,0.14)]
              hover:bg-[#f7f9ff]
            "
          >
            <ArrowUp
              className="h-[18px] w-[18px]"
              strokeWidth={2.5}
              aria-hidden="true"
            />
          </FloatingButton>
        </div>

        {/* ===================================================
            CALL
        =================================================== */}

        <FloatingButton
          label="Call +91 90068 84451"
          href={`tel:${PHONE_NUMBER}`}
          delay="50ms"
          className="
            bg-gradient-to-br
            from-[#4066c9]
            to-[#3154a5]
            hover:from-[#365cbf]
            hover:to-[#294b9c]
          "
        >
          <FaPhoneAlt aria-hidden="true" />
        </FloatingButton>

        {/* ===================================================
            WHATSAPP
        =================================================== */}

        <FloatingButton
          label="Chat on WhatsApp"
          href={WHATSAPP_LINK}
          external
          pulse
          className="
            bg-gradient-to-br
            from-[#65c43b]
            to-[#4da82a]
            shadow-[0_10px_28px_rgba(92,184,50,0.28)]
            hover:from-[#5fbd36]
            hover:to-[#479c26]
            hover:shadow-[0_14px_32px_rgba(92,184,50,0.35)]
          "
        >
          <FaWhatsapp aria-hidden="true" />
        </FloatingButton>
      </div>

      {/* =====================================================
          MOBILE QUICK CONTACT PILL

          Only visible on very small screens.
          Gives users an easier touch target without taking
          too much screen space.
      ===================================================== */}

      <div
        className={`
          fixed
          bottom-[calc(12px+env(safe-area-inset-bottom))]
          left-1/2
          z-[79]
          hidden
          -translate-x-1/2
          transition-all duration-500
          ${
            visible
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-5 opacity-0"
          }
        `}
      >
        <div className="flex items-center gap-1 rounded-2xl border border-white/80 bg-white/95 p-1.5 shadow-[0_10px_35px_rgba(38,59,114,0.18)] backdrop-blur-xl">
          {/* CALL */}

          <a
            href={`tel:${PHONE_NUMBER}`}
            aria-label="Call Umar Emergency Clinic"
            className="
              flex h-11 items-center justify-center gap-2
              rounded-xl
              bg-[#3154a5]
              px-4
              text-[10px]
              font-black
              text-white
              shadow-sm
              hover:no-underline
            "
          >
            <Phone className="h-4 w-4" />

            Call Now
          </a>

          {/* WHATSAPP */}

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Umar Emergency Clinic on WhatsApp"
            className="
              flex h-11 items-center justify-center gap-2
              rounded-xl
              bg-[#5cb832]
              px-4
              text-[10px]
              font-black
              text-white
              shadow-sm
              hover:no-underline
            "
          >
            <MessageCircle className="h-4 w-4" />

            WhatsApp
          </a>
        </div>
      </div>
    </>
  );
};

export default FloatingSocialButtons;