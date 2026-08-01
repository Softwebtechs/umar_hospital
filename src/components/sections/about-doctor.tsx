'use client';
import React from 'react';
import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useInView } from 'react-intersection-observer';

const listItems = [
  'General Physician — B.A.M.S., EMT (Agra)',
  'Specialist in Stomach, Chest & Gynaecological Care',
  'Treats fever, typhoid, dengue, malaria & liver problems',
  '24×7 available for emergency, ICU, NICU & ventilator care',
];

const WHATSAPP_LINK =
  'https://wa.me/918873734019?text=Hello! I would like to book an appointment with Dr. R. Alam at Umar Emergency Clinic.';

const AboutDoctor = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section ref={ref} className="bg-[#eef3fd] py-12 md:py-16 lg:py-20">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col-reverse items-center gap-8 lg:flex-row lg:gap-14">
          {/* Text */}
          <div
            className={`w-full transition-all duration-700 lg:w-1/2 ${
              inView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <span className="inline-block rounded-full bg-[#5cb832]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#4da028]">
              Meet Our Doctor
            </span>

            <h2 className="mt-3 font-extrabold leading-tight text-[#2f56b5]">Dr. R. Alam</h2>

            <p className="mt-2 text-base font-semibold leading-relaxed text-[#5cb832] sm:text-lg">
              General Physician · B.A.M.S., EMT (Agra)
              <span className="mt-1 block text-[#5b6472]">
                Stomach, Chest &amp; Gynaecology Specialist
              </span>
            </p>

            <ul className="mt-6 space-y-3">
              {listItems.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 rounded-xl border border-[#4066c9]/10 bg-white p-3.5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#5cb832]" aria-hidden="true" />
                  <p className="text-sm leading-relaxed text-[#1f2937] sm:text-base">{item}</p>
                </li>
              ))}
            </ul>

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#5cb832] px-6 py-3 text-base font-bold text-white shadow-lg transition-transform hover:scale-[1.03] hover:bg-[#4da028] hover:no-underline"
            >
              <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
              Book Appointment
            </a>
          </div>

          {/* Image */}
          <div
            className={`flex w-full justify-center transition-all duration-700 lg:w-1/2 lg:justify-end ${
              inView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[400px]">
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-[#4066c9]/20 via-[#77ce49]/20 to-[#fa3c30]/20 blur-xl" />
              <Image
                src="/images/dr-alam.jpg"
                alt="Dr. R. Alam, General Physician at Umar Emergency Clinic"
                width={439}
                height={600}
                className="relative h-auto w-full rounded-3xl border-4 border-white shadow-2xl"
              />
              <div className="relative -mt-8 mx-auto w-fit rounded-xl bg-[#2f56b5] px-5 py-2.5 text-center shadow-lg">
                <p className="text-sm font-bold text-white">Dr. R. Alam</p>
                <p className="text-[11px] font-semibold text-[#a8e37f]">General Physician</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutDoctor;
