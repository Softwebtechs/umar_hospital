"use client";

import React from "react";
import {
  Siren,
  HeartPulse,
  Ambulance,
  BadgePercent,
  ShieldCheck,
  Clock3,
  CheckCircle2,
  Stethoscope,
  ArrowRight,
  Phone,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

/* =========================================================
   FEATURES
========================================================= */

const features = [
  {
    number: "01",
    label: "24×7 Emergency",
    shortLabel: "Always Available",
    detail:
      "Round-the-clock emergency support for patients requiring immediate medical attention.",
    icon: Siren,
    theme: "blue",
  },
  {
    number: "02",
    label: "ICU  · Ventilator",
    shortLabel: "Critical Care",
    detail:
      "Critical care support for adults and newborns with ICU  and ventilator facilities.",
    icon: HeartPulse,
    theme: "green",
  },
  {
    number: "03",
    label: "24×7 Ambulance",
    shortLabel: "Emergency Transport",
    detail:
      "Ambulance support available day and night for emergency patient transportation.",
    icon: Ambulance,
    theme: "blue",
  },
  {
    number: "04",
    label: "Operation Camps",
    shortLabel: "Affordable Care",
    detail:
      "Special operation camps along with discounts on selected tests and investigations.",
    icon: BadgePercent,
    theme: "green",
  },
];

/* =========================================================
   CONTACT
========================================================= */

const PHONE_NUMBER = "+919006884451";

const WHATSAPP_LINK = `https://wa.me/918873734019?text=${encodeURIComponent(
  "Hello! I would like to know more about the emergency and medical services available at Umar Emergency Clinic."
)}`;

/* =========================================================
   STATISTICS / FACILITIES BAR
========================================================= */

const StatisticsBar = () => {
  return (
    <section
      aria-label="Emergency and critical care facilities"
      className="relative isolate w-full overflow-hidden bg-[#263b72] py-14 sm:py-16 lg:py-20"
    >
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-br from-[#203568] via-[#29447f] to-[#263b72]" />

      {/* Blue Glow */}
      <div className="pointer-events-none absolute -left-32 -top-32 -z-10 h-[420px] w-[420px] rounded-full bg-[#4066c9]/30 blur-[110px]" />

      {/* Green Glow */}
      <div className="pointer-events-none absolute -bottom-40 -right-32 -z-10 h-[440px] w-[440px] rounded-full bg-[#77ce49]/20 blur-[110px]" />

      {/* Center Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.025] blur-[90px]" />

      {/* =====================================================
          GRID PATTERN
      ===================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
          backgroundSize: "42px 42px",
        }}
      />

      {/* =====================================================
          DECORATIVE CIRCLES
      ===================================================== */}

      <div className="pointer-events-none absolute -left-20 top-1/2 h-48 w-48 -translate-y-1/2 rounded-full border border-white/[0.05]" />

      <div className="pointer-events-none absolute -left-10 top-1/2 h-28 w-28 -translate-y-1/2 rounded-full border border-[#77ce49]/10" />

      <div className="pointer-events-none absolute -right-20 top-10 h-48 w-48 rounded-full border border-white/[0.05]" />

      {/* =====================================================
          CONTAINER
      ===================================================== */}

      <div className="container relative mx-auto px-3 sm:px-6 lg:px-8">
        {/* ===================================================
            SECTION HEADING
        =================================================== */}

        <div className="mx-auto mb-9 max-w-3xl text-center sm:mb-11 lg:mb-12">
          {/* Badge */}

          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.07] px-3.5 py-2 shadow-lg backdrop-blur-md sm:px-4">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#a8e37f] opacity-50" />

              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#a8e37f]" />
            </span>

            <span className="text-[9px] font-black uppercase tracking-[0.16em] text-[#b9ef9c] sm:text-[10px]">
              Emergency &amp; Critical Care
            </span>
          </div>

          {/* Heading */}

          <h2 className="mt-4 text-[28px] font-black leading-[1.12] tracking-[-0.03em] text-white sm:text-[36px] lg:text-[42px]">
            Medical Care When
            <span className="ml-2 text-[#a8e37f]">
              Every Minute Matters
            </span>
          </h2>

          {/* Description */}

          <p className="mx-auto mt-4 max-w-2xl text-[12px] font-medium leading-6 text-white/65 sm:text-[14px] sm:leading-7">
            Emergency, critical care and patient support services available
            under one roof at Umar Emergency Clinic &amp; Diagnostic Centre.
          </p>

          {/* Decorative line */}

          <div className="mx-auto mt-5 flex items-center justify-center gap-1.5">
            <span className="h-1 w-8 rounded-full bg-[#77ce49]" />
            <span className="h-1 w-1 rounded-full bg-white/50" />
            <span className="h-1 w-1 rounded-full bg-white/25" />
          </div>
        </div>

        {/* ===================================================
            FEATURE CARDS
        =================================================== */}

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-4 xl:gap-5">
          {features.map((feature) => {
            const Icon = feature.icon;

            const isGreen = feature.theme === "green";

            return (
              <article
                key={feature.number}
                className="group relative overflow-hidden rounded-[22px] border border-white/[0.09] bg-white/[0.075] p-4 shadow-[0_12px_35px_rgba(9,22,53,0.16)] backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.11] hover:shadow-[0_20px_45px_rgba(9,22,53,0.25)] sm:p-5 lg:min-h-[285px]"
              >
                {/* ===========================================
                    CARD DECORATION
                =========================================== */}

                <div
                  className={`pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full blur-2xl transition-all duration-500 group-hover:scale-125 ${
                    isGreen ? "bg-[#77ce49]/10" : "bg-[#7f9ff3]/10"
                  }`}
                />

                {/* Large Number */}

                <span className="pointer-events-none absolute right-4 top-3 text-[46px] font-black leading-none tracking-[-0.08em] text-white/[0.035] sm:text-[54px]">
                  {feature.number}
                </span>

                {/* ===========================================
                    ICON + STATUS
                =========================================== */}

                <div className="relative flex items-start justify-between gap-3">
                  {/* Icon */}

                  <div
                    className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border shadow-lg transition-all duration-500 group-hover:-rotate-3 group-hover:scale-105 sm:h-14 sm:w-14 ${
                      isGreen
                        ? "border-[#77ce49]/20 bg-[#77ce49]/15"
                        : "border-[#8aa6ed]/20 bg-[#7e9bea]/15"
                    }`}
                  >
                    <Icon
                      className={`h-5 w-5 sm:h-6 sm:w-6 ${
                        isGreen ? "text-[#a8e37f]" : "text-[#b8c9f5]"
                      }`}
                      aria-hidden="true"
                    />

                    {/* small status */}

                    <span
                      className={`absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-[#29447f] ${
                        isGreen ? "bg-[#77ce49]" : "bg-[#91aaf0]"
                      }`}
                    />
                  </div>

                  {/* Small badge */}

                  <span
                    className={`relative rounded-full border px-2.5 py-1 text-[7px] font-black uppercase tracking-[0.08em] sm:text-[8px] ${
                      isGreen
                        ? "border-[#77ce49]/15 bg-[#77ce49]/10 text-[#b9ef9c]"
                        : "border-[#9eb4ed]/15 bg-[#8fa8e8]/10 text-[#c9d5f5]"
                    }`}
                  >
                    {feature.shortLabel}
                  </span>
                </div>

                {/* ===========================================
                    CONTENT
                =========================================== */}

                <div className="relative mt-5">
                  <h3 className="text-[16px] font-black leading-[1.25] tracking-[-0.015em] text-white sm:text-[17px]">
                    {feature.label}
                  </h3>

                  <p className="mt-2.5 text-[11px] font-medium leading-[1.7] text-white/60 sm:text-[12px]">
                    {feature.detail}
                  </p>
                </div>

                {/* ===========================================
                    AVAILABLE INDICATOR
                =========================================== */}

                <div className="relative mt-5 flex items-center justify-between border-t border-white/[0.08] pt-3.5">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2
                      className={`h-3.5 w-3.5 ${
                        isGreen ? "text-[#a8e37f]" : "text-[#b8c9f5]"
                      }`}
                    />

                    <span className="text-[8px] font-extrabold uppercase tracking-[0.08em] text-white/55">
                      Service Available
                    </span>
                  </div>

                  <ArrowRight
                    className={`h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 ${
                      isGreen ? "text-[#a8e37f]" : "text-[#b8c9f5]"
                    }`}
                  />
                </div>
              </article>
            );
          })}
        </div>

        {/* ===================================================
            BOTTOM EMERGENCY CTA
        =================================================== */}

        <div className="relative mt-7 overflow-hidden rounded-[22px] border border-white/[0.1] bg-white/[0.07] p-3.5 shadow-[0_15px_40px_rgba(9,22,53,0.18)] backdrop-blur-md sm:mt-8 sm:p-4 lg:mt-10">
          {/* Glow */}

          <div className="pointer-events-none absolute -left-16 top-1/2 h-32 w-32 -translate-y-1/2 rounded-full bg-[#77ce49]/15 blur-3xl" />

          <div className="pointer-events-none absolute -right-16 top-1/2 h-32 w-32 -translate-y-1/2 rounded-full bg-[#4066c9]/30 blur-3xl" />

          <div className="relative flex flex-col items-center justify-between gap-4 lg:flex-row">
            {/* ===============================================
                LEFT INFO
            =============================================== */}

            <div className="flex w-full items-center gap-3 lg:w-auto">
              {/* Icon */}

              <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#77ce49]/20 bg-[#77ce49]/15 sm:h-12 sm:w-12">
                <HeartPulse className="h-5 w-5 text-[#a8e37f]" />

                <span className="absolute -right-0.5 -top-0.5 flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#77ce49] opacity-60" />

                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full border-2 border-[#29447f] bg-[#77ce49]" />
                </span>
              </div>

              {/* Text */}

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <h3 className="text-[12px] font-black text-white sm:text-[14px]">
                    Need Immediate Medical Assistance?
                  </h3>

                  <span className="rounded-full bg-[#5cb832] px-2 py-[3px] text-[7px] font-black uppercase tracking-wide text-white">
                    24×7
                  </span>
                </div>

                <p className="mt-1 text-[9px] font-medium leading-4 text-white/55 sm:text-[10px]">
                  Emergency support is available day and night.
                </p>
              </div>
            </div>

            {/* ===============================================
                ACTION BUTTONS
            =============================================== */}

            <div className="grid w-full grid-cols-2 gap-2.5 lg:w-auto">
              {/* CALL */}

              <a
                href={`tel:${PHONE_NUMBER}`}
                className="group flex min-h-[45px] items-center justify-center gap-2 rounded-xl bg-white px-4 text-[10px] font-black text-[#3154a5] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f7f9ff] hover:no-underline sm:min-h-[48px] sm:px-5 sm:text-[11px]"
              >
                <Phone className="h-4 w-4" />

                <span>Call Now</span>
              </a>

              {/* WHATSAPP */}

              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[45px] items-center justify-center gap-2 rounded-xl bg-[#5cb832] px-4 text-[10px] font-black text-white shadow-[0_8px_20px_rgba(92,184,50,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#50aa2c] hover:no-underline sm:min-h-[48px] sm:px-5 sm:text-[11px]"
              >
                <FaWhatsapp className="h-[17px] w-[17px]" />

                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* ===================================================
            TRUST FOOTER
        =================================================== */}

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-center sm:mt-6">
          <div className="flex items-center gap-1.5">
            <Clock3 className="h-3.5 w-3.5 text-[#a8e37f]" />

            <span className="text-[9px] font-bold text-white/55 sm:text-[10px]">
              Emergency Support 24×7
            </span>
          </div>

          <span className="hidden h-3 w-px bg-white/15 sm:block" />

          <div className="flex items-center gap-1.5">
            <Stethoscope className="h-3.5 w-3.5 text-[#a8e37f]" />

            <span className="text-[9px] font-bold text-white/55 sm:text-[10px]">
              Medical &amp; Critical Care
            </span>
          </div>

          <span className="hidden h-3 w-px bg-white/15 sm:block" />

          <div className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[#a8e37f]" />

            <span className="text-[9px] font-bold text-white/55 sm:text-[10px]">
              Patient-First Care
            </span>
          </div>
        </div>
      </div>

      {/* =====================================================
          BOTTOM BRAND ACCENT
      ===================================================== */}

      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[#4066c9] via-[#77ce49] to-[#4066c9]" />
    </section>
  );
};

export default StatisticsBar;