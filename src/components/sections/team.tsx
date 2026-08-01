'use client';
import Image from "next/image";
import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import { Phone } from "lucide-react";

type DoctorCardProps = {
  image: string;
  name: string;
  role: string;
  role1?: string;
  education: string;
  featured?: boolean;
};

const doctors: DoctorCardProps[] = [
  {
    image: "/images/dr-alam.jpg",
    name: "Dr. R. Alam",
    education: "B.A.M.S., EMT (Agra)",
    role: "General Physician",
    role1: "Stomach, Chest & Gynaecology Specialist",
    featured: true,
  },
  {
    image: "/images/dr-mishra.jpg",
    name: "Dr. R. N. Mishra",
    education: "B.A.M.S. (Patna)",
    role: "Physician & Surgeon",
  },
];

const WHATSAPP_LINK =
  "https://wa.me/918873734019?text=Hello! I would like to book an appointment with a doctor at Umar Emergency Clinic.";

const DoctorCard = ({ image, name, role, role1, education, featured }: DoctorCardProps) => (
  <div
    className={`flex flex-col items-center rounded-3xl p-5 text-center shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:p-6 ${
      featured
        ? "border-2 border-[#5cb832] bg-gradient-to-b from-[#f1f7ec] to-white"
        : "border-2 border-transparent bg-white hover:border-[#4066c9]/30"
    }`}
  >
    <div className="relative mb-4 aspect-square w-full max-w-[260px] overflow-hidden rounded-2xl">
      <Image
        src={image}
        alt={`${name}, ${role} at Umar Emergency Clinic`}
        fill
        sizes="(max-width: 640px) 80vw, (max-width: 1024px) 40vw, 260px"
        className={`object-cover shadow-md ${
          featured ? "ring-4 ring-[#5cb832]" : "ring-2 ring-[#4066c9]/30"
        }`}
      />
    </div>

    <h3 className={`font-extrabold ${featured ? "text-[#2f56b5]" : "text-[#2f56b5]"}`}>{name}</h3>

    <p
      className={`mt-1.5 inline-block rounded-lg px-3 py-1 text-sm font-bold ${
        featured ? "bg-[#5cb832]/15 text-[#4da028]" : "text-[#5b6472] italic"
      }`}
    >
      {education}
    </p>

    <p className="mt-2 text-sm font-semibold text-[#1f2937] sm:text-base">{role}</p>
    {role1 && <p className="mt-1 text-sm text-[#5b6472]">{role1}</p>}

    <div className="mt-5 flex w-full flex-col gap-2 sm:flex-row sm:justify-center">
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#5cb832] px-5 py-2.5 text-sm font-bold text-white shadow transition-all hover:bg-[#4da028] hover:shadow-lg hover:no-underline"
      >
        <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
        Book Appointment
      </a>
      <a
        href="tel:+919006884451"
        className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#2f56b5] px-5 py-2.5 text-sm font-bold text-[#2f56b5] transition-all hover:bg-[#2f56b5] hover:text-white hover:no-underline"
      >
        <Phone className="h-4 w-4" aria-hidden="true" />
        Call
      </a>
    </div>
  </div>
);

const Team = () => {
  return (
    <section className="bg-[#eef3fd] py-12 md:py-16 lg:py-20" id="team">
      <div className="container mx-auto">
        <div className="mb-10 text-center md:mb-12">
          <span className="inline-block rounded-full bg-[#4066c9]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#2f56b5]">
            Our Team
          </span>
          <h2 className="mt-3 font-extrabold text-[#1f2937]">
            Our <span className="text-[#2f56b5]">Doctors</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#5b6472] sm:text-base">
            Trusted care for general medicine, surgery, women&apos;s health and emergency treatment.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.name} {...doctor} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
