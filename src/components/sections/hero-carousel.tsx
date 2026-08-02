"use client";

import * as React from "react";
import Image from "next/image";
import { Phone, Siren, HeartPulse, Ambulance, ShieldCheck } from "lucide-react";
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

// Intrinsic sizes differ a lot (portrait poster vs landscape brochure photo), so each
// slide is rendered as its own card sized to the image instead of being letterboxed
// inside one fixed frame.
const slides = [
  {
    src: "/images/poster-icu-nicu.jpg",
    alt: "Umar Emergency Clinic — ICU, NICU, ventilator and free operation facilities",
    width: 1080,
    height: 1350,
  },
  {
    src: "/images/poster-services.jpg",
    alt: "Umar Emergency Clinic — our facilities and services",
    width: 1599,
    height: 899,
  },
];

const highlights = [
  { icon: Siren, label: "24×7 Emergency" },
  { icon: HeartPulse, label: "ICU · NICU · Ventilator" },
  { icon: Ambulance, label: "24×7 Ambulance" },
];

const WHATSAPP_LINK =
  "https://wa.me/918873734019?text=Hello! I would like to book an appointment with a doctor at Umar Emergency Clinic.";

export default function HeroCarousel() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);

  const plugin = React.useRef(
    Autoplay({ delay: 4500, stopOnInteraction: false, stopOnMouseEnter: true })
  );

  React.useEffect(() => {
    if (!api) return;

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());

    const onSelect = () => setCurrent(api.selectedScrollSnap());
    api.on("select", onSelect);

    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-gradient-to-br from-[#2f56b5] via-[#3a5fc0] to-[#1e3f92]"
      aria-label="Umar Emergency Clinic introduction"
    >
      {/* Decorative blurred blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#77ce49]/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-[#fa3c30]/20 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-white/5 blur-3xl" />

      <div className="container relative mx-auto py-8 md:py-12 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          {/* ── Photo slider comes first ── */}
          <div className="order-1 w-full">
            <div className="relative mx-auto w-full max-w-[520px] lg:max-w-none">
              <Carousel
                setApi={setApi}
                plugins={[plugin.current]}
                opts={{ align: "start", loop: true }}
                className="group relative w-full"
              >
                <CarouselContent>
                  {slides.map((slide, index) => (
                    <CarouselItem key={slide.src}>
                      <div className="flex h-[340px] items-center justify-center sm:h-[420px] lg:h-[500px]">
                        <Image
                          src={slide.src}
                          alt={slide.alt}
                          width={slide.width}
                          height={slide.height}
                          className="max-h-full w-auto max-w-full rounded-2xl object-contain shadow-2xl ring-1 ring-white/40"
                          priority={index === 0}
                          sizes="(max-width: 1024px) 92vw, 46vw"
                        />
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>

                <CarouselPrevious className="absolute left-2 top-1/2 z-10 h-10 w-10 -translate-y-1/2 border-none bg-white/90 text-[#2f56b5] opacity-0 shadow-lg transition-opacity hover:bg-white group-hover:opacity-100 focus-visible:opacity-100 max-lg:opacity-100 sm:left-3" />
                <CarouselNext className="absolute right-2 top-1/2 z-10 h-10 w-10 -translate-y-1/2 border-none bg-white/90 text-[#2f56b5] opacity-0 shadow-lg transition-opacity hover:bg-white group-hover:opacity-100 focus-visible:opacity-100 max-lg:opacity-100 sm:right-3" />
              </Carousel>

              {/* Slide indicators */}
              <div className="mt-5 flex items-center justify-center gap-2.5">
                {Array.from({ length: count }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => api?.scrollTo(index)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      current === index
                        ? "w-8 bg-gradient-to-r from-[#77ce49] to-[#a8e37f] shadow"
                        : "w-2.5 bg-white/45 hover:bg-white/75"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* ── Copy second ── */}
          <div className="order-2 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#e5352a] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
              </span>
              Emergency Open Now
            </span>

            <h1 className="mt-4 font-extrabold leading-tight text-white">
              24×7 Emergency &amp; Critical Care
              <span className="mt-1 block bg-gradient-to-r from-[#a8e37f] via-[#77ce49] to-[#a8e37f] bg-clip-text text-transparent">
                in Gopalganj
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-base text-white/90 sm:text-lg lg:mx-0">
              Umar Emergency Clinic &amp; Diagnostic Centre — modern ICU, NICU, ventilator support,
              general surgery, maternity care and round-the-clock ambulance service, all under one roof.
            </p>

            {/* Highlights */}
            <ul className="mt-6 flex flex-wrap justify-center gap-2 sm:gap-3 lg:justify-start">
              {highlights.map((item) => (
                <li
                  key={item.label}
                  className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-2 text-xs font-semibold text-white ring-1 ring-white/20 backdrop-blur-sm sm:text-sm"
                >
                  <item.icon className="h-4 w-4 text-[#a8e37f]" aria-hidden="true" />
                  {item.label}
                </li>
              ))}
            </ul>

            {/* CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <a
                href="tel:+919006884451"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#e5352a] to-[#fa3c30] px-6 py-3.5 text-base font-bold text-white shadow-lg transition-transform hover:scale-[1.03] hover:brightness-105 hover:no-underline"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call +91 90068 84451
              </a>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#5cb832] to-[#77ce49] px-6 py-3.5 text-base font-bold text-white shadow-lg transition-transform hover:scale-[1.03] hover:brightness-105 hover:no-underline"
              >
                <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                WhatsApp Us
              </a>
            </div>

            <p className="mt-5 inline-flex items-center gap-2 text-xs text-white/70">
              <ShieldCheck className="h-4 w-4 text-[#a8e37f]" aria-hidden="true" />
              Jangaliya Mor, Janta Cinema Road, Gopalganj
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
