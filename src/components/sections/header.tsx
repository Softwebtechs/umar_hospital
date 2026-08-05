"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  Menu,
  X,
  Phone,
  Siren,
  ChevronRight,
  MapPin,
  Clock3,
  Stethoscope,
  HeartPulse,
  Mail,
} from "lucide-react";

import { FaWhatsapp } from "react-icons/fa";

/* =========================================================
   NAVIGATION
========================================================= */

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Doctors", href: "#team" },
  { name: "Contact", href: "#contact" },
];

/* =========================================================
   CONTACT DETAILS
========================================================= */

const PHONE_NUMBER = "+919006884451";
const PHONE_DISPLAY = "+91 90068 84451";

const WHATSAPP_NUMBER = "918873734019";
const WHATSAPP_DISPLAY = "+91 88737 34019";

const EMAIL = "umaremergencyclinic@gmail.com";

const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hello! I would like to book an appointment with a doctor at Umar Emergency Clinic."
)}`;

const EMAIL_LINK = `mailto:${EMAIL}?subject=${encodeURIComponent(
  "Enquiry - Umar Emergency Clinic"
)}`;

/* =========================================================
   HEADER
========================================================= */

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  /* =======================================================
     BODY SCROLL LOCK
  ======================================================= */

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  /* =======================================================
     SCROLL + ACTIVE SECTION
  ======================================================= */

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);

      let currentSection = "home";

      navItems.forEach((item) => {
        const id = item.href.replace("#", "");
        const element = document.getElementById(id);

        if (!element) return;

        const rect = element.getBoundingClientRect();

        if (rect.top <= 190) {
          currentSection = id;
        }
      });

      setActiveSection(currentSection);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* =======================================================
     ESC + RESIZE
  ======================================================= */

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-[99] w-full">
        {/* ===================================================
            EMERGENCY TOP BAR
        =================================================== */}

        <div className="relative overflow-hidden border-b border-[#4066c9]/10 bg-white">
          {/* Background decoration */}

          <div className="pointer-events-none absolute -left-12 top-0 h-24 w-24 rounded-full bg-[#4066c9]/10 blur-3xl" />

          <div className="pointer-events-none absolute -right-12 bottom-0 h-24 w-24 rounded-full bg-[#5cb832]/10 blur-3xl" />

          <div className="container relative mx-auto px-3 sm:px-6 lg:px-8">
            {/* ===============================================
                MOBILE TOP BAR
            =============================================== */}

            <div className="py-2 sm:hidden">
              {/* Primary Row */}

              <div className="flex items-center justify-between gap-2">
                {/* Emergency */}

                <div className="flex min-w-0 items-center gap-2">
                  <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#4066c9]/10 bg-[#4066c9]/5">
                    {/* Live indicator */}

                    <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5cb832] opacity-40" />

                      <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-white bg-[#5cb832]" />
                    </span>

                    <Siren
                      className="h-[17px] w-[17px] text-[#e5352a]"
                      aria-hidden="true"
                    />
                  </span>

                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-black uppercase leading-none tracking-[0.03em] text-[#263b72] min-[360px]:text-[11px]">
                        Emergency Care
                      </span>

                      <span className="rounded-full bg-[#e5352a] px-1.5 py-[3px] text-[7px] font-black leading-none text-white shadow-sm min-[360px]:text-[8px]">
                        24×7
                      </span>
                    </div>

                    <p className="mt-1.5 truncate text-[8px] font-bold leading-none text-[#667085] min-[360px]:text-[9px]">
                      ICU · Ventilator · Ambulance
                    </p>
                  </div>
                </div>

                {/* Quick Actions */}

                <div className="flex shrink-0 items-center gap-1.5">
                  <a
                    href={`tel:${PHONE_NUMBER}`}
                    aria-label="Call Umar Emergency Clinic"
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#4066c9] text-white shadow-[0_5px_14px_rgba(64,102,201,0.25)] transition-all active:scale-90 hover:no-underline"
                  >
                    <Phone className="h-4 w-4" />
                  </a>

                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp Umar Emergency Clinic"
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#5cb832] text-white shadow-[0_5px_14px_rgba(92,184,50,0.25)] transition-all active:scale-90 hover:no-underline"
                  >
                    <FaWhatsapp className="h-[18px] w-[18px]" />
                  </a>
                </div>
              </div>

              {/* Secondary Row */}

              <div className="mt-2 flex items-center justify-between rounded-xl border border-[#4066c9]/10 bg-gradient-to-r from-[#f3f7ff] via-[#f8faff] to-[#f3faef] px-3 py-1.5">
                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="flex min-w-0 items-center gap-1.5 text-[#263b72] hover:no-underline"
                >
                  <Phone className="h-3 w-3 shrink-0 text-[#4066c9]" />

                  <span className="truncate text-[9px] font-extrabold">
                    {PHONE_DISPLAY}
                  </span>
                </a>

                <span className="mx-2 h-3 w-px bg-[#263b72]/15" />

                <div className="flex shrink-0 items-center gap-1.5">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5cb832] opacity-60" />

                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#5cb832]" />
                  </span>

                  <span className="text-[8px] font-black uppercase tracking-[0.05em] text-[#4b932a]">
                    Open Now
                  </span>
                </div>
              </div>
            </div>

            {/* ===============================================
                TABLET + DESKTOP TOP BAR
            =============================================== */}

            <div className="hidden min-h-[42px] items-center justify-between gap-4 sm:flex">
              {/* Emergency Services */}

              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-[#e5352a] px-2.5 py-1 shadow-[0_3px_10px_rgba(229,53,42,0.18)]">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60" />

                    <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                  </span>

                  <span className="text-[10px] font-black text-white lg:text-[11px]">
                    24×7
                  </span>
                </span>

                <div className="flex items-center gap-2">
                  <Siren
                    className="h-3.5 w-3.5 shrink-0 text-[#e5352a]"
                    aria-hidden="true"
                  />

                  <p className="whitespace-nowrap text-[10px] font-extrabold tracking-[0.025em] text-[#263b72] md:text-[11px] lg:text-xs">
                    EMERGENCY

                    <span className="mx-1.5 text-[#5cb832]">•</span>

                    ICU

                    <span className="mx-1.5 text-[#5cb832]">•</span>

                    VENTILATOR

                    <span className="mx-1.5 text-[#5cb832]">•</span>

                    AMBULANCE
                  </p>
                </div>
              </div>

              {/* Contact */}

              <div className="flex shrink-0 items-center gap-1 xl:gap-2">
                {/* Phone */}

                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="group flex items-center gap-1.5 rounded-full px-2 py-1 text-[#263b72] transition-all duration-300 hover:bg-[#4066c9]/5 hover:text-[#4066c9] hover:no-underline"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#4066c9]/10 transition-colors group-hover:bg-[#4066c9]">
                    <Phone className="h-3 w-3 text-[#4066c9] transition-colors group-hover:text-white" />
                  </span>

                  <span className="text-[10px] font-extrabold md:text-[11px]">
                    {PHONE_DISPLAY}
                  </span>
                </a>

                <span className="hidden h-4 w-px bg-[#263b72]/15 md:block" />

                {/* WhatsApp */}

                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group hidden items-center gap-1.5 rounded-full px-2 py-1 text-[#263b72] transition-all duration-300 hover:bg-[#5cb832]/5 hover:text-[#4b932a] hover:no-underline md:flex"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#5cb832]/10 transition-colors group-hover:bg-[#5cb832]">
                    <FaWhatsapp className="h-3.5 w-3.5 text-[#5cb832] transition-colors group-hover:text-white" />
                  </span>

                  <span className="text-[10px] font-extrabold lg:text-[11px]">
                    {WHATSAPP_DISPLAY}
                  </span>
                </a>

                {/* Email — XL desktop */}

                <span className="hidden h-4 w-px bg-[#263b72]/15 xl:block" />

                <a
                  href={EMAIL_LINK}
                  aria-label={`Email ${EMAIL}`}
                  className="group hidden items-center gap-1.5 rounded-full px-2 py-1 text-[#263b72] transition-all duration-300 hover:bg-[#4066c9]/5 hover:text-[#4066c9] hover:no-underline xl:flex"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#4066c9]/10 transition-colors group-hover:bg-[#4066c9]">
                    <Mail className="h-3.5 w-3.5 text-[#4066c9] transition-colors group-hover:text-white" />
                  </span>

                  <span className="text-[10px] font-extrabold">
                    {EMAIL}
                  </span>
                </a>

                <span className="hidden h-4 w-px bg-[#263b72]/15 lg:block" />

                {/* Open */}

                <div className="hidden items-center gap-1.5 rounded-full bg-[#5cb832]/10 px-2.5 py-1.5 lg:flex">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5cb832] opacity-60" />

                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#5cb832]" />
                  </span>

                  <span className="text-[8px] font-black uppercase tracking-[0.07em] text-[#4b932a] xl:text-[9px]">
                    Open Now
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ===================================================
            MAIN NAVBAR
        =================================================== */}

        <div
          className={`relative border-b border-[#4066c9]/5 transition-all duration-300 ${
            scrolled
              ? "bg-white/95 shadow-[0_8px_30px_rgba(38,59,114,0.10)] backdrop-blur-xl"
              : "bg-white shadow-[0_3px_16px_rgba(38,59,114,0.05)]"
          }`}
        >
          {/* Background Glows */}

          <div className="pointer-events-none absolute left-1/4 top-0 h-full w-32 bg-[#4066c9]/[0.02] blur-2xl" />

          <div className="pointer-events-none absolute right-1/4 top-0 h-full w-32 bg-[#5cb832]/[0.025] blur-2xl" />

          <div className="container relative mx-auto px-3 sm:px-6 lg:px-8">
            <div
              className={`flex items-center justify-between gap-2.5 transition-all duration-300 ${
                scrolled
                  ? "h-[68px] sm:h-[72px] lg:h-[74px]"
                  : "h-[72px] sm:h-[78px] lg:h-[82px]"
              }`}
            >
              {/* =============================================
                  LOGO + BRAND
              ============================================= */}

              <Link
                href="/"
                aria-label="Umar Emergency Clinic Home"
                className="group flex min-w-0 items-center gap-2.5 hover:no-underline sm:gap-3"
              >
                {/* Logo */}

                <div className="relative shrink-0">
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-[#4066c9]/15 via-[#77ce49]/10 to-[#5cb832]/15 blur-md" />

                  <div
                    className={`relative flex items-center justify-center overflow-hidden rounded-2xl border border-[#4066c9]/10 bg-white shadow-[0_5px_18px_rgba(47,86,181,0.14)] transition-all duration-300 ${
                      scrolled
                        ? "h-[52px] w-[52px] sm:h-[56px] sm:w-[56px]"
                        : "h-[56px] w-[56px] sm:h-[62px] sm:w-[62px]"
                    }`}
                  >
                    <Image
                      src="/images/umar-logo.jpg"
                      alt="Umar Emergency Clinic Logo"
                      width={80}
                      height={80}
                      priority
                      className="h-full w-full object-contain p-[2px]"
                    />
                  </div>

                  <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-white bg-[#5cb832] shadow-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  </span>
                </div>

                {/* Brand */}

                <div className="min-w-0">
                  <span className="block truncate text-[14px] font-black leading-[1.1] tracking-[-0.025em] text-[#263b72] min-[360px]:text-[15px] min-[390px]:text-[16px] sm:text-xl lg:text-[22px]">
                    Umar Emergency{" "}
                    <span className="text-[#4066c9]">Clinic</span>
                  </span>

                  <div className="mt-1 flex min-w-0 items-center gap-1">
                    <MapPin className="hidden h-3 w-3 shrink-0 text-[#5cb832] min-[360px]:block" />

                    <span className="block truncate text-[8px] font-semibold tracking-[0.015em] text-[#667085] min-[360px]:text-[8.5px] min-[390px]:text-[9px] sm:text-[11px] lg:text-xs">
                      &amp; Diagnostic Centre, Gopalganj
                    </span>
                  </div>
                </div>
              </Link>

              {/* =============================================
                  DESKTOP NAVIGATION
              ============================================= */}

              <div className="hidden items-center gap-3 lg:flex xl:gap-5">
                <nav aria-label="Main navigation">
                  <ul className="flex items-center gap-0.5">
                    {navItems.map((item) => {
                      const id = item.href.replace("#", "");
                      const isActive = activeSection === id;

                      return (
                        <li key={item.name}>
                          <Link
                            href={item.href}
                            className={`group relative flex min-h-[42px] items-center rounded-xl px-3.5 text-[14px] font-bold transition-all duration-300 hover:no-underline xl:px-4 xl:text-[15px] ${
                              isActive
                                ? "bg-[#4066c9]/[0.07] text-[#2f56b5]"
                                : "text-[#344054] hover:bg-[#4066c9]/[0.05] hover:text-[#2f56b5]"
                            }`}
                          >
                            {item.name}

                            <span
                              className={`absolute bottom-1.5 left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#4066c9] to-[#5cb832] transition-all duration-300 ${
                                isActive
                                  ? "w-5 opacity-100"
                                  : "w-0 opacity-0 group-hover:w-5 group-hover:opacity-100"
                              }`}
                            />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </nav>

                {/* Appointment */}

                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#5cb832] px-5 text-sm font-extrabold text-white shadow-[0_8px_22px_rgba(92,184,50,0.27)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#50aa2c] hover:shadow-[0_12px_28px_rgba(92,184,50,0.32)] hover:no-underline xl:px-6"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                  <FaWhatsapp className="relative h-[18px] w-[18px]" />

                  <span className="relative">Get Appointment</span>
                </a>
              </div>

              {/* =============================================
                  MOBILE ACTIONS
              ============================================= */}

              <div className="flex shrink-0 items-center gap-1.5 lg:hidden">
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Book appointment on WhatsApp"
                  className="hidden h-10 w-10 items-center justify-center rounded-xl border border-[#5cb832]/20 bg-[#5cb832]/10 text-[#55ad30] shadow-[0_3px_10px_rgba(92,184,50,0.12)] transition-all active:scale-90 min-[390px]:flex"
                >
                  <FaWhatsapp className="h-[19px] w-[19px]" />
                </a>

                <button
                  type="button"
                  aria-label="Open main menu"
                  aria-expanded={mobileMenuOpen}
                  aria-controls="mobile-navigation"
                  onClick={() => setMobileMenuOpen(true)}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#4066c9]/10 bg-[#4066c9]/[0.07] text-[#2f56b5] shadow-[0_3px_10px_rgba(64,102,201,0.10)] transition-all active:scale-90"
                >
                  <Menu className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Brand Line */}

          <div className="h-[3px] w-full bg-gradient-to-r from-[#4066c9] via-[#5cb832] to-[#4066c9]" />
        </div>
      </header>

      {/* =====================================================
          MOBILE DRAWER
      ===================================================== */}

      <div
        className={`fixed inset-0 z-[150] lg:hidden ${
          mobileMenuOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {/* Overlay */}

        <div
          aria-hidden="true"
          onClick={closeMobileMenu}
          className={`absolute inset-0 bg-[#101828]/55 backdrop-blur-[5px] transition-opacity duration-300 ${
            mobileMenuOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* ===================================================
            DRAWER
        =================================================== */}

        <aside
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className={`absolute right-0 top-0 flex h-full w-[90%] max-w-[390px] flex-col overflow-hidden bg-[#f8faff] shadow-[-20px_0_60px_rgba(18,38,80,0.25)] transition-transform duration-500 ease-out ${
            mobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* ===============================================
              DRAWER HEADER
          =============================================== */}

          <div className="relative shrink-0 overflow-hidden bg-white px-4 pb-4 pt-4">
            <div className="pointer-events-none absolute -right-16 -top-16 h-36 w-36 rounded-full bg-[#4066c9]/10 blur-3xl" />

            <div className="pointer-events-none absolute -left-10 bottom-0 h-24 w-24 rounded-full bg-[#5cb832]/10 blur-3xl" />

            <div className="relative flex items-center justify-between gap-3">
              {/* Drawer Brand */}

              <Link
                href="/"
                onClick={closeMobileMenu}
                className="flex min-w-0 items-center gap-2.5 hover:no-underline"
              >
                {/* Logo */}

                <div className="relative shrink-0">
                  <div className="absolute -inset-1 rounded-xl bg-gradient-to-br from-[#4066c9]/15 to-[#5cb832]/15 blur-sm" />

                  <div className="relative flex h-[54px] w-[54px] items-center justify-center overflow-hidden rounded-xl border border-[#4066c9]/10 bg-white shadow-md">
                    <Image
                      src="/images/umar-logo.jpg"
                      alt="Umar Emergency Clinic Logo"
                      width={70}
                      height={70}
                      className="h-full w-full object-contain p-[2px]"
                    />
                  </div>

                  <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-white bg-[#5cb832]" />
                </div>

                <div className="min-w-0">
                  <p className="truncate text-[15px] font-black leading-tight text-[#263b72]">
                    Umar Emergency{" "}
                    <span className="text-[#4066c9]">Clinic</span>
                  </p>

                  <p className="mt-1 truncate text-[8.5px] font-semibold text-[#667085]">
                    &amp; Diagnostic Centre, Gopalganj
                  </p>
                </div>
              </Link>

              {/* Close */}

              <button
                type="button"
                onClick={closeMobileMenu}
                aria-label="Close main menu"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#4066c9]/10 bg-[#f4f7ff] text-[#475467] transition-all active:scale-90"
              >
                <X className="h-[18px] w-[18px]" />
              </button>
            </div>

            {/* Emergency Status */}

            <div className="relative mt-4 overflow-hidden rounded-xl bg-[#263b72] px-3.5 py-3">
              <div className="pointer-events-none absolute -right-8 -top-8 h-20 w-20 rounded-full bg-[#5cb832]/15 blur-2xl" />

              <div className="relative flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e5352a]">
                    <Siren className="h-4 w-4 text-white" />
                  </span>

                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="text-[10px] font-black text-white">
                        Emergency Care
                      </p>

                      <span className="rounded-full bg-[#5cb832] px-1.5 py-0.5 text-[7px] font-black text-white">
                        24×7
                      </span>
                    </div>

                    <p className="mt-1 text-[8px] font-semibold text-white/65">
                      ICU · Ventilator · Ambulance
                    </p>
                  </div>
                </div>

                <Clock3 className="h-3 w-3 text-white/60" />
              </div>

              {/* Services */}

              <div className="relative mt-3 grid grid-cols-3 gap-1.5">
                {["ICU", "Ventilator", "Ambulance"].map((service) => (
                  <span
                    key={service}
                    className="flex min-h-[30px] items-center justify-center rounded-lg border border-white/10 bg-white/[0.08] px-1 text-center text-[8px] font-bold text-white/90"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Gradient Divider */}

          <div className="h-[3px] shrink-0 bg-gradient-to-r from-[#4066c9] via-[#77ce49] to-[#5cb832]" />

          {/* ===============================================
              SCROLLABLE CONTENT
          =============================================== */}

          <div className="flex-1 overflow-y-auto px-4 py-5">
            {/* Menu */}

            <p className="mb-3 px-1 text-[9px] font-black uppercase tracking-[0.18em] text-[#98a2b3]">
              Main Menu
            </p>

            <nav>
              <div className="space-y-1.5">
                {navItems.map((item, index) => {
                  const id = item.href.replace("#", "");
                  const isActive = activeSection === id;

                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={closeMobileMenu}
                      className={`group flex items-center justify-between rounded-xl border px-3.5 py-3 transition-all duration-200 hover:no-underline ${
                        isActive
                          ? "border-[#4066c9] bg-[#4066c9] text-white shadow-[0_7px_18px_rgba(64,102,201,0.22)]"
                          : "border-[#4066c9]/[0.06] bg-white text-[#344054] shadow-[0_2px_8px_rgba(32,57,112,0.04)]"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-lg text-[10px] font-black ${
                            isActive
                              ? "bg-white/15 text-white"
                              : "bg-[#4066c9]/[0.07] text-[#4066c9]"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="text-[14px] font-extrabold">
                          {item.name}
                        </span>
                      </div>

                      <ChevronRight
                        className={`h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 ${
                          isActive ? "text-white" : "text-[#98a2b3]"
                        }`}
                      />
                    </Link>
                  );
                })}
              </div>
            </nav>

            {/* =============================================
                CONTACT DETAILS
            ============================================= */}

            <p className="mb-3 mt-6 px-1 text-[9px] font-black uppercase tracking-[0.18em] text-[#98a2b3]">
              Quick Contact
            </p>

            <div className="space-y-2.5">
              {/* Phone */}

              <a
                href={`tel:${PHONE_NUMBER}`}
                className="group flex items-center gap-3 rounded-xl border border-[#4066c9]/10 bg-white p-3 shadow-sm transition-all hover:border-[#4066c9]/20 hover:bg-[#f8faff] hover:no-underline"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#4066c9]/10">
                  <Phone className="h-4 w-4 text-[#4066c9]" />
                </span>

                <div className="min-w-0">
                  <p className="text-[10px] font-black text-[#344054]">
                    Call Us
                  </p>

                  <p className="mt-0.5 text-[9px] font-semibold text-[#667085]">
                    {PHONE_DISPLAY}
                  </p>
                </div>

                <ChevronRight className="ml-auto h-4 w-4 shrink-0 text-[#98a2b3]" />
              </a>

              {/* WhatsApp */}

              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-xl border border-[#5cb832]/10 bg-white p-3 shadow-sm transition-all hover:border-[#5cb832]/20 hover:bg-[#f8fcf5] hover:no-underline"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#5cb832]/10">
                  <FaWhatsapp className="h-[18px] w-[18px] text-[#5cb832]" />
                </span>

                <div className="min-w-0">
                  <p className="text-[10px] font-black text-[#344054]">
                    WhatsApp
                  </p>

                  <p className="mt-0.5 text-[9px] font-semibold text-[#667085]">
                    {WHATSAPP_DISPLAY}
                  </p>
                </div>

                <ChevronRight className="ml-auto h-4 w-4 shrink-0 text-[#98a2b3]" />
              </a>

              {/* Email */}

              <a
                href={EMAIL_LINK}
                className="group flex items-center gap-3 rounded-xl border border-[#4066c9]/10 bg-white p-3 shadow-sm transition-all hover:border-[#4066c9]/20 hover:bg-[#f8faff] hover:no-underline"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#4066c9]/10">
                  <Mail className="h-4 w-4 text-[#4066c9]" />
                </span>

                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-black text-[#344054]">
                    Email Us
                  </p>

                  <p className="mt-0.5 truncate text-[8.5px] font-semibold text-[#667085]">
                    {EMAIL}
                  </p>
                </div>

                <ChevronRight className="h-4 w-4 shrink-0 text-[#98a2b3]" />
              </a>

              {/* Location */}

              <div className="flex items-center gap-3 rounded-xl border border-[#4066c9]/10 bg-white p-3 shadow-sm">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#4066c9]/10">
                  <MapPin className="h-4 w-4 text-[#4066c9]" />
                </span>

                <div className="min-w-0">
                  <p className="text-[10px] font-black text-[#344054]">
                    Umar Emergency Clinic
                  </p>

                  <p className="mt-0.5 text-[8px] font-semibold leading-relaxed text-[#98a2b3]">
                    Jangaliya Mor, Janta Cinema Road
                    <br />
                    Gopalganj, Bihar
                  </p>
                </div>
              </div>
            </div>

            {/* =============================================
                TRUST INFO
            ============================================= */}

            <div className="mt-5 grid grid-cols-2 gap-2">
              <div className="rounded-xl border border-[#4066c9]/10 bg-[#f3f7ff] p-3 text-center">
                <Stethoscope className="mx-auto h-4 w-4 text-[#4066c9]" />

                <p className="mt-1.5 text-[8px] font-black text-[#344054]">
                  Expert Doctors
                </p>
              </div>

              <div className="rounded-xl border border-[#5cb832]/10 bg-[#f4faef] p-3 text-center">
                <HeartPulse className="mx-auto h-4 w-4 text-[#5cb832]" />

                <p className="mt-1.5 text-[8px] font-black text-[#344054]">
                  Critical Care
                </p>
              </div>
            </div>
          </div>

          {/* ===============================================
              STICKY MOBILE CTA
          =============================================== */}

          <div className="shrink-0 border-t border-[#e9edf5] bg-white px-4 pb-[max(14px,env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_30px_rgba(38,59,114,0.06)]">
            <div className="grid grid-cols-[0.9fr_1.3fr] gap-2.5">
              {/* Call */}

              <a
                href={`tel:${PHONE_NUMBER}`}
                className="flex min-h-[49px] items-center justify-center gap-2 rounded-xl border border-[#4066c9]/15 bg-[#4066c9]/[0.07] px-2 text-[12px] font-black text-[#3154a5] transition-all active:scale-[0.97] hover:no-underline"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>

              {/* Appointment */}

              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[49px] items-center justify-center gap-2 rounded-xl bg-[#5cb832] px-2 text-[12px] font-black text-white shadow-[0_8px_20px_rgba(92,184,50,0.25)] transition-all active:scale-[0.97] hover:bg-[#50aa2c] hover:no-underline"
              >
                <FaWhatsapp className="h-[18px] w-[18px]" />
                Book Appointment
              </a>
            </div>

            <p className="mt-2.5 text-center text-[8px] font-semibold tracking-[0.02em] text-[#98a2b3]">
              Umar Emergency Clinic &amp; Diagnostic Centre · Gopalganj
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}