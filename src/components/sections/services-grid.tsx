import React from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Phone,
  Clock3,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  Siren,
  Ambulance,
  Activity,
  CheckCircle2,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

/* =========================================================
   TYPES
========================================================= */

type Service = {
  number: string;
  image: string;
  title: string;
  description: string;
  badge: string;
  type: "blue" | "green" | "emergency";
};

/* =========================================================
   SERVICES DATA
========================================================= */

const servicesData: Service[] = [
  {
    number: "01",
    image: "/images/services/Emergency.png",
    title: "24×7 Emergency & Trauma Care",
    description:
      "Immediate medical support for emergency and trauma cases, available day and night.",
    badge: "24×7 Emergency",
    type: "emergency",
  },
  {
    number: "02",
    image: "/images/services/ICU.png",
    title: "ICU & Ventilator Care",
    description:
      "Critical care support with ICU and ventilator facilities for adults and newborn patients.",
    badge: "Critical Care",
    type: "blue",
  },
  {
    number: "03",
    image: "/images/services/AMBULANCE.png",
    title: "24×7 Ambulance Service",
    description:
      "Emergency ambulance support available around the clock for patient transportation.",
    badge: "24×7 Available",
    type: "green",
  },
  {
    number: "04",
    image: "/images/services/general-surgery.jpg",
    title: "General Surgery",
    description:
      "Surgical care for hydrocele, hernia, appendix, gallbladder, urinary stones and other conditions.",
    badge: "Surgical Care",
    type: "blue",
  },
  {
    number: "05",
    image: "/images/services/maternity-care.jpg",
    title: "Women's Health & Maternity Care",
    description:
      "Maternity care, normal delivery and medical support for women's health concerns.",
    badge: "Women's Care",
    type: "green",
  },
  {
    number: "06",
    image: "/images/services/physician-care.jpg",
    title: "General Physician Care",
    description:
      "Diagnosis and treatment for fever, typhoid, dengue, malaria, stomach, liver and other health problems.",
    badge: "Physician Care",
    type: "blue",
  },
  {
    number: "07",
    image: "/images/services/pathology.jpg",
    title: "Pathology & Diagnostics",
    description:
      "Pathology and diagnostic testing facilities with essential patient monitoring support.",
    badge: "Diagnostics",
    type: "green",
  },
  {
    number: "08",
    image: "/images/services/snake-bite.jpg",
    title: "Poison & Snake Bite Treatment",
    description:
      "Emergency medical support for poisoning and snake bite cases requiring immediate attention.",
    badge: "Emergency Care",
    type: "emergency",
  },
  {
    number: "09",
    image: "/images/services/private-ward.jpg",
    title: "General & Private Ward",
    description:
      "Comfortable inpatient facilities with general and private wards for admitted patients.",
    badge: "Inpatient Care",
    type: "blue",
  },
  {
    number: "10",
    image: "/images/services/operation-camp.jpg",
    title: "Operation Camps",
    description:
      "Special operation camps and discounts on selected tests and investigations for eligible patients.",
    badge: "Affordable Care",
    type: "green",
  },
];

/* =========================================================
   CONTACT
========================================================= */

const PHONE_NUMBER = "+919006884451";
const PHONE_DISPLAY = "+91 90068 84451";

const WHATSAPP_LINK = `https://wa.me/918873734019?text=${encodeURIComponent(
  "Hello! I would like to know more about the medical services available at Umar Emergency Clinic."
)}`;

/* =========================================================
   CARD STYLES
========================================================= */

const cardStyles = {
  blue: {
    badge: "bg-[#4066c9] text-white",
    icon: "bg-[#4066c9]/10 text-[#4066c9]",
    dot: "bg-[#4066c9]",
    line: "from-[#4066c9] to-[#7390dc]",
    hover: "group-hover:border-[#4066c9]/25",
  },

  green: {
    badge: "bg-[#5cb832] text-white",
    icon: "bg-[#5cb832]/10 text-[#5cb832]",
    dot: "bg-[#5cb832]",
    line: "from-[#5cb832] to-[#8bd35f]",
    hover: "group-hover:border-[#5cb832]/25",
  },

  emergency: {
    badge: "bg-[#e9564c] text-white",
    icon: "bg-[#e9564c]/10 text-[#e9564c]",
    dot: "bg-[#e9564c]",
    line: "from-[#e9564c] to-[#f17a72]",
    hover: "group-hover:border-[#e9564c]/25",
  },
};

/* =========================================================
   SERVICE CARD
========================================================= */

const ServiceCard = ({ service }: { service: Service }) => {
  const style = cardStyles[service.type];

  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-[#263b72]/[0.07] bg-white shadow-[0_8px_30px_rgba(38,59,114,0.07)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_22px_50px_rgba(38,59,114,0.13)] ${style.hover}`}
    >
      {/* =====================================================
          IMAGE
      ===================================================== */}

      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#eef3fd]">
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(max-width: 640px) 94vw, (max-width: 1024px) 48vw, 32vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />

        {/* Dark gradient */}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#172b62]/65 via-[#172b62]/5 to-transparent" />

        {/* subtle top overlay */}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#4066c9]/5 via-transparent to-[#5cb832]/5" />

        {/* ===================================================
            BADGE
        =================================================== */}

        <span
          className={`absolute left-3 top-3 z-10 rounded-full px-3 py-1.5 text-[8px] font-black uppercase tracking-[0.08em] shadow-lg sm:left-4 sm:top-4 sm:text-[9px] ${style.badge}`}
        >
          {service.badge}
        </span>

        {/* ===================================================
            NUMBER
        =================================================== */}

        <span className="absolute right-3 top-3 z-10 flex h-8 min-w-8 items-center justify-center rounded-full border border-white/30 bg-[#263b72]/55 px-2 text-[9px] font-black text-white shadow-md backdrop-blur-md sm:right-4 sm:top-4">
          {service.number}
        </span>

        {/* ===================================================
            IMAGE BOTTOM STATUS
        =================================================== */}

        <div className="absolute bottom-3 left-3 z-10 flex items-center gap-1.5 rounded-full border border-white/15 bg-[#172b62]/45 px-2.5 py-1 backdrop-blur-md sm:bottom-4 sm:left-4">
          <span className="relative flex h-1.5 w-1.5">
            <span
              className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-50 ${style.dot}`}
            />

            <span
              className={`relative inline-flex h-1.5 w-1.5 rounded-full ${style.dot}`}
            />
          </span>

          <span className="text-[7px] font-black uppercase tracking-[0.1em] text-white sm:text-[8px]">
            Service Available
          </span>
        </div>
      </div>

      {/* =====================================================
          CONTENT
      ===================================================== */}

      <div className="relative flex flex-1 flex-col p-4 sm:p-5">
        {/* Top decorative line */}

        <div
          className={`absolute left-4 top-0 h-[3px] w-12 rounded-full bg-gradient-to-r sm:left-5 ${style.line}`}
        />

        {/* Title */}

        <h3 className="text-[16px] font-black leading-[1.35] tracking-[-0.015em] text-[#263b72] sm:text-[18px]">
          {service.title}
        </h3>

        {/* Description */}

        <p className="mt-2.5 flex-1 text-[11px] font-medium leading-[1.75] text-[#667085] sm:text-[12px]">
          {service.description}
        </p>

        {/* ===================================================
            CARD FOOTER
        =================================================== */}

        <div className="mt-4 flex items-center justify-between border-t border-[#4066c9]/[0.07] pt-3.5">
          <div className="flex items-center gap-1.5">
            <CheckCircle2
              className={`h-3.5 w-3.5 ${
                service.type === "green"
                  ? "text-[#5cb832]"
                  : service.type === "emergency"
                    ? "text-[#e9564c]"
                    : "text-[#4066c9]"
              }`}
            />

            <span className="text-[8px] font-extrabold uppercase tracking-[0.08em] text-[#98a2b3]">
              Umar Emergency Clinic
            </span>
          </div>

          <span
            className={`flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-300 group-hover:translate-x-0.5 ${
              service.type === "green"
                ? "bg-[#5cb832]/10 text-[#5cb832]"
                : service.type === "emergency"
                  ? "bg-[#e9564c]/10 text-[#e9564c]"
                  : "bg-[#4066c9]/10 text-[#4066c9]"
            }`}
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </article>
  );
};

/* =========================================================
   MAIN SERVICES SECTION
========================================================= */

const ServicesGrid = () => {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative isolate overflow-hidden bg-[#f8faff] py-14 sm:py-16 lg:py-20 xl:py-24"
    >
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-b from-[#f8faff] via-white to-[#f5f8ff]" />

      {/* Blue glow */}

      <div className="pointer-events-none absolute -left-40 top-52 -z-10 h-[450px] w-[450px] rounded-full bg-[#4066c9]/[0.06] blur-[110px]" />

      {/* Green glow */}

      <div className="pointer-events-none absolute -right-40 bottom-40 -z-10 h-[450px] w-[450px] rounded-full bg-[#77ce49]/[0.07] blur-[110px]" />

      {/* Grid pattern */}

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
            SECTION HEADER
        =================================================== */}

        <div className="mx-auto mb-9 max-w-3xl text-center sm:mb-12 lg:mb-14">
          {/* Badge */}

          <div className="inline-flex items-center gap-2 rounded-full border border-[#5cb832]/15 bg-[#5cb832]/[0.07] px-3.5 py-2 shadow-sm sm:px-4">
            <Stethoscope className="h-3.5 w-3.5 text-[#5cb832]" />

            <span className="text-[9px] font-black uppercase tracking-[0.16em] text-[#4b932a] sm:text-[10px]">
              Our Medical Services
            </span>
          </div>

          {/* Heading */}

          <h2
            id="services-heading"
            className="mt-4 text-[30px] font-black leading-[1.08] tracking-[-0.035em] text-[#263b72] sm:text-[38px] lg:text-[44px] xl:text-[48px]"
          >
            Comprehensive Medical Care
            <span className="mt-1 block text-[#4066c9]">
              For You &amp; Your Family
            </span>
          </h2>

          {/* Description */}

          <p className="mx-auto mt-4 max-w-[680px] text-[12px] font-medium leading-6 text-[#667085] sm:text-[14px] sm:leading-7">
            From 24×7 emergency and critical care to surgery, maternity,
            diagnostics and inpatient services — essential medical care is
            available under one roof.
          </p>

          {/* Accent */}

          <div className="mx-auto mt-5 flex items-center justify-center gap-1.5">
            <span className="h-1.5 w-8 rounded-full bg-[#4066c9]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#5cb832]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#5cb832]/40" />
          </div>
        </div>

        {/* ===================================================
            QUICK INFORMATION BAR
        =================================================== */}

        <div className="mx-auto mb-7 grid max-w-5xl grid-cols-2 gap-2 sm:mb-9 sm:grid-cols-4 sm:gap-3">
          {/* Emergency */}

          <div className="flex items-center gap-2.5 rounded-xl border border-[#4066c9]/[0.08] bg-white px-3 py-2.5 shadow-[0_4px_18px_rgba(38,59,114,0.04)]">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#e9564c]/10">
              <Siren className="h-4 w-4 text-[#e9564c]" />
            </span>

            <div className="min-w-0">
              <p className="text-[9px] font-black text-[#263b72] sm:text-[10px]">
                Emergency
              </p>

              <p className="mt-0.5 text-[7px] font-bold text-[#5cb832] sm:text-[8px]">
                Open 24×7
              </p>
            </div>
          </div>

          {/* Critical */}

          <div className="flex items-center gap-2.5 rounded-xl border border-[#4066c9]/[0.08] bg-white px-3 py-2.5 shadow-[0_4px_18px_rgba(38,59,114,0.04)]">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#4066c9]/10">
              <HeartPulse className="h-4 w-4 text-[#4066c9]" />
            </span>

            <div>
              <p className="text-[9px] font-black text-[#263b72] sm:text-[10px]">
                Critical Care
              </p>

              <p className="mt-0.5 text-[7px] font-bold text-[#667085] sm:text-[8px]">
                ICU 
              </p>
            </div>
          </div>

          {/* Ambulance */}

          <div className="flex items-center gap-2.5 rounded-xl border border-[#4066c9]/[0.08] bg-white px-3 py-2.5 shadow-[0_4px_18px_rgba(38,59,114,0.04)]">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#5cb832]/10">
              <Ambulance className="h-4 w-4 text-[#5cb832]" />
            </span>

            <div>
              <p className="text-[9px] font-black text-[#263b72] sm:text-[10px]">
                Ambulance
              </p>

              <p className="mt-0.5 text-[7px] font-bold text-[#5cb832] sm:text-[8px]">
                24×7 Support
              </p>
            </div>
          </div>

          {/* Treatment */}

          <div className="flex items-center gap-2.5 rounded-xl border border-[#4066c9]/[0.08] bg-white px-3 py-2.5 shadow-[0_4px_18px_rgba(38,59,114,0.04)]">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#4066c9]/10">
              <ShieldCheck className="h-4 w-4 text-[#4066c9]" />
            </span>

            <div>
              <p className="text-[9px] font-black text-[#263b72] sm:text-[10px]">
                Patient Care
              </p>

              <p className="mt-0.5 text-[7px] font-bold text-[#667085] sm:text-[8px]">
                Under One Roof
              </p>
            </div>
          </div>
        </div>

        {/* ===================================================
            SERVICES IMAGE GRID
        =================================================== */}

        <div className="grid grid-cols-1 gap-4 min-[560px]:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {servicesData.map((service) => (
            <ServiceCard key={service.number} service={service} />
          ))}
        </div>

        {/* ===================================================
            EMERGENCY CTA
        =================================================== */}

        <div className="relative mt-9 overflow-hidden rounded-[24px] bg-[#263b72] shadow-[0_18px_50px_rgba(38,59,114,0.18)] sm:mt-11 lg:mt-14">
          {/* Gradient */}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#263b72] via-[#3154a5] to-[#365d9e]" />

          {/* Green glow */}

          <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-[#77ce49]/20 blur-3xl" />

          {/* Decorative */}

          <div className="pointer-events-none absolute -right-12 top-1/2 h-44 w-44 -translate-y-1/2 rounded-full border border-white/[0.05]" />

          {/* Content */}

          <div className="relative flex flex-col items-center gap-5 p-5 text-center sm:p-6 lg:flex-row lg:justify-between lg:p-7 lg:text-left">
            {/* Left */}

            <div className="flex max-w-2xl flex-col items-center gap-3 sm:flex-row sm:text-left">
              {/* Icon */}

              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/10 sm:h-14 sm:w-14">
                <Activity className="h-6 w-6 text-[#b9ef9c]" />

                <span className="absolute -right-1 -top-1 flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#77ce49] opacity-60" />

                  <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-[#3154a5] bg-[#77ce49]" />
                </span>
              </div>

              {/* Text */}

              <div>
                <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  <h3 className="text-[17px] font-black tracking-[-0.015em] text-white sm:text-[20px]">
                    Need Immediate Medical Assistance?
                  </h3>

                  <span className="rounded-full bg-[#5cb832] px-2.5 py-1 text-[8px] font-black uppercase tracking-wide text-white">
                    Open 24×7
                  </span>
                </div>

                <p className="mx-auto mt-1.5 max-w-xl text-[10px] font-medium leading-5 text-white/65 sm:mx-0 sm:text-[11px]">
                  Emergency, critical care and ambulance support are available
                  day and night at Umar Emergency Clinic.
                </p>
              </div>
            </div>

            {/* Buttons */}

            <div className="grid w-full grid-cols-2 gap-2.5 lg:w-auto">
              {/* Call */}

              <a
                href={`tel:${PHONE_NUMBER}`}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-white px-4 text-[10px] font-black text-[#3154a5] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f7f9ff] hover:no-underline sm:min-w-[155px] sm:px-5 sm:text-[11px]"
              >
                <Phone className="h-4 w-4" />

                <span className="sm:hidden">Call Now</span>

                <span className="hidden sm:inline">
                  {PHONE_DISPLAY}
                </span>
              </a>

              {/* WhatsApp */}

              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#5cb832] px-4 text-[10px] font-black text-white shadow-[0_8px_20px_rgba(92,184,50,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#50aa2c] hover:no-underline sm:min-w-[145px] sm:px-5 sm:text-[11px]"
              >
                <FaWhatsapp className="h-[17px] w-[17px]" />

                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* ===================================================
            BOTTOM TRUST
        =================================================== */}

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:mt-6">
          <div className="flex items-center gap-1.5">
            <Clock3 className="h-3.5 w-3.5 text-[#5cb832]" />

            <span className="text-[9px] font-bold text-[#667085] sm:text-[10px]">
              Emergency Support 24×7
            </span>
          </div>

          <span className="hidden h-3 w-px bg-[#4066c9]/15 sm:block" />

          <div className="flex items-center gap-1.5">
            <HeartPulse className="h-3.5 w-3.5 text-[#4066c9]" />

            <span className="text-[9px] font-bold text-[#667085] sm:text-[10px]">
              ICU  · Ventilator
            </span>
          </div>

          <span className="hidden h-3 w-px bg-[#4066c9]/15 sm:block" />

          <div className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[#5cb832]" />

            <span className="text-[9px] font-bold text-[#667085] sm:text-[10px]">
              Comprehensive Patient Care
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;