"use client";

import React from "react";
import Image from "next/image";
import {
  Phone,
  Stethoscope,
  GraduationCap,
  ShieldCheck,
  HeartPulse,
  Building2,
  CheckCircle2,
  CalendarCheck2,
  Sparkles,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

/* =========================================================
   TYPES
========================================================= */

type DoctorCardProps = {
  image: string;
  name: string;
  education: string;
  role: string;
  specialization?: string;
  experience?: string[];
  badge?: string;
  featured?: boolean;
  imagePosition?: string;
};

/* =========================================================
   DOCTORS
========================================================= */

const doctors: DoctorCardProps[] = [
  {
    image: "/images/dr-alam.jpg",
    name: "Dr. R. Alam",
    education: "B.A.M.S., EMT (Agra)",
    role: "General Physician",
    specialization: "Stomach, Chest & Gynaecology Specialist",
    badge: "General Medicine",
    featured: true,
    imagePosition: "object-top",
  },

  {
    image: "/images/dr-mishra.jpg",
    name: "Dr. R. N. Mishra",
    education: "B.A.M.S. (Patna)",
    role: "Physician & Surgeon",
    specialization:
      "General Surgery & Comprehensive Patient Care",
    badge: "Physician & Surgeon",
    imagePosition: "object-top",
  },

  {
    image: "/images/dr-shashi-raman.jpg",
    name: "Dr. Shashi Raman",
    education: "MBBS, MD (CU)",
    role: "General Physician & Critical Care",
    specialization:
      "General Medicine, Emergency & Critical Care",
    experience: [
      "Ex-SRRR Hospital, New Delhi",
      "Ex-UMA Hospital, Patna",
    ],
    badge: "Critical Care",
    imagePosition: "object-top",
  },
];

/* =========================================================
   CONTACT
========================================================= */

const PHONE_NUMBER = "+919006884451";

const createWhatsAppLink = (doctorName: string) =>
  `https://wa.me/918873734019?text=${encodeURIComponent(
    `Hello! I would like to book an appointment with ${doctorName} at Umar Emergency Clinic.`
  )}`;

/* =========================================================
   DOCTOR CARD
========================================================= */

const DoctorCard = ({
  image,
  name,
  role,
  specialization,
  education,
  experience,
  badge,
  featured,
  imagePosition = "object-center",
}: DoctorCardProps) => {
  return (
    <article
      className={`
        group relative flex h-full flex-col overflow-hidden
        rounded-[26px] border bg-white
        transition-all duration-500
        hover:-translate-y-1.5
        hover:shadow-[0_25px_60px_rgba(38,59,114,0.14)]
        ${
          featured
            ? "border-[#5cb832]/25 shadow-[0_12px_40px_rgba(92,184,50,0.09)]"
            : "border-[#4066c9]/10 shadow-[0_12px_40px_rgba(38,59,114,0.07)]"
        }
      `}
    >
      {/* =====================================================
          TOP ACCENT
      ===================================================== */}

      <div
        className={`absolute inset-x-0 top-0 z-20 h-[3px] ${
          featured
            ? "bg-gradient-to-r from-[#4066c9] via-[#5cb832] to-[#77ce49]"
            : "bg-gradient-to-r from-[#4066c9] via-[#6685d4] to-[#5cb832]"
        }`}
      />

      {/* =====================================================
          IMAGE
      ===================================================== */}

      <div className="relative aspect-[4/4.15] w-full overflow-hidden bg-[#eef3fd]">
        <Image
          src={image}
          alt={`${name} - ${role} at Umar Emergency Clinic`}
          fill
          sizes="(max-width: 640px) 94vw, (max-width: 1024px) 48vw, 31vw"
          className={`object-cover ${imagePosition} transition-transform duration-700 ease-out group-hover:scale-[1.035]`}
        />

        {/* subtle image overlay */}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#172b62]/55 via-transparent to-transparent" />

        {/* ===================================================
            TOP BADGE
        =================================================== */}

        {badge && (
          <div className="absolute left-3 top-4 z-10 sm:left-4">
            <span
              className={`
                inline-flex items-center gap-1.5 rounded-full
                border border-white/40
                px-3 py-1.5
                text-[8px] font-black uppercase
                tracking-[0.08em]
                text-white shadow-lg backdrop-blur-md
                sm:text-[9px]
                ${
                  featured
                    ? "bg-[#5cb832]/90"
                    : "bg-[#3154a5]/90"
                }
              `}
            >
              <Stethoscope className="h-3 w-3" />

              {badge}
            </span>
          </div>
        )}

        {/* ===================================================
            AVAILABLE BADGE
        =================================================== */}

        <div className="absolute right-3 top-4 z-10 sm:right-4">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/90 px-2.5 py-1.5 text-[8px] font-black uppercase tracking-[0.06em] text-[#3154a5] shadow-lg backdrop-blur-md">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5cb832] opacity-50" />

              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#5cb832]" />
            </span>

            Available
          </span>
        </div>

        {/* ===================================================
            IMAGE BOTTOM NAME
        =================================================== */}

        <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#b9ef9c]">
            Umar Emergency Clinic
          </p>

          <h3 className="mt-1 text-[22px] font-black leading-tight tracking-[-0.025em] text-white sm:text-[24px]">
            {name}
          </h3>
        </div>
      </div>

      {/* =====================================================
          CONTENT
      ===================================================== */}

      <div className="relative flex flex-1 flex-col p-4 sm:p-5">
        {/* Qualification */}

        <div className="flex items-start gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#4066c9]/[0.08]">
            <GraduationCap
              className="h-[18px] w-[18px] text-[#4066c9]"
              aria-hidden="true"
            />
          </span>

          <div className="min-w-0">
            <p className="text-[8px] font-black uppercase tracking-[0.12em] text-[#98a2b3]">
              Qualification
            </p>

            <p className="mt-0.5 text-[12px] font-extrabold leading-5 text-[#263b72] sm:text-[13px]">
              {education}
            </p>
          </div>
        </div>

        {/* ===================================================
            ROLE
        =================================================== */}

        <div className="mt-4 rounded-2xl border border-[#4066c9]/[0.07] bg-[#f8faff] p-3.5">
          <div className="flex items-start gap-2.5">
            <HeartPulse
              className="mt-0.5 h-4 w-4 shrink-0 text-[#5cb832]"
              aria-hidden="true"
            />

            <div>
              <p className="text-[12px] font-black leading-5 text-[#263b72] sm:text-[13px]">
                {role}
              </p>

              {specialization && (
                <p className="mt-1 text-[10px] font-medium leading-[1.65] text-[#667085] sm:text-[11px]">
                  {specialization}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* ===================================================
            EXPERIENCE
        =================================================== */}

        {experience && experience.length > 0 && (
          <div className="mt-4">
            <div className="mb-2 flex items-center gap-1.5">
              <Building2
                className="h-3.5 w-3.5 text-[#4066c9]"
                aria-hidden="true"
              />

              <p className="text-[8px] font-black uppercase tracking-[0.1em] text-[#98a2b3]">
                Previous Experience
              </p>
            </div>

            <div className="space-y-1.5">
              {experience.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2"
                >
                  <CheckCircle2
                    className="mt-[2px] h-3.5 w-3.5 shrink-0 text-[#5cb832]"
                    aria-hidden="true"
                  />

                  <span className="text-[10px] font-semibold leading-5 text-[#5b6472] sm:text-[11px]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Spacer keeps buttons aligned */}

        <div className="flex-1" />

        {/* ===================================================
            DIVIDER
        =================================================== */}

        <div className="my-4 h-px w-full bg-gradient-to-r from-transparent via-[#4066c9]/15 to-transparent" />

        {/* ===================================================
            APPOINTMENT STATUS
        =================================================== */}

        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <CalendarCheck2 className="h-3.5 w-3.5 text-[#5cb832]" />

            <span className="text-[8px] font-extrabold uppercase tracking-[0.07em] text-[#667085]">
              Appointment Available
            </span>
          </div>

          <ShieldCheck className="h-4 w-4 text-[#4066c9]/60" />
        </div>

        {/* ===================================================
            BUTTONS
        =================================================== */}

        <div className="grid grid-cols-[1fr_auto] gap-2.5">
          {/* WhatsApp */}

          <a
            href={createWhatsAppLink(name)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Book an appointment with ${name} on WhatsApp`}
            className="
              group/button
              flex min-h-[46px]
              items-center justify-center gap-2
              rounded-xl
              bg-[#5cb832]
              px-3
              text-[10px] font-black
              text-white
              shadow-[0_8px_20px_rgba(92,184,50,0.2)]
              transition-all duration-300
              hover:-translate-y-0.5
              hover:bg-[#50a92d]
              hover:shadow-[0_12px_25px_rgba(92,184,50,0.28)]
              hover:no-underline
              sm:text-[11px]
            "
          >
            <FaWhatsapp className="h-[17px] w-[17px]" />

            Book Appointment
          </a>

          {/* Call */}

          <a
            href={`tel:${PHONE_NUMBER}`}
            aria-label={`Call to book an appointment with ${name}`}
            className="
              flex h-[46px] w-[46px]
              items-center justify-center
              rounded-xl
              border border-[#4066c9]/15
              bg-[#4066c9]/[0.07]
              text-[#3154a5]
              transition-all duration-300
              hover:-translate-y-0.5
              hover:border-[#4066c9]
              hover:bg-[#4066c9]
              hover:text-white
              hover:no-underline
            "
          >
            <Phone className="h-[17px] w-[17px]" />
          </a>
        </div>
      </div>
    </article>
  );
};

/* =========================================================
   TEAM SECTION
========================================================= */

const Team = () => {
  return (
    <section
      id="team"
      aria-labelledby="doctors-heading"
      className="relative isolate overflow-hidden bg-[#f7f9ff] py-14 sm:py-16 lg:py-20 xl:py-24"
    >
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-b from-[#f4f7ff] via-white to-[#f7f9ff]" />

      {/* Blue Glow */}

      <div className="pointer-events-none absolute -left-40 top-28 -z-10 h-[430px] w-[430px] rounded-full bg-[#4066c9]/[0.06] blur-[110px]" />

      {/* Green Glow */}

      <div className="pointer-events-none absolute -right-40 bottom-20 -z-10 h-[430px] w-[430px] rounded-full bg-[#77ce49]/[0.07] blur-[110px]" />

      {/* Background Grid */}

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
            <Stethoscope
              className="h-3.5 w-3.5 text-[#4066c9]"
              aria-hidden="true"
            />

            <span className="text-[9px] font-black uppercase tracking-[0.16em] text-[#3154a5] sm:text-[10px]">
              Meet Our Doctors
            </span>
          </div>

          {/* Title */}

          <h2
            id="doctors-heading"
            className="mt-4 text-[30px] font-black leading-[1.08] tracking-[-0.035em] text-[#263b72] sm:text-[38px] lg:text-[44px] xl:text-[48px]"
          >
            Experienced Doctors,
            <span className="mt-1 block text-[#4066c9]">
              Compassionate Care
            </span>
          </h2>

          {/* Description */}

          <p className="mx-auto mt-4 max-w-[680px] text-[12px] font-medium leading-6 text-[#667085] sm:text-[14px] sm:leading-7">
            Our medical team provides care across general medicine,
            surgery, women&apos;s health, emergency treatment and critical
            care.
          </p>

          {/* Accent */}

          <div className="mx-auto mt-5 flex items-center justify-center gap-1.5">
            <span className="h-1.5 w-8 rounded-full bg-[#4066c9]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#5cb832]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#5cb832]/40" />
          </div>
        </div>

        {/* ===================================================
            TRUST STRIP
        =================================================== */}

        <div className="mx-auto mb-7 grid max-w-4xl grid-cols-3 overflow-hidden rounded-2xl border border-[#4066c9]/[0.08] bg-white shadow-[0_6px_25px_rgba(38,59,114,0.05)] sm:mb-9">
          <div className="flex flex-col items-center justify-center px-2 py-3 text-center sm:flex-row sm:gap-2 sm:py-3.5">
            <Stethoscope className="h-4 w-4 text-[#4066c9]" />

            <span className="mt-1 text-[8px] font-black text-[#263b72] sm:mt-0 sm:text-[10px]">
              General Medicine
            </span>
          </div>

          <div className="flex flex-col items-center justify-center border-x border-[#4066c9]/[0.07] px-2 py-3 text-center sm:flex-row sm:gap-2 sm:py-3.5">
            <HeartPulse className="h-4 w-4 text-[#5cb832]" />

            <span className="mt-1 text-[8px] font-black text-[#263b72] sm:mt-0 sm:text-[10px]">
              Critical Care
            </span>
          </div>

          <div className="flex flex-col items-center justify-center px-2 py-3 text-center sm:flex-row sm:gap-2 sm:py-3.5">
            <ShieldCheck className="h-4 w-4 text-[#4066c9]" />

            <span className="mt-1 text-[8px] font-black text-[#263b72] sm:mt-0 sm:text-[10px]">
              Surgical Care
            </span>
          </div>
        </div>

        {/* ===================================================
            DOCTORS GRID
        =================================================== */}

        <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-6">
          {doctors.map((doctor) => (
            <DoctorCard
              key={doctor.name}
              {...doctor}
            />
          ))}
        </div>

        {/* ===================================================
            BOTTOM MESSAGE
        =================================================== */}

        <div className="mx-auto mt-8 flex max-w-3xl items-start gap-3 rounded-2xl border border-[#5cb832]/15 bg-[#5cb832]/[0.055] p-4 sm:mt-10 sm:items-center sm:p-5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#5cb832]/10">
            <Sparkles className="h-4 w-4 text-[#5cb832]" />
          </span>

          <div>
            <p className="text-[11px] font-black text-[#263b72] sm:text-[12px]">
              Need help choosing the right doctor?
            </p>

            <p className="mt-1 text-[9px] font-medium leading-5 text-[#667085] sm:text-[10px]">
              Contact Umar Emergency Clinic and our team can help you with
              appointment information based on the medical service you need.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;