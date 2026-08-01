"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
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

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-[99] shadow-lg">
      {/* Emergency strip */}
      <div className="bg-[#e5352a] text-white">
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-1 sm:gap-4 py-1.5 text-center">
          <p className="text-[11px] sm:text-xs font-semibold tracking-wide">
            24×7 EMERGENCY · ICU · NICU · VENTILATOR · AMBULANCE
          </p>
          <div className="flex items-center gap-3 text-[11px] sm:text-xs font-bold">
            <a href="tel:+919006884451" className="flex items-center gap-1 text-white hover:no-underline">
              <Phone className="h-3 w-3" aria-hidden="true" />
              +91 90068 84451
            </a>
            <a
              href="https://wa.me/918873734019"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1 text-white hover:no-underline"
            >
              <FaWhatsapp className="h-3 w-3" aria-hidden="true" />
              +91 88737 34019
            </a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="bg-[#2f56b5]">
        <div className="container mx-auto">
          <div className="flex h-[68px] md:h-[76px] items-center justify-between gap-3">
            {/* Logo + Name */}
            <Link href="/" className="flex items-center gap-2 sm:gap-3 flex-shrink-0 min-w-0 hover:no-underline">
              <Image
                src="/images/umar-logo.jpg"
                alt="Umar Emergency Clinic Logo"
                width={56}
                height={56}
                className="h-11 w-11 sm:h-14 sm:w-14 rounded-full shadow-md ring-2 ring-white/70 object-cover"
                priority
              />
              <span className="min-w-0">
                <span className="block text-base sm:text-xl lg:text-2xl font-extrabold leading-tight text-white truncate">
                  Umar Emergency Clinic
                </span>
                <span className="block text-[10px] sm:text-xs font-semibold text-[#a8e37f] tracking-wide truncate">
                  &amp; Diagnostic Centre, Gopalganj
                </span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-x-6 xl:gap-x-8">
              <nav aria-label="Global">
                <ul className="flex items-center gap-x-5 xl:gap-x-6">
                  {navItems.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-[15px] font-semibold text-white hover:text-[#a8e37f] hover:no-underline transition-colors"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#5cb832] hover:bg-[#4da028] text-white font-bold py-2.5 px-5 rounded-lg text-sm shadow-md transition-colors hover:no-underline"
              >
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                Get Appointment
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              className="lg:hidden -m-2 inline-flex items-center justify-center rounded-md p-2 text-white"
              onClick={() => setMobileMenuOpen(true)}
            >
              <span className="sr-only">Open main menu</span>
              <Menu className="h-7 w-7" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden" role="dialog" aria-modal="true">
          <div
            className="fixed inset-0 z-[100] bg-black/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 z-[101] w-full max-w-sm overflow-y-auto bg-[#2f56b5] px-5 py-4 shadow-2xl">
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
                  className="h-11 w-11 rounded-full shadow-md ring-2 ring-white/70 object-cover"
                />
                <span className="text-lg font-extrabold text-white">Umar Clinic</span>
              </Link>
              <button
                type="button"
                className="-m-2 rounded-md p-2 text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="sr-only">Close menu</span>
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-white/20">
                <div className="space-y-1 py-6">
                  {navItems.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="-mx-3 block rounded-lg px-3 py-3 text-base font-semibold leading-7 text-white hover:bg-white/10 hover:no-underline"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
                <div className="py-6 space-y-3">
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-lg px-3 py-3 text-base font-bold bg-[#5cb832] text-white hover:bg-[#4da028] hover:no-underline"
                  >
                    <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                    WhatsApp Us
                  </a>
                  <a
                    href="tel:+919006884451"
                    className="flex items-center justify-center gap-2 rounded-lg px-3 py-3 text-base font-bold bg-white text-[#e5352a] hover:bg-gray-100 hover:no-underline"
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
