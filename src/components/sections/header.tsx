"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone, Siren } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Image from "next/image";

const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Doctors", href: "#team" },
  { name: "Contact", href: "#contact" },
];

const WHATSAPP_LINK =
  "https://wa.me/918873734019?text=Hello! I would like to book an appointment with a doctor at Umar Emergency Clinic.";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-[99]">
      {/* Emergency strip */}
      <div className="bg-gradient-to-r from-[#e5352a] via-[#fa3c30] to-[#e5352a] text-white">
        <div className="container mx-auto flex flex-col items-center justify-center gap-1 py-1.5 text-center sm:flex-row sm:justify-between sm:gap-4">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide sm:text-xs">
            <Siren className="h-3.5 w-3.5" aria-hidden="true" />
            24×7 EMERGENCY · ICU · NICU · VENTILATOR · AMBULANCE
          </p>
          <div className="flex items-center gap-3 text-[11px] font-bold sm:text-xs">
            <a href="tel:+919006884451" className="flex items-center gap-1 text-white hover:no-underline">
              <Phone className="h-3 w-3" aria-hidden="true" />
              +91 90068 84451
            </a>
            <a
              href="https://wa.me/918873734019"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1 text-white hover:no-underline sm:flex"
            >
              <FaWhatsapp className="h-3 w-3" aria-hidden="true" />
              +91 88737 34019
            </a>
          </div>
        </div>
      </div>

      {/* Main bar — white */}
      <div
        className={`bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-lg" : "shadow-sm"
        }`}
      >
        <div className="container mx-auto">
          <div className="flex h-[70px] items-center justify-between gap-3 md:h-[80px]">
            {/* Logo + Name */}
            <Link href="/" className="flex min-w-0 flex-shrink-0 items-center gap-2.5 hover:no-underline sm:gap-3">
              <span className="relative flex-shrink-0">
                <span className="absolute -inset-1 rounded-full bg-gradient-to-br from-[#4066c9] via-[#77ce49] to-[#fa3c30] opacity-25 blur-sm" />
                <Image
                  src="/images/umar-logo.jpg"
                  alt="Umar Emergency Clinic Logo"
                  width={56}
                  height={56}
                  className="relative h-11 w-11 rounded-full object-cover shadow-md ring-2 ring-white sm:h-14 sm:w-14"
                  priority
                />
              </span>
              <span className="min-w-0">
                <span className="block truncate bg-gradient-to-r from-[#2f56b5] via-[#4066c9] to-[#5cb832] bg-clip-text text-base font-extrabold leading-tight text-transparent sm:text-xl lg:text-[1.4rem]">
                  Umar Emergency Clinic
                </span>
                <span className="block truncate text-[10px] font-semibold tracking-wide text-[#5b6472] sm:text-xs">
                  &amp; Diagnostic Centre, Gopalganj
                </span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-x-6 lg:flex xl:gap-x-8">
              <nav aria-label="Global">
                <ul className="flex items-center gap-x-1 xl:gap-x-2">
                  {navItems.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="group relative block px-3 py-2 text-[15px] font-semibold text-[#1f2937] transition-colors hover:text-[#2f56b5] hover:no-underline"
                      >
                        {item.name}
                        <span className="absolute inset-x-3 bottom-1 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#4066c9] to-[#5cb832] transition-transform duration-300 group-hover:scale-x-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#5cb832] to-[#77ce49] px-5 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:shadow-lg hover:brightness-105 hover:no-underline"
              >
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                Get Appointment
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              className="-m-2 inline-flex items-center justify-center rounded-lg p-2 text-[#2f56b5] lg:hidden"
              onClick={() => setMobileMenuOpen(true)}
            >
              <span className="sr-only">Open main menu</span>
              <Menu className="h-7 w-7" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Brand gradient underline */}
        <div className="h-1 w-full bg-gradient-to-r from-[#4066c9] via-[#77ce49] to-[#fa3c30]" />
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 z-[101] w-full max-w-sm overflow-y-auto bg-white px-5 py-4 shadow-2xl">
            <div className="flex h-[56px] items-center justify-between">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 hover:no-underline"
              >
                <Image
                  src="/images/umar-logo.jpg"
                  alt="Umar Emergency Clinic Logo"
                  width={44}
                  height={44}
                  className="h-11 w-11 rounded-full object-cover shadow-md"
                />
                <span className="bg-gradient-to-r from-[#2f56b5] to-[#5cb832] bg-clip-text text-lg font-extrabold text-transparent">
                  Umar Clinic
                </span>
              </Link>
              <button
                type="button"
                className="-m-2 rounded-lg p-2 text-[#5b6472]"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Close menu</span>
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 h-0.5 w-full rounded-full bg-gradient-to-r from-[#4066c9] via-[#77ce49] to-[#fa3c30]" />

            <div className="mt-4 flow-root">
              <div className="divide-y divide-gray-100">
                <div className="space-y-1 pb-6">
                  {navItems.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="-mx-3 block rounded-lg px-3 py-3 text-base font-semibold leading-7 text-[#1f2937] transition hover:bg-[#eef3fd] hover:text-[#2f56b5] hover:no-underline"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
                <div className="space-y-3 py-6">
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5cb832] to-[#77ce49] px-3 py-3.5 text-base font-bold text-white shadow-md hover:no-underline"
                  >
                    <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                    WhatsApp Us
                  </a>
                  <a
                    href="tel:+919006884451"
                    className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#e5352a] to-[#fa3c30] px-3 py-3.5 text-base font-bold text-white shadow-md hover:no-underline"
                  >
                    <Phone className="h-5 w-5" aria-hidden="true" />
                    Call +91 90068 84451
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
