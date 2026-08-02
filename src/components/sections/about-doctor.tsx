'use client';

import React from 'react';
import Image from 'next/image';
import {
  CheckCircle2,
  Clock3,
  ShieldCheck,
  Stethoscope,
  HeartPulse,
  ArrowRight,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useInView } from 'react-intersection-observer';

const listItems = [
  'General Physician — B.A.M.S., EMT (Agra)',
  'Specialist in Stomach, Chest & Gynaecological Care',
  'Treats fever, typhoid, dengue, malaria & liver problems',
  '24×7 available for emergency, ICU & ventilator care',
];

const WHATSAPP_LINK =
  'https://wa.me/918873734019?text=Hello! I would like to book an appointment with Dr. R. Alam at Umar Emergency Clinic.';

const AboutDoctor = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.12,
  });

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-[#f5f8ff] py-14 sm:py-16 lg:py-24"
    >
      {/* Background Decorations */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#4066c9]/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-[#77ce49]/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-52 w-52 -translate-x-1/2 rounded-full bg-[#fa3c30]/5 blur-3xl"
      />

      <div className="container relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
          
          {/* ================= IMAGE ================= */}
          <div
            className={`transition-all duration-1000 ease-out ${
              inView
                ? 'translate-x-0 opacity-100'
                : '-translate-x-10 opacity-0'
            }`}
          >
            <div className="relative mx-auto max-w-[470px] lg:mx-0">
              
              {/* Decorative Dots */}
              <div
                aria-hidden="true"
                className="absolute -left-7 -top-7 hidden grid-cols-5 gap-2 opacity-30 sm:grid"
              >
                {Array.from({ length: 20 }).map((_, index) => (
                  <span
                    key={index}
                    className="h-1.5 w-1.5 rounded-full bg-[#4066c9]"
                  />
                ))}
              </div>

              {/* Main glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-5 rounded-[40px] bg-gradient-to-br from-[#4066c9]/20 via-[#77ce49]/10 to-[#4066c9]/5 blur-2xl"
              />

              {/* Image Card */}
              <div className="relative overflow-hidden rounded-[32px] border-[6px] border-white bg-white shadow-[0_25px_70px_rgba(47,86,181,0.18)]">
                <div className="relative aspect-[439/560] w-full overflow-hidden bg-[#eaf0fc]">
                  <Image
                    src="/images/dr-alam.jpg"
                    alt="Dr. R. Alam, General Physician at Umar Emergency Clinic"
                    fill
                    priority
                    sizes="(max-width: 768px) 90vw, 470px"
                    className="object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                  />

                  {/* Bottom Gradient */}
                  <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#18367f]/80 via-[#244b9e]/25 to-transparent" />

                  {/* Doctor Name */}
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-xl font-extrabold text-white sm:text-2xl">
                      Dr. R. Alam
                    </p>

                    <p className="mt-0.5 text-xs font-semibold text-[#c9f4ad] sm:text-sm">
                      General Physician · B.A.M.S., EMT
                    </p>
                  </div>
                </div>
              </div>

              {/* 24/7 Floating Card */}
              <div className="absolute -right-2 top-8 rounded-2xl border border-white/80 bg-white/95 p-3 shadow-xl backdrop-blur-md sm:-right-7 sm:p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#5cb832]/15">
                    <Clock3 className="h-5 w-5 text-[#55ad30]" />
                  </div>

                  <div>
                    <p className="text-xs font-medium text-[#6b7280]">
                      Available
                    </p>
                    <p className="text-sm font-extrabold text-[#263b72]">
                      24 × 7
                    </p>
                  </div>
                </div>
              </div>

              {/* Trusted Card */}
              <div className="absolute -bottom-5 left-3 rounded-2xl border border-white/80 bg-white/95 px-4 py-3 shadow-xl backdrop-blur-md sm:-left-7 sm:px-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#4066c9]/10">
                    <ShieldCheck className="h-5 w-5 text-[#4066c9]" />
                  </div>

                  <div>
                    <p className="text-xs font-medium text-[#6b7280]">
                      Patient Care
                    </p>
                    <p className="text-sm font-extrabold text-[#263b72]">
                      Trusted Treatment
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ================= CONTENT ================= */}
          <div
            className={`transition-all delay-150 duration-1000 ease-out ${
              inView
                ? 'translate-x-0 opacity-100'
                : 'translate-x-10 opacity-0'
            }`}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#5cb832]/20 bg-[#5cb832]/10 px-4 py-2">
              <Stethoscope className="h-4 w-4 text-[#55ad30]" />

              <span className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#4a9b29]">
                Meet Our Doctor
              </span>
            </div>

            {/* Heading */}
            <h2 className="mt-5 text-3xl font-black leading-[1.1] tracking-tight text-[#263b72] sm:text-4xl lg:text-[46px]">
              Dedicated Care With
              <span className="mt-1 block text-[#4066c9]">
                Dr. R. Alam
              </span>
            </h2>

            {/* Qualification */}
            <div className="mt-5 flex items-start gap-3">
              <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#4066c9]/10">
                <HeartPulse className="h-[18px] w-[18px] text-[#4066c9]" />
              </div>

              <div>
                <p className="font-bold text-[#263b72]">
                  General Physician
                </p>

                <p className="mt-0.5 text-sm font-medium text-[#667085] sm:text-base">
                  B.A.M.S., EMT (Agra) · Stomach, Chest &amp; Gynaecology
                  Specialist
                </p>
              </div>
            </div>

            {/* Description */}
            <p className="mt-6 max-w-xl text-sm leading-7 text-[#667085] sm:text-base">
              Providing compassionate medical care with dedicated attention
              to every patient. From general health concerns to emergency
              medical support, get reliable care when you need it most.
            </p>

            {/* List */}
            <div className="mt-7 grid gap-3">
              {listItems.map((item, index) => (
                <div
                  key={index}
                  className="group flex items-start gap-3 rounded-2xl border border-[#4066c9]/10 bg-white px-4 py-3.5 shadow-[0_5px_20px_rgba(47,86,181,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#5cb832]/25 hover:shadow-[0_12px_30px_rgba(47,86,181,0.10)]"
                >
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#5cb832]/10 transition-colors duration-300 group-hover:bg-[#5cb832]/15">
                    <CheckCircle2
                      className="h-4 w-4 text-[#5cb832]"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="text-sm font-medium leading-6 text-[#344054] sm:text-[15px]">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA Area */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Book an appointment with Dr. R. Alam on WhatsApp"
                className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl bg-[#5cb832] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_10px_25px_rgba(92,184,50,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#4da028] hover:shadow-[0_15px_30px_rgba(92,184,50,0.35)] hover:no-underline sm:text-base"
              >
                <FaWhatsapp className="h-5 w-5" />

                Book Appointment

                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <div className="flex items-center justify-center gap-2 sm:justify-start">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5cb832] opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#5cb832]" />
                </span>

                <span className="text-xs font-semibold text-[#667085] sm:text-sm">
                  Available for emergency care
                </span>
              </div>
            </div>

            {/* Small Trust Footer */}
            <div className="mt-7 border-t border-[#4066c9]/10 pt-5">
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-[#667085] sm:text-sm">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#5cb832]" />
                  Emergency Care
                </span>

                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#5cb832]" />
                  ICU &amp; Ventilator Support
                </span>

                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#5cb832]" />
                  24×7 Support
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutDoctor;