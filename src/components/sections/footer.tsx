"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  FaWhatsapp,
  FaFacebookF,
  FaYoutube,
  FaInstagram,
  FaMapMarkerAlt,
} from "react-icons/fa";

import {
  MdDirectionsCar,
  MdDirectionsWalk,
  MdDirectionsTransit,
  MdOutlineDirectionsBike,
} from "react-icons/md";

import {
  Phone,
  Clock3,
  Navigation,
  MapPin,
  HeartPulse,
  Ambulance,
  Siren,
  ArrowUpRight,
  ShieldCheck,
  Stethoscope,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";

/* =========================================================
   HOSPITAL DATA
========================================================= */

const HOSPITAL = {
  name: "Umar Emergency Clinic",
  subtitle: "& Diagnostic Centre",
  address:
    "Jangaliya Mor, Janta Cinema Road, Opposite Raymond Showroom, Gopalganj, Bihar",
  shortAddress: "Jangaliya Mor, Janta Cinema Road, Gopalganj, Bihar",
  phone: "+91 90068 84451",
  phoneHref: "tel:+919006884451",
  whatsapp: "+91 88737 34019",
};

/* =========================================================
   WHATSAPP
========================================================= */

const WHATSAPP_LINK = `https://wa.me/918873734019?text=${encodeURIComponent(
  "Hello! I would like to book an appointment with a doctor at Umar Emergency Clinic."
)}`;

/* =========================================================
   TRAVEL MODES
========================================================= */

const travelModes = [
  {
    id: "driving",
    icon: MdDirectionsCar,
    label: "Car",
  },
  {
    id: "walking",
    icon: MdDirectionsWalk,
    label: "Walk",
  },
  {
    id: "transit",
    icon: MdDirectionsTransit,
    label: "Transit",
  },
  {
    id: "bicycling",
    icon: MdOutlineDirectionsBike,
    label: "Bike",
  },
];

/* =========================================================
   SOCIAL LINKS

   Replace placeholder links with clinic's actual profiles.
========================================================= */

const socialLinks = [
  {
    icon: FaFacebookF,
    label: "Facebook",
    href: "https://facebook.com/",
    hover:
      "hover:border-[#1877F2] hover:bg-[#1877F2] hover:text-white",
  },
  {
    icon: FaInstagram,
    label: "Instagram",
    href: "https://instagram.com/",
    hover:
      "hover:border-[#E1306C] hover:bg-[#E1306C] hover:text-white",
  },
  {
    icon: FaYoutube,
    label: "YouTube",
    href: "https://youtube.com/",
    hover:
      "hover:border-[#FF0000] hover:bg-[#FF0000] hover:text-white",
  },
];

/* =========================================================
   QUICK SERVICES
========================================================= */

const quickServices = [
  "24×7 Emergency",
  "ICU & Ventilator Support",
  "Ventilator Care",
  "Ambulance Service",
];

/* =========================================================
   FOOTER NAVIGATION
========================================================= */

const footerLinks = [
  {
    name: "Home",
    href: "#home",
  },
  {
    name: "About Us",
    href: "#about",
  },
  {
    name: "Services",
    href: "#services",
  },
  {
    name: "Our Doctors",
    href: "#team",
  },
  {
    name: "Contact",
    href: "#contact",
  },
];

/* =========================================================
   FOOTER COMPONENT
========================================================= */

const Footer = () => {
  const [travelMode, setTravelMode] = useState("driving");

  /* =======================================================
     GOOGLE MAPS
  ======================================================= */

  const getGoogleMapsUrl = (mode: string) => {
    const destination = encodeURIComponent(HOSPITAL.address);

    return `https://www.google.com/maps/dir/?api=1&destination=${destination}&travelmode=${mode}`;
  };

  const googleMapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    HOSPITAL.address
  )}&output=embed`;

  /* =======================================================
     SMOOTH SCROLL
  ======================================================= */

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);

    element?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <>
      {/* =====================================================
          LOCATION SECTION
      ===================================================== */}

      <section
        id="contact"
        aria-labelledby="location-heading"
        className="relative isolate overflow-hidden bg-[#f8faff] py-14 sm:py-16 lg:py-20 xl:py-24"
      >
        {/* Background */}

        <div className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-b from-white via-[#f8faff] to-[#f3f7ff]" />

        {/* Blue Glow */}

        <div className="pointer-events-none absolute -left-48 top-32 -z-10 h-[450px] w-[450px] rounded-full bg-[#4066c9]/[0.06] blur-[110px]" />

        {/* Green Glow */}

        <div className="pointer-events-none absolute -right-48 bottom-10 -z-10 h-[450px] w-[450px] rounded-full bg-[#77ce49]/[0.07] blur-[110px]" />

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

        <div className="container relative mx-auto px-3 sm:px-6 lg:px-8">
          {/* =================================================
              SECTION HEADING
          ================================================= */}

          <div className="mx-auto mb-9 max-w-3xl text-center sm:mb-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#4066c9]/10 bg-[#4066c9]/[0.06] px-3.5 py-2 shadow-sm">
              <MapPin
                className="h-3.5 w-3.5 text-[#4066c9]"
                aria-hidden="true"
              />

              <span className="text-[9px] font-black uppercase tracking-[0.16em] text-[#3154a5] sm:text-[10px]">
                Visit Our Clinic
              </span>
            </div>

            <h2
              id="location-heading"
              className="mt-4 text-[30px] font-black leading-[1.08] tracking-[-0.035em] text-[#263b72] sm:text-[38px] lg:text-[44px] xl:text-[48px]"
            >
              Easy to Find.
              <span className="ml-2 text-[#4066c9]">
                Easy to Reach.
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-[680px] text-[12px] font-medium leading-6 text-[#667085] sm:text-[14px] sm:leading-7">
              Visit Umar Emergency Clinic &amp; Diagnostic Centre at Jangaliya
              Mor, Janta Cinema Road, Gopalganj.
            </p>

            <div className="mx-auto mt-5 flex items-center justify-center gap-1.5">
              <span className="h-1.5 w-8 rounded-full bg-[#4066c9]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#5cb832]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#5cb832]/40" />
            </div>
          </div>

          {/* =================================================
              LOCATION CARD
          ================================================= */}

          <div className="mx-auto mb-5 max-w-[1200px] overflow-hidden rounded-[22px] border border-[#4066c9]/[0.08] bg-white shadow-[0_10px_35px_rgba(38,59,114,0.07)]">
            <div className="flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
              {/* Location */}

              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-[#4066c9]/10">
                  <FaMapMarkerAlt
                    className="text-[17px] text-[#4066c9]"
                    aria-hidden="true"
                  />
                </span>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[14px] font-black text-[#263b72] sm:text-[16px]">
                      {HOSPITAL.name}
                    </h3>

                    <span className="inline-flex items-center gap-1 rounded-full bg-[#5cb832]/10 px-2 py-1 text-[7px] font-black uppercase tracking-wide text-[#4d9f29]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#5cb832]" />
                      Open Now
                    </span>
                  </div>

                  <p className="mt-1 max-w-2xl text-[10px] font-medium leading-5 text-[#667085] sm:text-[11px]">
                    {HOSPITAL.address}
                  </p>
                </div>
              </div>

              {/* Buttons */}

              <div className="grid grid-cols-2 gap-2 sm:flex">
                <a
                  href={HOSPITAL.phoneHref}
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#4066c9]/10 bg-[#f4f7ff] px-4 text-[9px] font-black text-[#3154a5] transition-all hover:bg-[#4066c9] hover:text-white hover:no-underline sm:text-[10px]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call Clinic
                </a>

                <a
                  href={getGoogleMapsUrl("driving")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#4066c9] px-4 text-[9px] font-black text-white shadow-[0_7px_18px_rgba(64,102,201,0.2)] transition-all hover:-translate-y-0.5 hover:bg-[#3154a5] hover:no-underline sm:text-[10px]"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  Directions
                </a>
              </div>
            </div>
          </div>

          {/* =================================================
              MAP + INFORMATION
          ================================================= */}

          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-5 lg:grid-cols-[0.68fr_1.32fr] lg:gap-6">
            {/* ===============================================
                LEFT
            =============================================== */}

            <div className="flex flex-col gap-4">
              {/* Emergency Card */}

              <div className="relative overflow-hidden rounded-[24px] bg-[#263b72] p-5 shadow-[0_15px_40px_rgba(38,59,114,0.18)] sm:p-6">
                <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#77ce49]/15 blur-3xl" />

                <div className="pointer-events-none absolute -bottom-20 -left-10 h-40 w-40 rounded-full bg-[#4066c9]/30 blur-3xl" />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-[14px] border border-white/10 bg-white/10">
                      <Siren
                        className="h-5 w-5 text-[#b9ef9c]"
                        aria-hidden="true"
                      />
                    </span>

                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5cb832] px-2.5 py-1.5 text-[8px] font-black uppercase tracking-wide text-white">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60" />

                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
                      </span>

                      24×7 Open
                    </span>
                  </div>

                  <p className="mt-5 text-[9px] font-black uppercase tracking-[0.14em] text-[#b9ef9c]">
                    Emergency Helpline
                  </p>

                  <a
                    href={HOSPITAL.phoneHref}
                    className="mt-1 block text-[23px] font-black tracking-[-0.025em] text-white hover:text-[#b9ef9c] hover:no-underline sm:text-[27px]"
                  >
                    {HOSPITAL.phone}
                  </a>

                  <p className="mt-2 text-[10px] font-medium leading-5 text-white/60">
                    For emergency care, ICU, ventilator and ambulance
                    assistance.
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-2">
                    <a
                      href={HOSPITAL.phoneHref}
                      className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-white text-[10px] font-black text-[#3154a5] transition-transform hover:-translate-y-0.5 hover:no-underline"
                    >
                      <Phone className="h-4 w-4" />
                      Call Now
                    </a>

                    <a
                      href={WHATSAPP_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#5cb832] text-[10px] font-black text-white shadow-[0_7px_18px_rgba(92,184,50,0.2)] transition-transform hover:-translate-y-0.5 hover:no-underline"
                    >
                      <FaWhatsapp className="text-[17px]" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>

              {/* =============================================
                  CHOOSE ROUTE
              ============================================= */}

              <div className="rounded-[24px] border border-[#4066c9]/[0.08] bg-white p-4 shadow-[0_8px_30px_rgba(38,59,114,0.06)] sm:p-5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#4066c9]/[0.08]">
                    <Navigation className="h-4 w-4 text-[#4066c9]" />
                  </span>

                  <div>
                    <h3 className="text-[12px] font-black text-[#263b72] sm:text-[13px]">
                      Choose Your Route
                    </h3>

                    <p className="mt-0.5 text-[8px] font-medium text-[#98a2b3]">
                      Select how you&apos;re travelling
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-4 gap-1.5 sm:gap-2">
                  {travelModes.map((mode) => {
                    const Icon = mode.icon;
                    const active = travelMode === mode.id;

                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setTravelMode(mode.id)}
                        aria-pressed={active}
                        className={`flex min-h-[66px] flex-col items-center justify-center gap-1.5 rounded-xl border text-[8px] font-black transition-all duration-300 sm:text-[9px] ${
                          active
                            ? "border-[#4066c9] bg-[#4066c9] text-white shadow-[0_6px_16px_rgba(64,102,201,0.2)]"
                            : "border-[#4066c9]/[0.07] bg-[#f8faff] text-[#667085] hover:border-[#4066c9]/20 hover:bg-[#eef3fd]"
                        }`}
                      >
                        <Icon
                          size={19}
                          aria-hidden="true"
                        />

                        {mode.label}
                      </button>
                    );
                  })}
                </div>

                <a
                  href={getGoogleMapsUrl(travelMode)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3.5 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#3154a5] text-[10px] font-black text-white shadow-[0_7px_18px_rgba(49,84,165,0.18)] transition-all hover:-translate-y-0.5 hover:bg-[#294b96] hover:no-underline"
                >
                  <Navigation className="h-4 w-4" />

                  Start Navigation

                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* =============================================
                  HOURS
              ============================================= */}

              <div className="rounded-[24px] border border-[#5cb832]/15 bg-[#f8fcf5] p-4 shadow-[0_8px_25px_rgba(92,184,50,0.05)] sm:p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#5cb832]/10">
                    <Clock3 className="h-4 w-4 text-[#5cb832]" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[11px] font-black text-[#263b72] sm:text-[12px]">
                        Clinic Hours
                      </h3>

                      <span className="rounded-full bg-[#5cb832]/10 px-2 py-1 text-[7px] font-black uppercase text-[#4d9f29]">
                        Open
                      </span>
                    </div>

                    <p className="mt-1 text-[9px] font-medium text-[#667085]">
                      OPD &amp; General Ward — All Days
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-2 border-t border-[#5cb832]/10 pt-3">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#5cb832]" />

                  <p className="text-[9px] font-black text-[#4d9f29]">
                    Emergency Services Available 24×7
                  </p>
                </div>
              </div>
            </div>

            {/* ===============================================
                GOOGLE MAP
            =============================================== */}

            <div className="relative min-h-[430px] overflow-hidden rounded-[26px] border-[4px] border-white bg-[#eef3fd] shadow-[0_20px_55px_rgba(38,59,114,0.14)] sm:min-h-[540px] lg:min-h-[680px]">
              <iframe
                src={googleMapsEmbedUrl}
                title="Umar Emergency Clinic location on Google Maps"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full"
              />

              {/* Map Badge */}

              <div className="pointer-events-none absolute left-3 right-3 top-3 sm:left-4 sm:right-auto sm:top-4">
                <div className="flex items-center gap-3 rounded-[15px] border border-white/80 bg-white/95 p-2.5 pr-4 shadow-[0_8px_25px_rgba(38,59,114,0.15)] backdrop-blur-xl">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#4066c9]/10">
                    <MapPin className="h-4 w-4 text-[#4066c9]" />
                  </span>

                  <div>
                    <p className="text-[10px] font-black text-[#263b72] sm:text-[11px]">
                      Umar Emergency Clinic
                    </p>

                    <p className="mt-0.5 text-[7px] font-bold text-[#5cb832] sm:text-[8px]">
                      Gopalganj, Bihar
                    </p>
                  </div>
                </div>
              </div>

              {/* Map Navigation */}

              <a
                href={getGoogleMapsUrl(travelMode)}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#4066c9] text-white shadow-[0_8px_25px_rgba(38,59,114,0.25)] transition-transform hover:scale-105 hover:no-underline sm:bottom-4 sm:right-4"
                aria-label="Open directions in Google Maps"
              >
                <Navigation className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer className="relative overflow-hidden bg-[#213b78] text-white">
        {/* Background Gradient */}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#263b72] via-[#294b96] to-[#1d3978]" />

        {/* Glow */}

        <div className="pointer-events-none absolute -left-40 -top-40 h-[400px] w-[400px] rounded-full bg-[#4066c9]/20 blur-[100px]" />

        <div className="pointer-events-none absolute -bottom-48 right-0 h-[400px] w-[400px] rounded-full bg-[#77ce49]/10 blur-[100px]" />

        {/* ===================================================
            EMERGENCY STRIP
        =================================================== */}

        <div className="relative border-b border-white/[0.08]">
          <div className="container mx-auto px-3 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-[#5cb832]">
                  <HeartPulse className="h-5 w-5 text-white" />

                  <span className="absolute -right-1 -top-1 flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#77ce49] opacity-60" />
                    <span className="relative h-3 w-3 rounded-full border-2 border-[#263b72] bg-[#77ce49]" />
                  </span>
                </span>

                <div>
                  <p className="text-[8px] font-black uppercase tracking-[0.15em] text-[#b9ef9c]">
                    Medical Emergency?
                  </p>

                  <h3 className="mt-0.5 text-[14px] font-black text-white sm:text-[16px]">
                    We&apos;re available 24 hours a day.
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 sm:flex">
                <a
                  href={HOSPITAL.phoneHref}
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-white px-4 text-[9px] font-black text-[#3154a5] transition-transform hover:-translate-y-0.5 hover:no-underline sm:px-5 sm:text-[10px]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call Now
                </a>

                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#5cb832] px-4 text-[9px] font-black text-white transition-transform hover:-translate-y-0.5 hover:no-underline sm:px-5 sm:text-[10px]"
                >
                  <FaWhatsapp className="text-[16px]" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ===================================================
            MAIN FOOTER
        =================================================== */}

        <div className="container relative mx-auto px-3 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
          <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-[1.35fr_.8fr_1fr_1fr] lg:gap-8">
            {/* ===============================================
                BRAND
            =============================================== */}

            <div>
              <div className="flex items-center gap-3">
                {/* Logo */}

                <div className="relative shrink-0">
                  <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-[#4066c9] via-[#77ce49] to-white/30 opacity-50 blur-sm" />

                  <Image
                    src="/images/umar-logo.jpg"
                    alt="Umar Emergency Clinic Logo"
                    width={70}
                    height={70}
                    className="relative h-[62px] w-[62px] rounded-full bg-white object-contain p-0.5 shadow-xl ring-2 ring-white/80"
                  />
                </div>

                <div>
                  <h3 className="text-[17px] font-black leading-tight tracking-[-0.02em] text-white sm:text-[19px]">
                    Umar Emergency Clinic
                  </h3>

                  <p className="mt-1 text-[9px] font-bold tracking-wide text-[#b9ef9c]">
                    &amp; Diagnostic Centre, Gopalganj
                  </p>
                </div>
              </div>

              <p className="mt-5 max-w-[330px] text-[10px] font-medium leading-[1.8] text-white/60 sm:text-[11px]">
                Comprehensive medical care with 24×7 emergency, ICU,
                NICU, ventilator, ambulance, surgery and diagnostic
                services.
              </p>

              {/* Trust */}

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1.5 text-[7px] font-black text-white/80">
                  <ShieldCheck className="h-3 w-3 text-[#b9ef9c]" />
                  Patient Care
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1.5 text-[7px] font-black text-white/80">
                  <Clock3 className="h-3 w-3 text-[#b9ef9c]" />
                  24×7 Emergency
                </span>
              </div>

              {/* Social */}

              <div className="mt-5 flex gap-2">
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-9 w-9 items-center justify-center rounded-[10px] border border-[#5cb832]/30 bg-[#5cb832] text-white transition-all hover:-translate-y-1 hover:no-underline"
                >
                  <FaWhatsapp size={16} />
                </a>

                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className={`flex h-9 w-9 items-center justify-center rounded-[10px] border border-white/10 bg-white/[0.07] text-white transition-all hover:-translate-y-1 hover:no-underline ${social.hover}`}
                    >
                      <Icon size={14} />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* ===============================================
                QUICK LINKS
            =============================================== */}

            <div>
              <h3 className="text-[12px] font-black text-white">
                Quick Links
              </h3>

              <div className="mt-2 h-[2px] w-8 rounded-full bg-[#5cb832]" />

              <ul className="mt-5 space-y-3">
                {footerLinks.map((link) => (
                  <li key={link.name}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(link.href)}
                      className="group flex items-center gap-2 text-[10px] font-semibold text-white/60 transition-colors hover:text-white"
                    >
                      <span className="h-1 w-1 rounded-full bg-[#5cb832] transition-all group-hover:w-2" />

                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* ===============================================
                SERVICES
            =============================================== */}

            <div>
              <h3 className="text-[12px] font-black text-white">
                Our Services
              </h3>

              <div className="mt-2 h-[2px] w-8 rounded-full bg-[#5cb832]" />

              <ul className="mt-5 space-y-3">
                {quickServices.map((service) => (
                  <li
                    key={service}
                    className="flex items-center gap-2 text-[10px] font-semibold text-white/60"
                  >
                    <CheckCircle2 className="h-3 w-3 shrink-0 text-[#5cb832]" />

                    {service}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.05] p-3">
                <Ambulance className="h-4 w-4 shrink-0 text-[#b9ef9c]" />

                <div>
                  <p className="text-[8px] font-black text-white">
                    Ambulance
                  </p>

                  <p className="mt-0.5 text-[7px] font-semibold text-[#b9ef9c]">
                    Available 24×7
                  </p>
                </div>
              </div>
            </div>

            {/* ===============================================
                CONTACT
            =============================================== */}

            <div>
              <h3 className="text-[12px] font-black text-white">
                Contact Us
              </h3>

              <div className="mt-2 h-[2px] w-8 rounded-full bg-[#5cb832]" />

              <div className="mt-5 space-y-4">
                {/* Phone */}

                <a
                  href={HOSPITAL.phoneHref}
                  className="group flex items-start gap-2.5 hover:no-underline"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-white/[0.07]">
                    <Phone className="h-3.5 w-3.5 text-[#b9ef9c]" />
                  </span>

                  <div>
                    <p className="text-[7px] font-black uppercase tracking-wide text-white/40">
                      Call Us
                    </p>

                    <p className="mt-1 text-[10px] font-bold text-white/80 transition-colors group-hover:text-white">
                      {HOSPITAL.phone}
                    </p>
                  </div>
                </a>

                {/* WhatsApp */}

                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-2.5 hover:no-underline"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[#5cb832]/15">
                    <FaWhatsapp className="text-[15px] text-[#b9ef9c]" />
                  </span>

                  <div>
                    <p className="text-[7px] font-black uppercase tracking-wide text-white/40">
                      WhatsApp
                    </p>

                    <p className="mt-1 text-[10px] font-bold text-white/80 transition-colors group-hover:text-white">
                      {HOSPITAL.whatsapp}
                    </p>
                  </div>
                </a>

                {/* Address */}

                <div className="flex items-start gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-white/[0.07]">
                    <MapPin className="h-3.5 w-3.5 text-[#b9ef9c]" />
                  </span>

                  <div>
                    <p className="text-[7px] font-black uppercase tracking-wide text-white/40">
                      Visit Us
                    </p>

                    <p className="mt-1 max-w-[200px] text-[9px] font-semibold leading-[1.65] text-white/70">
                      {HOSPITAL.shortAddress}
                    </p>
                  </div>
                </div>

                {/* Directions */}

                <a
                  href={getGoogleMapsUrl("driving")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[9px] font-black text-[#b9ef9c] transition-colors hover:text-white hover:no-underline"
                >
                  Get Directions

                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ===================================================
            BOTTOM BAR
        =================================================== */}

        <div className="relative border-t border-white/[0.07] bg-[#192f66]/60">
          <div className="container mx-auto px-3 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-between gap-3 py-4 text-center sm:flex-row sm:text-left">
              <p className="text-[8px] font-medium text-white/40 sm:text-[9px]">
                © {new Date().getFullYear()} Umar Emergency Clinic. All Rights
                Reserved.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
                <p className="text-[8px] font-medium text-white/40 sm:text-[9px]">
                  Developed by{" "}
                  <a
                    href="https://www.softwebtechsolution.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#b9ef9c] transition-colors hover:text-white hover:no-underline"
                  >
                    Soft Webtechs Solutions Pvt. Ltd.
                  </a>
                </p>

                <span className="hidden h-3 w-px bg-white/10 sm:block" />

                <Link
                  href="/admin/login"
                  className="text-[8px] font-medium text-white/30 transition-colors hover:text-white/60 hover:no-underline"
                >
                  Staff Login
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;