"use client";

import * as React from "react";
import Image from "next/image";
import {
  Phone,
  Siren,
  HeartPulse,
  Ambulance,
  ShieldCheck,
  MapPin,
  Clock3,
  Stethoscope,
  ChevronRight,
  Activity,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "../../../ui/carousel";

import Autoplay from "embla-carousel-autoplay";

/* =========================================================
   SLIDES
========================================================= */

const slides = [
  {
    src: "/images/hero1.jpeg",
    alt: "Umar Emergency Clinic patient care",
    width: 1080,
    height: 1350,
    type: "portrait" as const,
  },
  {
    src: "/images/hero6.jpeg",
    alt: "Umar Emergency Clinic medical facilities and services",
    width: 1599,
    height: 899,
    type: "landscape" as const,
  },


  {
    src: "/images/hero2.jpeg",
    alt: "Umar Emergency Clinic patient care",
    width: 1080,
    height: 1350,
    type: "portrait" as const,
  },
  {
    src: "/images/hero3.jpeg",
    alt: "Umar Emergency Clinic medical facilities and services",
    width: 1599,
    height: 899,
    type: "landscape" as const,
  },

  {
    src: "/images/hero4.jpeg",
    alt: "Umar Emergency Clinic patient care",
    width: 1080,
    height: 1350,
    type: "portrait" as const,
  },
  {
    src: "/images/hero5.jpeg",
    alt: "Umar Emergency Clinic medical facilities and services",
    width: 1599,
    height: 899,
    type: "landscape" as const,
  },


];

/* =========================================================
   HIGHLIGHTS
========================================================= */

const highlights = [
  {
    icon: Siren,
    label: "24×7 Emergency",
    iconBg: "bg-[#e5352a]/10",
    iconColor: "text-[#e5352a]",
    hover: "hover:border-[#e5352a]/20",
  },
  {
    icon: HeartPulse,
    label: "ICU · Ventilator",
    iconBg: "bg-[#4066c9]/10",
    iconColor: "text-[#4066c9]",
    hover: "hover:border-[#4066c9]/20",
  },
  {
    icon: Ambulance,
    label: "24×7 Ambulance",
    iconBg: "bg-[#e5352a]/10",
    iconColor: "text-[#e5352a]",
    hover: "hover:border-[#e5352a]/20",
  },
];

/* =========================================================
   CONTACT
========================================================= */

const PHONE_NUMBER = "+919006884451";
const PHONE_DISPLAY = "+91 90068 84451";
const WHATSAPP_NUMBER = "918873734019";

const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hello! I would like to book an appointment with a doctor at Umar Emergency Clinic."
)}`;

/* =========================================================
   HERO
========================================================= */

export default function HeroCarousel() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(slides.length);

  /* =======================================================
     AUTOPLAY
  ======================================================= */

  const autoplay = React.useRef(
    Autoplay({
      delay: 5000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    })
  );

  /* =======================================================
     CAROUSEL STATE
  ======================================================= */

  React.useEffect(() => {
    if (!api) return;

    const updateCarousel = () => {
      setCount(api.scrollSnapList().length);
      setCurrent(api.selectedScrollSnap());
    };

    updateCarousel();

    api.on("select", updateCarousel);
    api.on("reInit", updateCarousel);

    return () => {
      api.off("select", updateCarousel);
      api.off("reInit", updateCarousel);
    };
  }, [api]);

  return (
    <section
      id="home"
      aria-label="Umar Emergency Clinic introduction"
      className="relative isolate w-full overflow-hidden bg-[#f8faff]"
    >
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-br from-[#f8faff] via-white to-[#f5fbf1]" />

      <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-[420px] w-[420px] rounded-full bg-[#4066c9]/[0.08] blur-[110px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[420px] w-[420px] rounded-full bg-[#77ce49]/[0.08] blur-[110px]" />

      {/* subtle emergency glow */}

      <div className="pointer-events-none absolute right-[15%] top-[20%] -z-10 h-[250px] w-[250px] rounded-full bg-[#e5352a]/[0.025] blur-[90px]" />

      {/* Grid */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.022]"
        style={{
          backgroundImage:
            "linear-gradient(#4066c9 1px, transparent 1px), linear-gradient(90deg, #4066c9 1px, transparent 1px)",
          backgroundSize: "38px 38px",
        }}
      />

      {/* =====================================================
          CONTENT
      ===================================================== */}

      <div className="container relative mx-auto px-3 py-7 sm:px-6 sm:py-10 md:py-12 lg:px-8 lg:py-16 xl:py-20">
        <div className="grid items-center gap-9 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14 xl:gap-16">

          {/* =================================================
              CAROUSEL
          ================================================= */}

          <div className="order-1 min-w-0">
            <div className="relative mx-auto w-full max-w-[600px] lg:mx-0 lg:max-w-none">

              {/* Decorative dots */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-5 -top-5 hidden grid-cols-5 gap-2 opacity-20 sm:grid"
              >
                {Array.from({ length: 20 }).map((_, index) => (
                  <span
                    key={index}
                    className="h-1.5 w-1.5 rounded-full bg-[#4066c9]"
                  />
                ))}
              </div>

              {/* Outer glow */}

              <div className="pointer-events-none absolute -inset-3 rounded-[30px] bg-gradient-to-br from-[#4066c9]/10 via-white to-[#77ce49]/10 blur-2xl sm:-inset-5" />

              {/* =============================================
                  CAROUSEL CARD
              ============================================= */}

              {/* <div className="relative overflow-hidden rounded-[24px] border-[5px] border-white bg-white shadow-[0_20px_55px_rgba(38,59,114,0.14)] sm:rounded-[30px] sm:border-[7px]"> */}
                  <div className="relative overflow-hidden rounded-[24px] bg-transparent sm:rounded-[30px]">
                <Carousel
                  setApi={setApi}
                  plugins={[autoplay.current]}
                  opts={{
                    align: "start",
                    loop: true,
                  }}
                  className="group relative w-full"
                >
                  <CarouselContent>
                    {slides.map((slide, index) => (
                      <CarouselItem key={slide.src}>
                        {/* =====================================
                            IMAGE AREA
                        ===================================== */}

                       <div
  className="
    relative
    flex
    min-h-[360px]
    w-full
    items-center
    justify-center
    overflow-hidden
    rounded-[18px]
    bg-[#f3f6fb]
    sm:min-h-[430px]
    sm:rounded-[23px]
    md:min-h-[470px]
    lg:min-h-[500px]
    xl:min-h-[520px]
  "
>
                          {/* =================================
                              BACKGROUND IMAGE
                          ================================= */}

                          <Image
                            src={slide.src}
                            alt=""
                            fill
                            aria-hidden="true"
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="scale-[1.15] object-cover opacity-[0.07] blur-[25px]"
                          />

                          {/* soft gradient */}

                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#eef3fd]/80 via-white/40 to-[#f4f9f0]/80" />

                          {/* =================================
                              ACTUAL IMAGE
                          ================================= */}

                          {slide.type === "portrait" ? (
                            /*
                             * PORTRAIT
                             *
                             * Important:
                             * no fixed width stretching.
                             * Natural portrait ratio maintained.
                             */
                            <div
                              className="
                                relative z-10
                                h-[360px]
                                aspect-[4/5]
                                max-w-[85%]
                                overflow-hidden
                                sm:h-[430px]
                                md:h-[470px]
                                lg:h-[500px]
                                xl:h-[520px]
                              "
                            >
                              <Image
                                src={slide.src}
                                alt={slide.alt}
                                fill
                                priority={index === 0}
                                sizes="
                                  (max-width: 640px) 80vw,
                                  (max-width: 1024px) 60vw,
                                  430px
                                "
                                className="object-contain"
                              />
                            </div>
                          ) : (
                            /*
                             * LANDSCAPE
                             */
                            <div className="relative z-10 w-full px-1 sm:px-2">
                              <Image
                                src={slide.src}
                                alt={slide.alt}
                                width={slide.width}
                                height={slide.height}
                                priority={index === 0}
                                sizes="
                                  (max-width: 640px) 95vw,
                                  (max-width: 1024px) 85vw,
                                  50vw
                                "
                                className="h-auto max-h-[520px] w-full object-contain"
                              />
                            </div>
                          )}

                          {/* subtle bottom fade */}

                          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-[#263b72]/[0.035] to-transparent" />
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>

                  {/* =========================================
                      PREVIOUS
                  ========================================= */}

                  <CarouselPrevious
                    aria-label="Previous slide"
                    className="
                      absolute left-2 top-1/2 z-30
                      h-10 w-10
                      -translate-y-1/2
                      border border-[#4066c9]/10
                      bg-white/95
                      text-[#4066c9]
                      shadow-[0_8px_25px_rgba(38,59,114,0.16)]
                      backdrop-blur-xl
                      transition-all
                      hover:scale-105
                      hover:bg-[#4066c9]
                      hover:text-white
                      sm:left-3
                      sm:h-11
                      sm:w-11
                    "
                  />

                  {/* =========================================
                      NEXT
                  ========================================= */}

                  <CarouselNext
                    aria-label="Next slide"
                    className="
                      absolute right-2 top-1/2 z-30
                      h-10 w-10
                      -translate-y-1/2
                      border border-[#4066c9]/10
                      bg-white/95
                      text-[#4066c9]
                      shadow-[0_8px_25px_rgba(38,59,114,0.16)]
                      backdrop-blur-xl
                      transition-all
                      hover:scale-105
                      hover:bg-[#4066c9]
                      hover:text-white
                      sm:right-3
                      sm:h-11
                      sm:w-11
                    "
                  />
                </Carousel>

                {/* =============================================
                    SLIDER FOOTER
                ============================================= */}

                <div className="flex h-[42px] items-center justify-between gap-3 bg-white px-3 sm:h-[48px] sm:px-4">

                  {/* indicators */}

                  <div className="flex items-center gap-1.5">
                    {Array.from({ length: count }).map((_, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => api?.scrollTo(index)}
                        aria-label={`Go to slide ${index + 1}`}
                        aria-current={
                          current === index ? "true" : undefined
                        }
                        className={`h-2 rounded-full transition-all duration-300 ${
                          current === index
                            ? "w-7 bg-[#4066c9]"
                            : "w-2 bg-[#d9e0ef] hover:bg-[#9aaad0]"
                        }`}
                      />
                    ))}
                  </div>

                  {/* counter */}

                  <div className="flex items-center gap-1 text-[9px] font-black tracking-wider text-[#98a2b3] sm:text-[10px]">
                    <span className="text-[#4066c9]">
                      {String(current + 1).padStart(2, "0")}
                    </span>

                    <span>/</span>

                    <span>
                      {String(count || slides.length).padStart(2, "0")}
                    </span>
                  </div>
                </div>
              </div>

              {/* =============================================
                  EMERGENCY FLOATING CARD
              ============================================= */}

              <div className="absolute -bottom-5 left-5 z-30 hidden items-center gap-2.5 rounded-[14px] border border-[#e5352a]/10 bg-white/95 px-3.5 py-2.5 shadow-[0_12px_35px_rgba(38,59,114,0.16)] backdrop-blur-xl sm:flex">

                <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#e5352a]/10">
                  <Siren className="h-[17px] w-[17px] text-[#e5352a]" />
                </span>

                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e5352a] opacity-50" />

                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#e5352a]" />
                    </span>

                    <p className="text-[8px] font-black uppercase tracking-[0.1em] text-[#e5352a]">
                      Emergency
                    </p>
                  </div>

                  <p className="mt-0.5 text-[10px] font-black text-[#263b72]">
                    Available 24×7
                  </p>
                </div>
              </div>

              {/* =============================================
                  TRUST CARD
              ============================================= */}

              <div className="absolute -right-4 top-8 z-30 hidden items-center gap-2 rounded-[14px] border border-[#4066c9]/10 bg-white/95 px-3 py-2.5 shadow-[0_10px_30px_rgba(38,59,114,0.13)] backdrop-blur-xl md:flex">

                <span className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-[#4066c9]/10">
                  <ShieldCheck className="h-4 w-4 text-[#4066c9]" />
                </span>

                <div>
                  <p className="text-[8px] font-semibold text-[#98a2b3]">
                    Medical Support
                  </p>

                  <p className="text-[10px] font-black text-[#263b72]">
                    Trusted Care
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* =================================================
              HERO CONTENT
          ================================================= */}

          <div className="order-2 text-center lg:text-left">

            {/* ===============================================
                EMERGENCY BADGE
            =============================================== */}

            <div
              className="
                inline-flex
                items-center
                gap-2
                rounded-full
                border border-[#e5352a]/15
                bg-[#fff4f3]
                px-3.5 py-2
                shadow-[0_4px_14px_rgba(229,53,42,0.06)]
                sm:px-4
              "
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e5352a] opacity-30" />

                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#e5352a]" />
              </span>

              <Siren className="h-3.5 w-3.5 text-[#e5352a]" />

              <span className="text-[9px] font-black uppercase tracking-[0.12em] text-[#d73228] sm:text-[10px]">
                Emergency Services Available 24×7
              </span>
            </div>

            {/* ===============================================
                HEADING
            =============================================== */}

            <h1
              className="
                mx-auto mt-5
                max-w-[680px]
                text-[32px]
                font-black
                leading-[1.06]
                tracking-[-0.04em]
                text-[#263b72]
                min-[390px]:text-[35px]
                sm:text-[44px]
                lg:mx-0
                lg:text-[48px]
                xl:text-[56px]
              "
            >
              Advanced Emergency
              <span className="block text-[#4066c9]">
                &amp; Critical Care
              </span>

              <span className="mt-1.5 block text-[#5cb832]">
                in Gopalganj
              </span>
            </h1>

            {/* ===============================================
                DESCRIPTION
            =============================================== */}

            <p className="mx-auto mt-5 max-w-[590px] text-[12px] font-medium leading-6 text-[#667085] sm:text-[14px] sm:leading-7 lg:mx-0 lg:text-[15px]">
              Umar Emergency Clinic &amp; Diagnostic Centre provides
              round-the-clock emergency support with ICU, ventilator,
              general surgery, maternity care and ambulance services —
              all under one roof.
            </p>

            {/* ===============================================
                SERVICES
            =============================================== */}

            <div className="mt-6 grid grid-cols-1 gap-2.5 min-[400px]:grid-cols-3 lg:max-w-[600px]">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className={`
                    group
                    flex items-center
                    justify-center
                    gap-2
                    rounded-[13px]
                    border border-[#4066c9]/[0.08]
                    bg-white
                    px-2.5 py-3
                    shadow-[0_5px_18px_rgba(38,59,114,0.05)]
                    transition-all duration-300
                    hover:-translate-y-0.5
                    hover:shadow-[0_10px_25px_rgba(38,59,114,0.09)]
                    lg:justify-start
                    ${item.hover}
                  `}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] ${item.iconBg}`}
                  >
                    <item.icon
                      className={`h-4 w-4 ${item.iconColor}`}
                      aria-hidden="true"
                    />
                  </span>

                  <span className="text-left text-[9px] font-black leading-4 text-[#344054] sm:text-[10px]">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            {/* ===============================================
                CTA
            =============================================== */}

            <div className="mt-7 flex flex-col gap-2.5 min-[400px]:flex-row min-[400px]:justify-center sm:gap-3 lg:justify-start">

              {/* EMERGENCY CALL */}

              <a
                href={`tel:${PHONE_NUMBER}`}
                className="
                  group
                  inline-flex
                  min-h-[54px]
                  items-center
                  justify-center
                  gap-2.5
                  rounded-[13px]
                  bg-[#e5352a]
                  px-5
                  text-[12px]
                  font-black
                  text-white
                  shadow-[0_10px_25px_rgba(229,53,42,0.24)]
                  transition-all duration-300
                  hover:-translate-y-0.5
                  hover:bg-[#cf2f26]
                  hover:shadow-[0_14px_30px_rgba(229,53,42,0.30)]
                  hover:no-underline
                  sm:px-6
                  sm:text-[13px]
                "
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-white/15">
                  <Phone className="h-4 w-4" />
                </span>

                <span>
                  <span className="block text-[7px] font-bold uppercase tracking-wider text-white/70">
                    Emergency Call
                  </span>

                  <span className="block">
                    {PHONE_DISPLAY}
                  </span>
                </span>
              </a>

              {/* WHATSAPP */}

              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  group
                  inline-flex
                  min-h-[54px]
                  items-center
                  justify-center
                  gap-2.5
                  rounded-[13px]
                  bg-[#5cb832]
                  px-5
                  text-[12px]
                  font-black
                  text-white
                  shadow-[0_10px_25px_rgba(92,184,50,0.22)]
                  transition-all duration-300
                  hover:-translate-y-0.5
                  hover:bg-[#50a92d]
                  hover:shadow-[0_14px_30px_rgba(92,184,50,0.28)]
                  hover:no-underline
                  sm:px-6
                  sm:text-[13px]
                "
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-white/15">
                  <FaWhatsapp className="text-[17px]" />
                </span>

                <span className="text-left">
                  <span className="block text-[7px] font-bold uppercase tracking-wider text-white/70">
                    Quick Booking
                  </span>

                  <span className="block">
                    WhatsApp Us
                  </span>
                </span>

                <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>

            {/* ===============================================
                EMERGENCY QUICK NOTICE
            =============================================== */}

            <div className="mx-auto mt-5 max-w-[600px] rounded-[13px] border border-[#e5352a]/10 bg-[#fff8f7] px-3.5 py-3 lg:mx-0">
              <div className="flex items-center justify-center gap-2.5 lg:justify-start">

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] bg-[#e5352a]/10">
                  <Activity className="h-4 w-4 text-[#e5352a]" />
                </span>

                <div className="text-left">
                  <p className="text-[9px] font-black text-[#263b72] sm:text-[10px]">
                    Need immediate medical attention?
                  </p>

                  <p className="mt-0.5 text-[7px] font-medium text-[#667085] sm:text-[8px]">
                    Emergency, ICU, ventilator &amp; ambulance support available
                    round the clock.
                  </p>
                </div>
              </div>
            </div>

            {/* ===============================================
                LOCATION
            =============================================== */}

            <div className="mx-auto mt-5 flex max-w-[600px] flex-col items-center gap-3 border-t border-[#4066c9]/10 pt-4 sm:flex-row sm:justify-center sm:gap-5 lg:mx-0 lg:justify-start">

              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-[#4066c9]/10">
                  <MapPin className="h-3.5 w-3.5 text-[#4066c9]" />
                </span>

                <span className="text-[9px] font-bold text-[#667085] sm:text-[10px]">
                  Jangaliya Mor, Janta Cinema Road, Gopalganj
                </span>
              </div>

              <span className="hidden h-4 w-px bg-[#4066c9]/15 sm:block" />

              <div className="flex items-center gap-1.5">
                <Stethoscope className="h-3.5 w-3.5 text-[#5cb832]" />

                <span className="text-[9px] font-black text-[#4b932a] sm:text-[10px]">
                  Trusted Medical Care
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================
          BOTTOM BRAND LINE
      ===================================================== */}

      <div className="relative h-[3px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#4066c9] via-[#5cb832] to-[#e5352a]" />
      </div>
    </section>
  );
}