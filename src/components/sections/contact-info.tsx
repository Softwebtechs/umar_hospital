"use client";

import React from "react";
import {
  MapPin,
  Phone,
  Clock3,
  Siren,
  Navigation,
  ArrowRight,
  HeartPulse,
  ShieldCheck,
  Ambulance,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

/* =========================================================
   CONTACT DATA
========================================================= */

const PHONE_NUMBER = "+91 90068 84451";
const PHONE_HREF = "tel:+919006884451";
const WHATSAPP_NUMBER = "+91 88737 34019";

const WHATSAPP_LINK = `https://wa.me/918873734019?text=${encodeURIComponent(
  "Hello! I would like to book an appointment with a doctor at Umar Emergency Clinic."
)}`;

/* =========================================================
   CONTACT CARDS
========================================================= */

const contactCards = [
  {
    icon: Phone,
    title: "Call Us",
    subtitle: "Emergency & Appointments",
    lines: [PHONE_NUMBER],
    href: PHONE_HREF,
    action: "Call Now",
    type: "phone",
  },

  {
    icon: FaWhatsapp,
    title: "WhatsApp",
    subtitle: "Quick Assistance",
    lines: [WHATSAPP_NUMBER],
    href: WHATSAPP_LINK,
    action: "Chat Now",
    type: "whatsapp",
    external: true,
  },

  {
    icon: MapPin,
    title: "Visit Our Clinic",
    subtitle: "Umar Emergency Clinic",
    lines: [
      "Jangaliya Mor, Janta Cinema Road",
      "Opp. Raymond Showroom, Gopalganj",
    ],
    href: "#map-section",
    action: "Get Directions",
    type: "location",
  },

  {
    icon: Clock3,
    title: "Open Hours",
    subtitle: "We're Here When You Need Us",
    lines: ["OPD & General Ward — All Days", "Emergency Care — 24×7"],
    action: "Always Available",
    type: "hours",
  },
];

/* =========================================================
   STYLES
========================================================= */

const cardStyles = {
  phone: {
    iconBg: "bg-[#fdeceb]",
    iconText: "text-[#e5352a]",
    hoverBorder: "hover:border-[#e5352a]/30",
    badge: "bg-[#e5352a]/10 text-[#e5352a]",
  },

  whatsapp: {
    iconBg: "bg-[#eff9ea]",
    iconText: "text-[#5cb832]",
    hoverBorder: "hover:border-[#5cb832]/30",
    badge: "bg-[#5cb832]/10 text-[#4da028]",
  },

  location: {
    iconBg: "bg-[#eef3fd]",
    iconText: "text-[#4066c9]",
    hoverBorder: "hover:border-[#4066c9]/30",
    badge: "bg-[#4066c9]/10 text-[#3154a5]",
  },

  hours: {
    iconBg: "bg-[#eef3fd]",
    iconText: "text-[#4066c9]",
    hoverBorder: "hover:border-[#4066c9]/30",
    badge: "bg-[#5cb832]/10 text-[#4da028]",
  },
};

/* =========================================================
   COMPONENT
========================================================= */

const ContactInfo = () => {
  const handleMapClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href?: string
  ) => {
    if (!href?.startsWith("#")) return;

    event.preventDefault();

    document.querySelector(href)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative isolate overflow-hidden bg-[#f7f9ff] py-14 sm:py-16 lg:py-20 xl:py-24"
    >
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-b from-[#f7f9ff] via-white to-[#f3f7ff]" />

      {/* Blue Glow */}

      <div className="pointer-events-none absolute -left-52 top-16 -z-10 h-[460px] w-[460px] rounded-full bg-[#4066c9]/[0.07] blur-[120px]" />

      {/* Green Glow */}

      <div className="pointer-events-none absolute -right-52 bottom-0 -z-10 h-[460px] w-[460px] rounded-full bg-[#77ce49]/[0.08] blur-[120px]" />

      {/* Grid Pattern */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.018]"
        style={{
          backgroundImage:
            "linear-gradient(#4066c9 1px, transparent 1px), linear-gradient(90deg, #4066c9 1px, transparent 1px)",
          backgroundSize: "42px 42px",
        }}
      />

      {/* =====================================================
          CONTAINER
      ===================================================== */}

      <div className="container relative mx-auto px-3 sm:px-6 lg:px-8">
        {/* ===================================================
            HEADING
        =================================================== */}

        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12 lg:mb-14">
          {/* Badge */}

          <div className="inline-flex items-center gap-2 rounded-full border border-[#4066c9]/10 bg-[#4066c9]/[0.06] px-3.5 py-2 shadow-sm">
            <MessageCircle
              className="h-3.5 w-3.5 text-[#4066c9]"
              aria-hidden="true"
            />

            <span className="text-[9px] font-black uppercase tracking-[0.16em] text-[#3154a5] sm:text-[10px]">
              Contact & Support
            </span>
          </div>

          {/* Heading */}

          <h2
            id="contact-heading"
            className="mt-4 text-[30px] font-black leading-[1.08] tracking-[-0.035em] text-[#263b72] sm:text-[38px] lg:text-[44px] xl:text-[48px]"
          >
            We&apos;re Here When
            <span className="ml-2 text-[#4066c9]">You Need Us</span>
          </h2>

          {/* Description */}

          <p className="mx-auto mt-4 max-w-[670px] text-[12px] font-medium leading-6 text-[#667085] sm:text-[14px] sm:leading-7">
            Call, WhatsApp or visit Umar Emergency Clinic. Our team is
            available to assist with appointments, emergency care and general
            enquiries.
          </p>

          {/* Accent */}

          <div className="mx-auto mt-5 flex items-center justify-center gap-1.5">
            <span className="h-1.5 w-8 rounded-full bg-[#4066c9]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#5cb832]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#5cb832]/40" />
          </div>
        </div>

        {/* ===================================================
            QUICK STATUS BAR
        =================================================== */}

        <div className="mx-auto mb-5 grid max-w-[1150px] grid-cols-3 overflow-hidden rounded-2xl border border-[#4066c9]/[0.08] bg-white shadow-[0_7px_28px_rgba(38,59,114,0.05)]">
          {/* Emergency */}

          <div className="flex flex-col items-center justify-center gap-1.5 px-2 py-3 text-center sm:flex-row sm:gap-2 sm:py-3.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5cb832] opacity-50" />

              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#5cb832]" />
            </span>

            <span className="text-[8px] font-black text-[#263b72] sm:text-[10px]">
              Emergency Open 24×7
            </span>
          </div>

          {/* Ambulance */}

          <div className="flex flex-col items-center justify-center gap-1.5 border-x border-[#4066c9]/[0.07] px-2 py-3 text-center sm:flex-row sm:gap-2 sm:py-3.5">
            <Ambulance className="h-4 w-4 text-[#4066c9]" />

            <span className="text-[8px] font-black text-[#263b72] sm:text-[10px]">
              Ambulance Available
            </span>
          </div>

          {/* Care */}

          <div className="flex flex-col items-center justify-center gap-1.5 px-2 py-3 text-center sm:flex-row sm:gap-2 sm:py-3.5">
            <HeartPulse className="h-4 w-4 text-[#5cb832]" />

            <span className="text-[8px] font-black text-[#263b72] sm:text-[10px]">
              ICU · Ventilator
            </span>
          </div>
        </div>

        {/* ===================================================
            CONTACT CARDS
        =================================================== */}

        <div className="mx-auto grid max-w-[1150px] grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {contactCards.map((card) => {
            const Icon = card.icon;

            const style =
              cardStyles[card.type as keyof typeof cardStyles];

            /* ===============================================
               CARD CONTENT
            =============================================== */

            const content = (
              <>
                {/* Top */}

                <div className="flex w-full items-start justify-between">
                  {/* Icon */}

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-[15px] ${style.iconBg} transition-all duration-500 group-hover:scale-105`}
                  >
                    <Icon
                      className={`h-[21px] w-[21px] ${style.iconText}`}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Status */}

                  {card.type === "hours" && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5cb832]/10 px-2.5 py-1.5 text-[7px] font-black uppercase tracking-[0.07em] text-[#4da028]">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5cb832] opacity-50" />

                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#5cb832]" />
                      </span>

                      Open
                    </span>
                  )}
                </div>

                {/* Title */}

                <div className="mt-5 w-full">
                  <p className="text-[8px] font-black uppercase tracking-[0.12em] text-[#98a2b3]">
                    {card.subtitle}
                  </p>

                  <h3 className="mt-1 text-[16px] font-black tracking-[-0.02em] text-[#263b72] sm:text-[17px]">
                    {card.title}
                  </h3>
                </div>

                {/* Information */}

                <div className="mt-3 min-h-[48px] w-full">
                  {card.lines.map((line) => (
                    <p
                      key={line}
                      className={`text-[10px] font-semibold leading-[1.75] sm:text-[11px] ${
                        card.type === "phone"
                          ? "text-[#e5352a]"
                          : card.type === "whatsapp"
                            ? "text-[#4da028]"
                            : "text-[#667085]"
                      }`}
                    >
                      {line}
                    </p>
                  ))}
                </div>

                {/* Spacer */}

                <div className="flex-1" />

                {/* Divider */}

                <div className="my-4 h-px w-full bg-[#4066c9]/[0.07]" />

                {/* Action */}

                <div className="flex w-full items-center justify-between">
                  <span
                    className={`rounded-full px-2.5 py-1.5 text-[8px] font-black ${style.badge}`}
                  >
                    {card.action}
                  </span>

                  {card.href && (
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f4f7ff] text-[#4066c9] transition-all duration-300 group-hover:bg-[#4066c9] group-hover:text-white">
                      {card.type === "location" ? (
                        <Navigation className="h-3.5 w-3.5" />
                      ) : (
                        <ArrowRight className="h-3.5 w-3.5" />
                      )}
                    </span>
                  )}

                  {!card.href && (
                    <CheckCircle2 className="h-4 w-4 text-[#5cb832]" />
                  )}
                </div>
              </>
            );

            /* ===============================================
               SHARED CLASSES
            =============================================== */

            const classes = `
              group
              relative
              flex h-full min-h-[245px]
              flex-col
              overflow-hidden
              rounded-[22px]
              border border-[#4066c9]/[0.08]
              bg-white
              p-5
              text-left
              shadow-[0_8px_30px_rgba(38,59,114,0.055)]
              transition-all duration-500
              hover:-translate-y-1
              hover:shadow-[0_18px_45px_rgba(38,59,114,0.11)]
              hover:no-underline
              ${style.hoverBorder}
            `;

            /* ===============================================
               LINK CARD
            =============================================== */

            if (card.href) {
              return (
                <a
                  key={card.title}
                  href={card.href}
                  onClick={(event) =>
                    handleMapClick(event, card.href)
                  }
                  target={card.external ? "_blank" : undefined}
                  rel={
                    card.external
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className={classes}
                >
                  {/* Hover decoration */}

                  <span
                    className={`pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${style.iconBg}`}
                  />

                  {content}
                </a>
              );
            }

            /* ===============================================
               NON-LINK CARD
            =============================================== */

            return (
              <div
                key={card.title}
                className={classes}
              >
                {content}
              </div>
            );
          })}
        </div>

        {/* ===================================================
            EMERGENCY BANNER
        =================================================== */}

        <div className="mx-auto mt-6 max-w-[1150px]">
          <div className="relative overflow-hidden rounded-[24px] bg-[#263b72] shadow-[0_18px_50px_rgba(38,59,114,0.18)]">
            {/* Decoration */}

            <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#4066c9]/30 blur-[70px]" />

            <div className="pointer-events-none absolute -bottom-28 left-20 h-60 w-60 rounded-full bg-[#77ce49]/15 blur-[80px]" />

            {/* Content */}

            <div className="relative flex flex-col gap-5 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between lg:px-7">
              {/* Left */}

              <div className="flex items-start gap-3.5 sm:items-center">
                {/* Emergency icon */}

                <div className="relative shrink-0">
                  <span className="flex h-12 w-12 items-center justify-center rounded-[15px] bg-[#e5352a] shadow-[0_8px_22px_rgba(229,53,42,0.25)] sm:h-14 sm:w-14">
                    <Siren
                      className="h-5 w-5 text-white sm:h-6 sm:w-6"
                      aria-hidden="true"
                    />
                  </span>

                  <span className="absolute -right-1 -top-1 flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#77ce49] opacity-70" />

                    <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-[#263b72] bg-[#77ce49]" />
                  </span>
                </div>

                {/* Copy */}

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-[17px] font-black tracking-[-0.02em] text-white sm:text-[20px]">
                      Medical Emergency?
                    </p>

                    <span className="rounded-full bg-[#5cb832] px-2 py-1 text-[7px] font-black uppercase tracking-wide text-white">
                      24×7
                    </span>
                  </div>

                  <p className="mt-1.5 max-w-xl text-[10px] font-medium leading-5 text-white/65 sm:text-[11px]">
                    Our emergency team, ICU, ventilator support and
                    ambulance services are available around the clock.
                  </p>
                </div>
              </div>

              {/* Right */}

              <div className="grid grid-cols-2 gap-2.5 sm:flex">
                {/* Call */}

                <a
                  href={PHONE_HREF}
                  className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-white px-4 text-[9px] font-black text-[#263b72] shadow-lg transition-all hover:-translate-y-0.5 hover:bg-[#f8faff] hover:no-underline sm:px-5 sm:text-[10px]"
                >
                  <Phone className="h-4 w-4 text-[#e5352a]" />

                  Call Emergency
                </a>

                {/* WhatsApp */}

                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#5cb832] px-4 text-[9px] font-black text-white shadow-[0_8px_20px_rgba(92,184,50,0.2)] transition-all hover:-translate-y-0.5 hover:bg-[#50a92d] hover:no-underline sm:px-5 sm:text-[10px]"
                >
                  <FaWhatsapp className="text-[17px]" />

                  WhatsApp
                </a>
              </div>
            </div>

            {/* Bottom trust strip */}

            <div className="relative grid grid-cols-3 border-t border-white/[0.07] bg-white/[0.035]">
              <div className="flex items-center justify-center gap-1.5 px-2 py-3">
                <ShieldCheck className="h-3.5 w-3.5 text-[#b9ef9c]" />

                <span className="text-[7px] font-bold text-white/65 sm:text-[8px]">
                  Emergency Care
                </span>
              </div>

              <div className="flex items-center justify-center gap-1.5 border-x border-white/[0.07] px-2 py-3">
                <HeartPulse className="h-3.5 w-3.5 text-[#b9ef9c]" />

                <span className="text-[7px] font-bold text-white/65 sm:text-[8px]">
                  Critical Care
                </span>
              </div>

              <div className="flex items-center justify-center gap-1.5 px-2 py-3">
                <Ambulance className="h-3.5 w-3.5 text-[#b9ef9c]" />

                <span className="text-[7px] font-bold text-white/65 sm:text-[8px]">
                  24×7 Ambulance
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;