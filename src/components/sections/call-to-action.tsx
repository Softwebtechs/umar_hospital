"use client";

import React from "react";
import {
  Phone,
  Siren,
  HeartPulse,
  Ambulance,
  ShieldCheck,
  Clock3,
  ArrowRight,
  Stethoscope,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

/* =========================================================
   CONTACT
========================================================= */

const PHONE_NUMBER = "+91 90068 84451";
const PHONE_HREF = "tel:+919006884451";

const WHATSAPP_LINK = `https://wa.me/918873734019?text=${encodeURIComponent(
  "Hello! I would like to book an appointment with a doctor at Umar Emergency Clinic."
)}`;

/* =========================================================
   FEATURES
========================================================= */

const features = [
  {
    icon: Clock3,
    label: "24×7 Emergency",
  },
  {
    icon: HeartPulse,
    label: "ICU ",
  },
  {
    icon: Ambulance,
    label: "Ambulance",
  },
];

/* =========================================================
   CALL TO ACTION
========================================================= */

const CallToActionSection = () => {
  return (
    <section
      aria-label="Book an appointment"
      className="relative overflow-hidden bg-white py-10 sm:py-12 lg:py-14"
    >
      {/* Background decoration */}

      <div className="pointer-events-none absolute left-0 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[#4066c9]/[0.04] blur-[90px]" />

      <div className="pointer-events-none absolute right-0 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[#77ce49]/[0.05] blur-[90px]" />

      <div className="container relative mx-auto px-3 sm:px-6 lg:px-8">
        {/* ===================================================
            MAIN CTA
        =================================================== */}

        <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-[26px] bg-[#263b72] shadow-[0_24px_65px_rgba(38,59,114,0.22)] sm:rounded-[30px]">
          {/* =================================================
              BACKGROUND EFFECTS
          ================================================= */}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#263b72] via-[#3154a5] to-[#29498d]" />

          {/* Green glow */}

          <div className="pointer-events-none absolute -right-24 -top-28 h-[330px] w-[330px] rounded-full bg-[#77ce49]/20 blur-[90px]" />

          {/* Blue glow */}

          <div className="pointer-events-none absolute -bottom-32 left-1/3 h-[300px] w-[300px] rounded-full bg-[#4066c9]/30 blur-[90px]" />

          {/* subtle emergency glow */}

          <div className="pointer-events-none absolute -bottom-32 -left-28 h-[260px] w-[260px] rounded-full bg-[#e5352a]/10 blur-[90px]" />

          {/* Grid */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
          />

          {/* Decorative medical icon */}

          <HeartPulse
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 bottom-0 h-48 w-48 rotate-[-8deg] text-white/[0.035] sm:h-64 sm:w-64"
            strokeWidth={1}
          />

          {/* =================================================
              CONTENT
          ================================================= */}

          <div className="relative grid grid-cols-1 items-center gap-7 px-5 py-7 sm:px-8 sm:py-9 lg:grid-cols-[1fr_auto] lg:gap-10 lg:px-10 lg:py-11 xl:px-12">
            {/* ===============================================
                LEFT CONTENT
            =============================================== */}

            <div className="text-center lg:text-left">
              {/* Emergency status */}

              <div className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.08] px-3 py-1.5 backdrop-blur-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#77ce49] opacity-60" />

                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#77ce49]" />
                  </span>

                  <span className="text-[8px] font-black uppercase tracking-[0.14em] text-[#c8f4ae] sm:text-[9px]">
                    Emergency Services Open 24×7
                  </span>
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e5352a] px-3 py-1.5 text-[8px] font-black uppercase tracking-[0.1em] text-white shadow-lg sm:text-[9px]">
                  <Siren className="h-3 w-3" />
                  Emergency
                </span>
              </div>

              {/* Heading */}

              <h2 className="mx-auto mt-4 max-w-[760px] text-[27px] font-black leading-[1.1] tracking-[-0.035em] text-white sm:text-[34px] lg:mx-0 lg:text-[39px] xl:text-[43px]">
                Need Medical Care?
                <span className="mt-1 block text-[#b9ef9c]">
                  We&apos;re Ready to Help.
                </span>
              </h2>

              {/* Description */}

              <p className="mx-auto mt-4 max-w-[700px] text-[11px] font-medium leading-[1.8] text-white/70 sm:text-[13px] lg:mx-0 lg:text-[14px]">
                Get trusted medical care at Umar Emergency Clinic &amp;
                Diagnostic Centre, Gopalganj. Contact our team for doctor
                appointments, emergency assistance and critical care support.
              </p>

              {/* =================================================
                  SERVICES
              ================================================= */}

              <div className="mt-5 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
                {features.map((feature) => {
                  const Icon = feature.icon;

                  return (
                    <div
                      key={feature.label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.09] bg-white/[0.07] px-3 py-2 backdrop-blur-sm"
                    >
                      <Icon
                        className="h-3.5 w-3.5 text-[#b9ef9c]"
                        aria-hidden="true"
                      />

                      <span className="text-[8px] font-bold text-white/80 sm:text-[9px]">
                        {feature.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* ===============================================
                RIGHT ACTION PANEL
            =============================================== */}

            <div className="mx-auto w-full max-w-[390px] lg:mx-0 lg:w-[330px] xl:w-[350px]">
              <div className="rounded-[22px] border border-white/[0.1] bg-white/[0.08] p-3.5 shadow-[0_15px_40px_rgba(0,0,0,0.1)] backdrop-blur-md sm:p-4">
                {/* Label */}

                <div className="mb-3 flex items-center justify-between gap-2 px-1">
                  <div className="flex items-center gap-2">
                    <Stethoscope className="h-3.5 w-3.5 text-[#b9ef9c]" />

                    <span className="text-[8px] font-black uppercase tracking-[0.12em] text-white/65">
                      Quick Assistance
                    </span>
                  </div>

                  <span className="flex items-center gap-1 text-[7px] font-bold text-[#b9ef9c]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#77ce49]" />
                    Available
                  </span>
                </div>

                {/* =============================================
                    CALL BUTTON
                ============================================= */}

                <a
                  href={PHONE_HREF}
                  aria-label={`Call Umar Emergency Clinic at ${PHONE_NUMBER}`}
                  className="
                    group/call
                    flex min-h-[54px] w-full
                    items-center justify-between
                    rounded-[15px]
                    bg-white
                    px-3.5
                    text-[#263b72]
                    shadow-[0_8px_25px_rgba(0,0,0,0.12)]
                    transition-all duration-300
                    hover:-translate-y-0.5
                    hover:shadow-[0_12px_30px_rgba(0,0,0,0.16)]
                    hover:no-underline
                  "
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#e5352a]/10">
                      <Phone className="h-4 w-4 text-[#e5352a]" />
                    </span>

                    <div className="text-left">
                      <p className="text-[8px] font-black uppercase tracking-[0.1em] text-[#98a2b3]">
                        Call Clinic
                      </p>

                      <p className="mt-0.5 text-[11px] font-black text-[#263b72] sm:text-[12px]">
                        {PHONE_NUMBER}
                      </p>
                    </div>
                  </div>

                  <ArrowRight className="h-4 w-4 text-[#4066c9] transition-transform duration-300 group-hover/call:translate-x-1" />
                </a>

                {/* =============================================
                    WHATSAPP BUTTON
                ============================================= */}

                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Book an appointment on WhatsApp"
                  className="
                    group/whatsapp
                    mt-2.5
                    flex min-h-[54px] w-full
                    items-center justify-between
                    rounded-[15px]
                    bg-[#5cb832]
                    px-3.5
                    text-white
                    shadow-[0_8px_24px_rgba(92,184,50,0.22)]
                    transition-all duration-300
                    hover:-translate-y-0.5
                    hover:bg-[#50a92d]
                    hover:shadow-[0_12px_28px_rgba(92,184,50,0.3)]
                    hover:no-underline
                  "
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15">
                      <FaWhatsapp className="text-[18px]" />
                    </span>

                    <div className="text-left">
                      <p className="text-[8px] font-black uppercase tracking-[0.1em] text-white/70">
                        Appointment
                      </p>

                      <p className="mt-0.5 text-[11px] font-black text-white sm:text-[12px]">
                        Book on WhatsApp
                      </p>
                    </div>
                  </div>

                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/whatsapp:translate-x-1" />
                </a>

                {/* Trust message */}

                <div className="mt-3 flex items-start gap-2 rounded-xl border border-white/[0.07] bg-[#1e3979]/40 px-3 py-2.5">
                  <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#b9ef9c]" />

                  <p className="text-[7px] font-semibold leading-[1.6] text-white/55 sm:text-[8px]">
                    Contact our clinic team for appointment and service
                    information.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* =================================================
              BOTTOM EMERGENCY STRIP
          ================================================= */}

          <div className="relative grid grid-cols-3 border-t border-white/[0.08] bg-[#1e3979]/55 backdrop-blur-sm">
            {/* Emergency */}

            <div className="flex flex-col items-center justify-center gap-1 px-2 py-3 sm:flex-row sm:gap-2 sm:py-3.5">
              <Siren className="h-3.5 w-3.5 text-[#b9ef9c]" />

              <span className="text-center text-[7px] font-bold text-white/65 sm:text-[8px]">
                24×7 Emergency
              </span>
            </div>

            {/* Critical Care */}

            <div className="flex flex-col items-center justify-center gap-1 border-x border-white/[0.07] px-2 py-3 sm:flex-row sm:gap-2 sm:py-3.5">
              <HeartPulse className="h-3.5 w-3.5 text-[#b9ef9c]" />

              <span className="text-center text-[7px] font-bold text-white/65 sm:text-[8px]">
                Critical Care
              </span>
            </div>

            {/* Ambulance */}

            <div className="flex flex-col items-center justify-center gap-1 px-2 py-3 sm:flex-row sm:gap-2 sm:py-3.5">
              <Ambulance className="h-3.5 w-3.5 text-[#b9ef9c]" />

              <span className="text-center text-[7px] font-bold text-white/65 sm:text-[8px]">
                Ambulance Service
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToActionSection;