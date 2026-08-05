"use client";

import React from "react";
import Image from "next/image";
import {
  CheckCircle2,
  Clock3,
  ShieldCheck,
  Stethoscope,
  HeartPulse,
  ArrowRight,
  Building2,
  GraduationCap,
  Siren,
  Phone,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useInView } from "react-intersection-observer";

/* =========================================================
   DOCTOR INFORMATION
========================================================= */

const doctorInfo = {
  name: "Dr. Shashi Raman",
  designation: "General Physician & Critical Care",
  qualification: "MBBS, MD, CU",
  image: "/images/dr-shashi-raman.jpg",

  experience: [
    {
      icon: GraduationCap,
      title: "MBBS, MD, CU",
      description: "Qualified Medical Professional",
    },
    {
      icon: Building2,
      title: "Ex. SRRR Hospital",
      description: "New Delhi",
    },
    {
      icon: Building2,
      title: "Ex. UMA Hospital",
      description: "Patna",
    },
    {
      icon: HeartPulse,
      title: "Critical Care",
      description: "Emergency, ICU & Ventilator Care",
    },
  ],
};

/* =========================================================
   CONTACT
========================================================= */

const PHONE_NUMBER = "+919006884451";
const PHONE_DISPLAY = "+91 90068 84451";

const WHATSAPP_LINK = `https://wa.me/918873734019?text=${encodeURIComponent(
  "Hello! I would like to book an appointment with Dr. Shashi Raman at Umar Emergency Clinic."
)}`;

/* =========================================================
   COMPONENT
========================================================= */

const AboutDoctor = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden bg-white py-14 sm:py-10 lg:py-12 xl:py-14"
    >
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-br from-white via-[#f8faff] to-[#f5faF2]" />

      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-[420px] w-[420px] rounded-full bg-[#4066c9]/[0.07] blur-[110px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[420px] w-[420px] rounded-full bg-[#77ce49]/[0.07] blur-[110px]" />

      {/* Grid Pattern */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.018]"
        style={{
          backgroundImage:
            "linear-gradient(#4066c9 1px, transparent 1px), linear-gradient(90deg, #4066c9 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* =====================================================
          CONTAINER
      ===================================================== */}

      <div className="container relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 xl:gap-20">

          {/* =================================================
              DOCTOR IMAGE
          ================================================= */}

          <div
            className={`transition-all duration-1000 ease-out ${
              inView
                ? "translate-x-0 opacity-100"
                : "-translate-x-8 opacity-0"
            }`}
          >
            <div className="relative mx-auto w-full max-w-[460px]">

              {/* Dots */}

              <div
                aria-hidden="true"
                className="absolute -left-6 -top-6 hidden grid-cols-5 gap-2 opacity-25 sm:grid"
              >
                {Array.from({ length: 20 }).map((_, index) => (
                  <span
                    key={index}
                    className="h-1.5 w-1.5 rounded-full bg-[#4066c9]"
                  />
                ))}
              </div>

              {/* Glow */}

              <div className="pointer-events-none absolute -inset-4 rounded-[38px] bg-gradient-to-br from-[#4066c9]/15 via-transparent to-[#77ce49]/15 blur-2xl" />

              {/* =============================================
                  IMAGE CARD
              ============================================= */}

              <div className="relative overflow-hidden rounded-[28px] border-[5px] border-white bg-[#eef3fd] shadow-[0_25px_65px_rgba(38,59,114,0.16)] sm:rounded-[34px] sm:border-[6px]">

                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src={doctorInfo.image}
                    alt={`${doctorInfo.name}, ${doctorInfo.designation} at Umar Emergency Clinic`}
                    fill
                    priority
                    sizes="(max-width: 768px) 90vw, 460px"
                    className="object-cover object-top transition-transform duration-700 hover:scale-[1.025]"
                  />

                  {/* Bottom Overlay */}

                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-[#172b62]/95 via-[#263b72]/45 to-transparent" />

                  {/* =========================================
                      TOP BADGE
                  ========================================= */}

                  <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full border border-white/60 bg-white/95 px-3 py-1.5 shadow-lg backdrop-blur-md sm:left-5 sm:top-5">
                    <Stethoscope className="h-3.5 w-3.5 text-[#4066c9]" />

                    <span className="text-[9px] font-black uppercase tracking-[0.08em] text-[#3154a5] sm:text-[10px]">
                      Critical Care Specialist
                    </span>
                  </div>

                  {/* =========================================
                      EMERGENCY BADGE
                  ========================================= */}

                  <div className="absolute right-4 top-4 hidden items-center gap-1.5 rounded-full bg-[#e5352a] px-3 py-1.5 shadow-lg min-[400px]:flex sm:right-5 sm:top-5">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
                    </span>

                    <span className="text-[8px] font-black uppercase tracking-[0.08em] text-white">
                      Emergency
                    </span>
                  </div>

                  {/* =========================================
                      DOCTOR DETAILS
                  ========================================= */}

                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                    <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#b9ef9c] sm:text-[10px]">
                      Umar Emergency Clinic
                    </p>

                    <h2 className="mt-1 text-[25px] font-black leading-tight tracking-[-0.03em] text-white sm:text-[30px]">
                      {doctorInfo.name}
                    </h2>

                    <p className="mt-1 text-[11px] font-bold text-white/90 sm:text-[13px]">
                      {doctorInfo.designation}
                    </p>

                    <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 backdrop-blur-md">
                      <GraduationCap className="h-3.5 w-3.5 text-[#a8e37f]" />

                      <span className="text-[9px] font-bold text-white sm:text-[10px]">
                        {doctorInfo.qualification}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* =============================================
                  AVAILABLE CARD
              ============================================= */}

              <div className="absolute -right-2 top-[32%] hidden rounded-2xl border border-white bg-white/95 p-3 shadow-[0_12px_35px_rgba(38,59,114,0.14)] backdrop-blur-xl min-[400px]:block sm:-right-7 sm:p-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e5352a]/10">
                    <Siren className="h-5 w-5 text-[#e5352a]" />
                  </span>

                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e5352a] opacity-40" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#e5352a]" />
                      </span>

                      <p className="text-[8px] font-black uppercase tracking-wider text-[#e5352a]">
                        Available
                      </p>
                    </div>

                    <p className="mt-0.5 text-[11px] font-black text-[#263b72] sm:text-xs">
                      Emergency Care
                    </p>
                  </div>
                </div>
              </div>

              {/* =============================================
                  TRUST CARD
              ============================================= */}

              <div className="absolute -bottom-5 left-3 hidden rounded-2xl border border-white bg-white/95 px-4 py-3 shadow-[0_12px_35px_rgba(38,59,114,0.14)] backdrop-blur-xl sm:-left-6 sm:flex">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#4066c9]/10">
                    <ShieldCheck className="h-5 w-5 text-[#4066c9]" />
                  </span>

                  <div>
                    <p className="text-[9px] font-medium text-[#667085]">
                      Patient Care
                    </p>

                    <p className="text-[11px] font-black text-[#263b72]">
                      Trusted Treatment
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =================================================
              CONTENT
          ================================================= */}

          <div
            className={`transition-all delay-100 duration-1000 ease-out ${
              inView
                ? "translate-x-0 opacity-100"
                : "translate-x-8 opacity-0"
            }`}
          >
            {/* Badge */}

            <div className="inline-flex items-center gap-2 rounded-full border border-[#4066c9]/10 bg-[#4066c9]/[0.06] px-3.5 py-2">
              <Stethoscope className="h-3.5 w-3.5 text-[#4066c9]" />

              <span className="text-[9px] font-black uppercase tracking-[0.14em] text-[#3154a5] sm:text-[10px]">
                Meet Our Doctor
              </span>
            </div>

            {/* Heading */}

            <h2 className="mt-5 text-[30px] font-black leading-[1.08] tracking-[-0.035em] text-[#263b72] sm:text-[38px] lg:text-[44px] xl:text-[48px]">
              Expert Medical &amp;
              <span className="block text-[#4066c9]">
                Critical Care
              </span>
            </h2>

            {/* Doctor */}

            <div className="mt-5">
              <h3 className="text-xl font-black text-[#263b72] sm:text-2xl">
                Dr. Shashi Raman
              </h3>

              <p className="mt-1 text-sm font-extrabold text-[#5cb832] sm:text-base">
                General Physician &amp; Critical Care
              </p>

              <p className="mt-1 text-xs font-semibold text-[#667085] sm:text-sm">
                MBBS, MD, CU
              </p>
            </div>

            {/* Description */}

            <p className="mt-5 max-w-xl text-[13px] font-medium leading-7 text-[#667085] sm:text-[15px]">
              Providing comprehensive medical management and critical care
              support with dedicated attention to every patient. Experienced
              in managing general health concerns as well as patients
              requiring emergency and intensive medical care.
            </p>

            {/* =================================================
                EXPERIENCE CARDS
            ================================================= */}

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {doctorInfo.experience.map((item) => (
                <div
                  key={`${item.title}-${item.description}`}
                  className="group flex min-h-[82px] items-center gap-3 rounded-2xl border border-[#4066c9]/[0.08] bg-white p-3.5 shadow-[0_5px_20px_rgba(38,59,114,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#4066c9]/15 hover:shadow-[0_10px_28px_rgba(38,59,114,0.09)]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4066c9]/[0.07] transition-colors group-hover:bg-[#4066c9]/10">
                    <item.icon
                      className="h-[18px] w-[18px] text-[#4066c9]"
                      aria-hidden="true"
                    />
                  </span>

                  <div>
                    <p className="text-[11px] font-black leading-5 text-[#263b72] sm:text-xs">
                      {item.title}
                    </p>

                    <p className="mt-0.5 text-[10px] font-medium leading-4 text-[#667085] sm:text-[11px]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* =================================================
                EMERGENCY NOTICE
            ================================================= */}

            <div className="mt-5 rounded-2xl border border-[#e5352a]/10 bg-[#fff6f5] p-4">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#e5352a]/10">
                  <HeartPulse className="h-5 w-5 text-[#e5352a]" />
                </span>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e5352a] opacity-40" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#e5352a]" />
                    </span>

                    <p className="text-[11px] font-black text-[#d83228] sm:text-xs">
                      Available for Emergency &amp; Critical Care
                    </p>
                  </div>

                  <p className="mt-1.5 text-[10px] font-medium leading-5 text-[#667085] sm:text-[11px]">
                    Emergency, ICU and ventilator support available for
                    patients requiring urgent medical attention.
                  </p>
                </div>
              </div>
            </div>

            {/* =================================================
                CTA BUTTONS
            ================================================= */}

            <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row">
              {/* WhatsApp */}

              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Book an appointment with Dr. Shashi Raman on WhatsApp"
                className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#5cb832] px-6 text-[12px] font-black text-white shadow-[0_10px_25px_rgba(92,184,50,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#50aa2c] hover:shadow-[0_14px_30px_rgba(92,184,50,0.30)] hover:no-underline sm:text-[13px]"
              >
                <FaWhatsapp className="h-5 w-5" />

                Book Appointment

                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              {/* Call */}

              <a
                href={`tel:${PHONE_NUMBER}`}
                aria-label={`Call Umar Emergency Clinic at ${PHONE_DISPLAY}`}
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl border border-[#4066c9]/15 bg-[#4066c9]/[0.06] px-6 text-[12px] font-black text-[#3154a5] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#4066c9] hover:text-white hover:no-underline sm:text-[13px]"
              >
                <Phone className="h-4 w-4" />

                Call Now
              </a>
            </div>

            {/* =================================================
                TRUST FOOTER
            ================================================= */}

            <div className="mt-7 border-t border-[#4066c9]/10 pt-5">
              <div className="flex flex-wrap gap-x-5 gap-y-3">
                {[
                  "General Medicine",
                  "Critical Care",
                  "ICU Support",
                  "Emergency Care",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#5cb832]" />

                    <span className="text-[10px] font-bold text-[#667085] sm:text-[11px]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 24x7 */}

            <div className="mt-4 inline-flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5cb832] opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#5cb832]" />
              </span>

              <Clock3 className="h-3.5 w-3.5 text-[#5cb832]" />

              <span className="text-[10px] font-extrabold text-[#4b932a] sm:text-[11px]">
                Emergency Support Available 24×7
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutDoctor;