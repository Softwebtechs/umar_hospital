'use client';
import React, { useState } from "react";
import { FaWhatsapp, FaFacebookF, FaYoutube, FaInstagram, FaMapMarkerAlt } from "react-icons/fa";
import {
  MdDirectionsCar,
  MdDirectionsWalk,
  MdDirectionsTransit,
  MdOutlineDirectionsBike,
} from "react-icons/md";
import { Phone, Clock, Navigation } from "lucide-react";
import Image from "next/image";
import NextLink from "next/link";
import { Link as ScrollLink } from "react-scroll";

const HOSPITAL = {
  name: "Umar Emergency Clinic",
  address: "Jangaliya Mor, Janta Cinema Road, Opposite Raymond Showroom, Gopalganj, Bihar",
  shortAddress: "Jangaliya Mor, Janta Cinema Road, Gopalganj",
  phone: "+91 90068 84451",
  phoneHref: "tel:+919006884451",
  whatsapp: "+91 88737 34019",
};

const WHATSAPP_LINK =
  "https://wa.me/918873734019?text=Hello! I would like to book an appointment with a doctor at Umar Emergency Clinic.";

const travelModes = [
  { id: "driving", icon: MdDirectionsCar, label: "By Car", color: "bg-[#2f56b5]" },
  { id: "walking", icon: MdDirectionsWalk, label: "Walking", color: "bg-[#5cb832]" },
  { id: "transit", icon: MdDirectionsTransit, label: "Bus / Train", color: "bg-[#1e3f92]" },
  { id: "bicycling", icon: MdOutlineDirectionsBike, label: "By Bike", color: "bg-[#e5352a]" },
];

const socialLinks = [
  { icon: FaWhatsapp, label: "WhatsApp", href: WHATSAPP_LINK, color: "hover:bg-[#5cb832]" },
  { icon: FaFacebookF, label: "Facebook", href: "https://facebook.com/", color: "hover:bg-[#1877F2]" },
  { icon: FaYoutube, label: "YouTube", href: "https://youtube.com/", color: "hover:bg-[#FF0000]" },
  { icon: FaInstagram, label: "Instagram", href: "https://instagram.com/", color: "hover:bg-[#E1306C]" },
];

const Footer = () => {
  const [travelMode, setTravelMode] = useState("driving");

  const getGoogleMapsUrl = (mode: string) => {
    const destination = encodeURIComponent(HOSPITAL.address);
    return `https://www.google.com/maps/dir/?api=1&destination=${destination}&travelmode=${mode}`;
  };

  const googleMapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
    HOSPITAL.address
  )}&output=embed`;

  return (
    <>
      {/* Map Section */}
      <section id="map-section" className="bg-white py-12 md:py-16">
        <div className="container mx-auto">
          <div className="mb-8 text-center">
            <h2 className="font-extrabold text-[#1f2937]">
              <FaMapMarkerAlt className="mr-2 inline text-[#e5352a]" aria-hidden="true" />
              How to Reach Us
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-[#5b6472] sm:text-base">{HOSPITAL.address}</p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Info Cards */}
            <div className="space-y-4">
              {/* Clinic Info */}
              <div className="rounded-2xl bg-gradient-to-br from-[#2f56b5] to-[#1e3f92] p-6 text-white shadow-xl">
                <div className="mb-4 flex items-start gap-3">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-white/20">
                    <FaMapMarkerAlt className="text-lg text-white" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-white">{HOSPITAL.name}</h3>
                    <p className="mt-1 text-sm text-white/85">{HOSPITAL.address}</p>
                  </div>
                </div>
                <div className="mb-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#e5352a] px-3 py-1 text-xs font-bold">24×7 Emergency</span>
                  <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">ICU · NICU</span>
                  <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">Ambulance</span>
                </div>
                <a href={HOSPITAL.phoneHref} className="text-lg font-bold text-[#a8e37f] hover:no-underline">
                  {HOSPITAL.phone}
                </a>
              </div>

              {/* Travel Modes */}
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-lg">
                <h3 className="mb-4 flex items-center gap-2 text-base font-bold text-[#1f2937]">
                  <Navigation className="h-5 w-5 text-[#2f56b5]" aria-hidden="true" />
                  Choose Your Route
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {travelModes.map((mode) => (
                    <button
                      key={mode.id}
                      onClick={() => setTravelMode(mode.id)}
                      className={`flex flex-col items-center justify-center gap-2 rounded-xl p-4 text-xs font-semibold transition-all ${
                        travelMode === mode.id
                          ? `${mode.color} scale-105 text-white shadow-lg`
                          : "bg-gray-100 text-[#5b6472] hover:bg-gray-200"
                      }`}
                    >
                      <mode.icon size={22} aria-hidden="true" />
                      <span>{mode.label}</span>
                    </button>
                  ))}
                </div>
                <a
                  href={getGoogleMapsUrl(travelMode)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 block w-full rounded-xl bg-gradient-to-r from-[#2f56b5] to-[#1e3f92] py-3.5 text-center text-sm font-bold text-white shadow-lg transition-transform hover:scale-[1.02] hover:no-underline"
                >
                  Start Navigation →
                </a>
              </div>

              {/* Quick Contact */}
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-lg">
                <h3 className="mb-4 text-base font-bold text-[#1f2937]">Quick Contact</h3>
                <div className="space-y-3">
                  <a
                    href={HOSPITAL.phoneHref}
                    className="flex items-center gap-3 rounded-xl border border-[#e5352a]/20 bg-[#fdeceb] p-3 transition-all hover:bg-[#fbdcda] hover:no-underline"
                  >
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#e5352a]">
                      <Phone className="h-5 w-5 text-white" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1 text-left">
                      <span className="block text-sm font-bold text-[#1f2937]">Call Us</span>
                      <span className="block text-xs text-[#5b6472]">{HOSPITAL.phone}</span>
                    </span>
                  </a>

                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-[#5cb832]/20 bg-[#f1f7ec] p-3 transition-all hover:bg-[#e6f2dd] hover:no-underline"
                  >
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#5cb832]">
                      <FaWhatsapp className="text-white" size={20} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1 text-left">
                      <span className="block text-sm font-bold text-[#1f2937]">WhatsApp Us</span>
                      <span className="block text-xs text-[#5b6472]">{HOSPITAL.whatsapp}</span>
                    </span>
                  </a>
                </div>
              </div>

              {/* Timings */}
              <div className="rounded-2xl border border-[#4066c9]/20 bg-[#eef3fd] p-6 shadow-lg">
                <h3 className="mb-3 flex items-center gap-2 text-base font-bold text-[#1f2937]">
                  <Clock className="h-5 w-5 text-[#2f56b5]" aria-hidden="true" />
                  Timings
                </h3>
                <div className="space-y-2 text-sm text-[#5b6472]">
                  <div className="flex justify-between gap-2">
                    <span className="font-medium">OPD &amp; General Ward</span>
                    <span>All Days</span>
                  </div>
                  <div className="mt-3 border-t border-[#4066c9]/20 pt-3">
                    <p className="text-center font-bold text-[#e5352a]">24×7 Emergency Available</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map */}
            <div className="lg:col-span-2">
              <div className="relative h-[380px] w-full overflow-hidden rounded-2xl shadow-2xl sm:h-[480px] lg:h-full lg:min-h-[640px]">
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
                <div className="absolute left-3 top-3 flex items-center gap-2 rounded-xl bg-white px-3 py-2 shadow-lg sm:left-4 sm:top-4">
                  <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#e5352a]" />
                  <span className="text-xs font-bold text-[#1f2937] sm:text-sm">{HOSPITAL.name}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Main */}
      <footer className="font-body">
        <div className="bg-gradient-to-br from-[#2f56b5] via-[#3a5fc0] to-[#1e3f92] py-12 text-white">
          <div className="container mx-auto grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Logo */}
            <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
              <Image
                src="/images/umar-logo.jpg"
                alt="Umar Emergency Clinic Logo"
                width={88}
                height={88}
                className="mb-3 h-20 w-20 rounded-full object-cover shadow-lg ring-2 ring-white/50"
              />
              <h3 className="text-xl font-extrabold text-white">Umar Emergency Clinic</h3>
              <p className="mt-1 text-sm text-[#a8e37f]">&amp; Diagnostic Centre, Gopalganj</p>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                24×7 emergency, ICU, NICU, ventilator, surgery and maternity care for your family.
              </p>
            </div>

            {/* Call Us */}
            <div className="text-center sm:text-left">
              <h3 className="mb-3 inline-block border-b border-white/30 pb-1 text-lg font-bold text-white">
                Call Us
              </h3>
              <p className="mb-2">
                <a href={HOSPITAL.phoneHref} className="text-base font-semibold text-[#a8e37f] hover:no-underline">
                  {HOSPITAL.phone}
                </a>
              </p>
              <p>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-semibold text-[#a8e37f] hover:no-underline"
                >
                  {HOSPITAL.whatsapp} (WhatsApp)
                </a>
              </p>
            </div>

            {/* Reach Us */}
            <div className="text-center sm:text-left">
              <h3 className="mb-3 inline-block border-b border-white/30 pb-1 text-lg font-bold text-white">
                Reach Us
              </h3>
              <p className="mb-3 text-sm leading-relaxed text-white/85">{HOSPITAL.shortAddress}</p>
              <ScrollLink
                to="map-section"
                smooth={true}
                duration={800}
                offset={-80}
                className="inline-flex cursor-pointer items-center justify-center rounded-lg bg-white px-4 py-2 text-sm font-bold text-[#2f56b5] shadow-md transition-transform hover:scale-105 hover:no-underline"
              >
                <FaMapMarkerAlt className="mr-2" aria-hidden="true" /> Get Directions
              </ScrollLink>
            </div>

            {/* Hours + Social */}
            <div className="text-center sm:text-left">
              <h3 className="mb-3 inline-block border-b border-white/30 pb-1 text-lg font-bold text-white">
                Open Hours
              </h3>
              <p className="text-sm text-white/85">OPD &amp; General Ward: All Days</p>
              <p className="text-sm font-bold text-[#a8e37f]">24×7 Emergency Services</p>

              <h3 className="mb-3 mt-6 inline-block border-b border-white/30 pb-1 text-lg font-bold text-white">
                Follow Us
              </h3>
              <div className="flex justify-center gap-3 sm:justify-start">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className={`flex h-10 w-10 items-center justify-center rounded-lg bg-white text-[#2f56b5] shadow-md transition-all duration-300 hover:scale-110 hover:text-white hover:no-underline ${social.color}`}
                  >
                    <social.icon size={18} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 bg-[#eef3fd] py-5 text-center">
          <p className="mb-1 text-sm text-[#5b6472]">
            © {new Date().getFullYear()} Umar Emergency Clinic | All Rights Reserved
          </p>
          <p className="text-sm text-[#5b6472]">
            Developed by{" "}
            <a
              href="https://www.softwebtechsolution.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#2f56b5]"
            >
              Soft Webtechs Solutions Pvt. Ltd
            </a>
          </p>
          <p className="mt-2 text-xs text-gray-400">
            <NextLink href="/admin/login" className="text-gray-400 hover:underline">
              Staff Login
            </NextLink>
          </p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
