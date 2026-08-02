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
  ShieldCheck,
  HeartPulse,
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

const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hello! I would like to book an appointment with a doctor at Umar Emergency Clinic."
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
    const handleKeyDown = (event:any) => {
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
      {/* =====================================================
          HEADER
      ===================================================== */}

      <header className="sticky top-0 z-[99] w-full">
        {/* ===================================================
            EMERGENCY TOP BAR
        =================================================== */}

        <div className="relative overflow-hidden border-b border-[#4066c9]/10 bg-white">
          {/* Background Decoration */}

          <div className="pointer-events-none absolute -left-12 top-0 h-24 w-24 rounded-full bg-[#4066c9]/10 blur-3xl" />

          <div className="pointer-events-none absolute -right-12 bottom-0 h-24 w-24 rounded-full bg-[#5cb832]/10 blur-3xl" />

          <div className="container relative mx-auto px-3 sm:px-6 lg:px-8">
            {/* ===============================================
                MOBILE EMERGENCY BAR
            =============================================== */}

            <div className="py-2 sm:hidden">
              {/* Top Row */}

              <div className="flex items-center justify-between gap-2">
                {/* Emergency Info */}

                <div className="flex min-w-0 items-center gap-2">
                  {/* Emergency Icon */}

                  <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#4066c9]/10 bg-[#4066c9]/5">
                    {/* Online Indicator */}

                    <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5cb832] opacity-40" />

                      <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-white bg-[#5cb832]" />
                    </span>

                    <Siren
                      className="h-[17px] w-[17px] text-[#4066c9]"
                      aria-hidden="true"
                    />
                  </span>

                  {/* Emergency Text */}

                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-black uppercase leading-none tracking-[0.03em] text-[#263b72] min-[360px]:text-[11px]">
                        Emergency Care
                      </span>

                      <span className="rounded-full bg-[#5cb832] px-1.5 py-[3px] text-[7px] font-black leading-none text-white shadow-sm min-[360px]:text-[8px]">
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
                  {/* Call */}

                  <a
                    href={`tel:${PHONE_NUMBER}`}
                    aria-label="Call Umar Emergency Clinic"
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#4066c9] text-white shadow-[0_5px_14px_rgba(64,102,201,0.25)] transition-all duration-200 active:scale-90"
                  >
                    <Phone className="h-4 w-4" />
                  </a>

                  {/* WhatsApp */}

                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp Umar Emergency Clinic"
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#5cb832] text-white shadow-[0_5px_14px_rgba(92,184,50,0.25)] transition-all duration-200 active:scale-90"
                  >
                    <FaWhatsapp className="h-[18px] w-[18px]" />
                  </a>
                </div>
              </div>

              {/* Mobile Secondary Row */}

              <div className="mt-2 flex items-center justify-between rounded-xl border border-[#4066c9]/10 bg-gradient-to-r from-[#f3f7ff] via-[#f8faff] to-[#f3faef] px-3 py-1.5">
                {/* Phone */}

                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="flex min-w-0 items-center gap-1.5 text-[#263b72] hover:no-underline"
                >
                  <Phone className="h-3 w-3 shrink-0 text-[#4066c9]" />

                  <span className="truncate text-[9px] font-extrabold">
                    {PHONE_DISPLAY}
                  </span>
                </a>

                {/* Divider */}

                <span className="mx-2 h-3 w-px bg-[#263b72]/15" />

                {/* Open */}

                <div className="flex shrink-0 items-center gap-1.5">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5cb832] opacity-60" />

                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#5cb832]" />
                  </span>

                  <span className="text-[8px] font-black uppercase tracking-[0.08em] text-[#4b932a]">
                    Open Now
                  </span>
                </div>
              </div>
            </div>

            {/* ===============================================
                TABLET + DESKTOP EMERGENCY BAR
            =============================================== */}

            <div className="hidden min-h-[42px] items-center justify-between gap-4 sm:flex">
              {/* Left */}

              <div className="flex min-w-0 items-center gap-2.5">
                {/* 24/7 */}

                <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-[#5cb832] px-2.5 py-1 shadow-[0_3px_10px_rgba(92,184,50,0.20)]">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60" />

                    <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                  </span>

                  <span className="text-[10px] font-black text-white lg:text-[11px]">
                    24×7
                  </span>
                </span>

                {/* Services */}

                <div className="flex items-center gap-2">
                  <Siren className="h-3.5 w-3.5 shrink-0 text-[#4066c9]" />

                  <p className="whitespace-nowrap text-[10px] font-extrabold tracking-[0.025em] text-[#263b72] md:text-[11px] lg:text-xs">
                    EMERGENCY

                    <span className="mx-1.5 text-[#5cb832]">•</span>

                    ICU

                    <span className="mx-1.5 text-[#5cb832]">•</span>

                   

                    <span className="mx-1.5 text-[#5cb832]">•</span>

                    VENTILATOR

                    <span className="mx-1.5 text-[#5cb832]">•</span>

                    AMBULANCE
                  </p>
                </div>
              </div>

              {/* Right */}

              <div className="flex shrink-0 items-center gap-2 lg:gap-3">
                {/* Phone */}

                <a
                  href={`tel:${PHONE_NUMBER}`}
                  className="group flex items-center gap-1.5 rounded-full px-2 py-1 text-[#263b72] transition-all duration-300 hover:bg-[#4066c9]/5 hover:text-[#4066c9] hover:no-underline"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#4066c9]/10 transition-colors group-hover:bg-[#4066c9]">
                    <Phone className="h-3 w-3 text-[#4066c9] transition-colors group-hover:text-white" />
                  </span>

                  <span className="text-[10px] font-extrabold md:text-[11px] lg:text-xs">
                    {PHONE_DISPLAY}
                  </span>
                </a>

                <span className="h-4 w-px bg-[#263b72]/15" />

                {/* WhatsApp */}

                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-1.5 rounded-full px-2 py-1 text-[#263b72] transition-all duration-300 hover:bg-[#5cb832]/5 hover:text-[#4b932a] hover:no-underline"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#5cb832]/10 transition-colors group-hover:bg-[#5cb832]">
                    <FaWhatsapp className="h-3.5 w-3.5 text-[#5cb832] transition-colors group-hover:text-white" />
                  </span>

                  <span className="text-[10px] font-extrabold md:text-[11px] lg:text-xs">
                    {WHATSAPP_DISPLAY}
                  </span>
                </a>

                {/* Open Status */}

                <div className="hidden items-center gap-1.5 rounded-full bg-[#5cb832]/10 px-2.5 py-1.5 xl:flex">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5cb832] opacity-50" />

                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#5cb832]" />
                  </span>

                  <span className="text-[10px] font-extrabold text-[#4b932a]">
                    OPEN NOW
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Emergency Bottom Line */}

          <div className="h-[2px] bg-gradient-to-r from-[#4066c9] via-[#5cb832] to-[#4066c9]" />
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
                {/* ===========================================
                    LOGO - CROP FIXED
                =========================================== */}

                <div className="relative shrink-0">
                  {/* Glow */}

                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-[#4066c9]/15 via-[#77ce49]/10 to-[#5cb832]/15 blur-md" />

                  {/* White Logo Container */}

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

                  {/* Status */}

                  <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-white bg-[#5cb832] shadow-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  </span>
                </div>

                {/* ===========================================
                    BRAND TEXT
                =========================================== */}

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
                  MOBILE NAVBAR ACTIONS
              ============================================= */}

              <div className="flex shrink-0 items-center gap-1.5 lg:hidden">
                {/* WhatsApp */}

                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Book appointment on WhatsApp"
                  className="hidden h-10 w-10 items-center justify-center rounded-xl border border-[#5cb832]/20 bg-[#5cb832]/10 text-[#55ad30] shadow-[0_3px_10px_rgba(92,184,50,0.12)] transition-all active:scale-90 min-[390px]:flex"
                >
                  <FaWhatsapp className="h-[19px] w-[19px]" />
                </a>

                {/* Menu */}

                <button
                  type="button"
                  aria-label="Open main menu"
                  aria-expanded={mobileMenuOpen}
                  aria-controls="mobile-navigation"
                  onClick={() => setMobileMenuOpen(true)}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#4066c9]/10 bg-[#4066c9]/[0.07] text-[#2f56b5] shadow-[0_3px_10px_rgba(64,102,201,0.10)] transition-all duration-200 active:scale-90"
                >
                  <Menu className="h-[22px] w-[22px]" />
                </button>
              </div>
            </div>
          </div>

          {/* Navbar Bottom Brand Line */}

          <div className="h-[3px] w-full bg-gradient-to-r from-[#4066c9] via-[#77ce49] to-[#5cb832]" />
        </div>
      </header>

      {/* =====================================================
          MOBILE DRAWER
      ===================================================== */}

      <div
        className={`fixed inset-0 z-[200] lg:hidden ${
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
            {/* Decorations */}

            <div className="pointer-events-none absolute -right-16 -top-16 h-36 w-36 rounded-full bg-[#4066c9]/10 blur-3xl" />

            <div className="pointer-events-none absolute -left-10 bottom-0 h-24 w-24 rounded-full bg-[#5cb832]/10 blur-3xl" />

            <div className="relative flex items-center justify-between gap-3">
              {/* Drawer Brand */}

              <Link
                href="/"
                onClick={closeMobileMenu}
                className="flex min-w-0 items-center gap-2.5 hover:no-underline"
              >
                {/* =========================================
                    DRAWER LOGO - CROP FIXED
                ========================================= */}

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

                {/* Text */}

                <div className="min-w-0">
                  <p className="truncate text-[14px] font-black leading-tight text-[#263b72] min-[360px]:text-[15px]">
                    Umar Emergency Clinic
                  </p>

                  <div className="mt-1 flex items-center gap-1">
                    <MapPin className="h-3 w-3 shrink-0 text-[#5cb832]" />

                    <p className="truncate text-[8.5px] font-bold text-[#667085]">
                      Diagnostic Centre · Gopalganj
                    </p>
                  </div>
                </div>
              </Link>

              {/* Close */}

              <button
                type="button"
                onClick={closeMobileMenu}
                aria-label="Close main menu"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#e5e9f2] bg-[#f6f8fc] text-[#475467] transition-all active:scale-90"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Open Status */}

            <div className="relative mt-4 flex items-center justify-between rounded-xl border border-[#5cb832]/15 bg-[#5cb832]/[0.07] px-3.5 py-2.5">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5cb832] opacity-50" />

                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#5cb832]" />
                </span>

                <span className="text-[11px] font-extrabold text-[#458d27]">
                  Open 24 Hours
                </span>
              </div>

              <div className="flex items-center gap-1">
                <Clock3 className="h-3 w-3 text-[#667085]" />

                <span className="text-[9px] font-bold text-[#667085]">
                  Emergency Available
                </span>
              </div>
            </div>
          </div>

          {/* Gradient Divider */}

          <div className="h-[3px] shrink-0 bg-gradient-to-r from-[#4066c9] via-[#77ce49] to-[#5cb832]" />

          {/* ===============================================
              SCROLLABLE DRAWER CONTENT
          =============================================== */}

          <div className="flex-1 overflow-y-auto px-4 py-5">
            {/* Menu Heading */}

            <p className="mb-3 px-1 text-[9px] font-black uppercase tracking-[0.18em] text-[#98a2b3]">
              Main Menu
            </p>

            {/* Navigation */}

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

            {/* ===============================================
                EMERGENCY CARD
            =============================================== */}

            <div className="relative mt-5 overflow-hidden rounded-2xl bg-gradient-to-br from-[#263b72] via-[#3154a5] to-[#4066c9] p-4 text-white shadow-[0_12px_30px_rgba(47,86,181,0.22)]">
              {/* Decorations */}

              <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-white/10" />

              <div className="pointer-events-none absolute -bottom-10 left-8 h-24 w-24 rounded-full bg-[#77ce49]/15 blur-xl" />

              {/* Header */}

              <div className="relative flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10">
                  <HeartPulse className="h-5 w-5 text-[#b9ef9c]" />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-[13px] font-black text-2xl text-yellow-400 sm:text-[15px]">
                      Emergency Care
                    </p>

                    <span className="rounded-full bg-[#5cb832] px-2 py-0.5 text-[8px] font-black">
                      24×7
                    </span>
                  </div>

                  <p className="mt-1 text-[10px] font-medium leading-[1.6] text-white/75">
                    Immediate medical assistance when you need it most.
                  </p>
                </div>
              </div>

              {/* Services */}

              <div className="relative mt-4 grid grid-cols-4 gap-1.5">
                {["ICU", "NICU", "Ventilator", "Ambulance"].map(
                  (service) => (
                    <span
                      key={service}
                      className="flex min-h-[27px] items-center justify-center rounded-lg border border-white/10 bg-white/[0.08] px-1 text-center text-[8px] font-bold text-white/90"
                    >
                      {service}
                    </span>
                  )
                )}
              </div>

              {/* Emergency Call */}

              <a
                href={`tel:${PHONE_NUMBER}`}
                className="relative mt-4 flex min-h-[43px] items-center justify-center gap-2 rounded-xl bg-white px-2 text-[11px] font-black text-[#3154a5] shadow-lg transition-all active:scale-[0.98] hover:no-underline"
              >
                <Phone className="h-4 w-4" />

                Emergency Call

                <span className="text-[9px] font-bold">
                  {PHONE_DISPLAY}
                </span>
              </a>
            </div>

            {/* ===============================================
                TRUST CARDS
            =============================================== */}

            <div className="mt-3 grid grid-cols-2 gap-2.5">
              {/* Expert Care */}

              <div className="rounded-xl border border-[#4066c9]/10 bg-white p-3 shadow-sm">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4066c9]/10">
                  <Stethoscope className="h-4 w-4 text-[#4066c9]" />
                </div>

                <p className="mt-2 text-[11px] font-black text-[#344054]">
                  Expert Care
                </p>

                <p className="mt-0.5 text-[8px] font-semibold leading-4 text-[#98a2b3]">
                  Dedicated medical support
                </p>
              </div>

              {/* 24x7 */}

              <div className="rounded-xl border border-[#5cb832]/10 bg-white p-3 shadow-sm">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#5cb832]/10">
                  <ShieldCheck className="h-4 w-4 text-[#5cb832]" />
                </div>

                <p className="mt-2 text-[11px] font-black text-[#344054]">
                  24×7 Support
                </p>

                <p className="mt-0.5 text-[8px] font-semibold leading-4 text-[#98a2b3]">
                  Emergency assistance
                </p>
              </div>
            </div>

            {/* ===============================================
                LOCATION
            =============================================== */}

            <div className="mt-3 flex items-center gap-2.5 rounded-xl border border-[#4066c9]/10 bg-white p-3 shadow-sm">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#4066c9]/10">
                <MapPin className="h-4 w-4 text-[#4066c9]" />
              </span>

              <div>
                <p className="text-[10px] font-black text-[#344054]">
                  Umar Emergency Clinic
                </p>

                <p className="mt-0.5 text-[8px] font-semibold text-[#98a2b3]">
                  Diagnostic Centre · Gopalganj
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