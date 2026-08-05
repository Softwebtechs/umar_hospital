import Image from "next/image";
import {
  GraduationCap,
  Stethoscope,
  Scissors,
  Activity,
  HeartPulse,
  ShieldCheck,
  Building2,
  BadgeCheck,
  Clock3,
  Phone,
  Siren,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

/* =========================================================
   DOCTORS DATA
========================================================= */

const doctors = [
  /* =======================================================
     DR. R. ALAM
  ======================================================= */

  {
    name: "Dr. R. Alam",
    designation: "General Physician",
    image: "/images/dr-alam.jpg",

    badge: "General Physician",
    emergency: true,

    subtitle:
      "B.A.M.S., EMT (Agra) · Stomach, Chest & Gynaecology Specialist",

    description:
      "Providing compassionate medical care with dedicated attention to every patient. From general health concerns to emergency medical support, get reliable care when you need it most.",

    qualifications: [
      {
        icon: GraduationCap,
        text: "General Physician — B.A.M.S., EMT (Agra)",
      },
      {
        icon: Stethoscope,
        text: "Specialist in Stomach, Chest & Gynaecological Care",
      },
      {
        icon: Activity,
        text: "Treats fever, typhoid, dengue, malaria & liver problems",
      },
      {
        icon: HeartPulse,
        text: "24×7 available for emergency, ICU & ventilator care",
      },
    ],
  },

  /* =======================================================
     DR. R. N. MISHRA
  ======================================================= */

  {
    name: "Dr. R. N. Mishra",
    designation: "Physician & Surgeon",
    image: "/images/dr-mishra.jpg",

    badge: "Senior Consultant",
    emergency: false,

    subtitle: "M.B.B.S., M.S. · Physician & Surgeon",

    description:
      "Experienced physician and surgeon providing comprehensive medical and surgical care with a patient-first approach.",

    qualifications: [
      {
        icon: GraduationCap,
        text: "M.B.B.S., M.S.",
      },
      {
        icon: Stethoscope,
        text: "Physician & Surgeon",
      },
      {
        icon: Scissors,
        text: "General Surgery — Hydrocele, Hernia, Appendix, Gallbladder & Urinary Stones",
      },
      {
        icon: Activity,
        text: "Tumor & Uterus Tumor Treatment, Caesarean & General Operations",
      },
    ],
  },

  /* =======================================================
     DR. SHASHI RAMAN
  ======================================================= */

  {
    name: "Dr. Shashi Raman",
    designation: "General Physician & Critical Care",
    image: "/images/dr-shashi-raman.jpg",

    badge: "Critical Care Specialist",
    emergency: true,

    subtitle: "MBBS, MD, CU · General Physician & Critical Care",

    description:
      "General physician focused on comprehensive medical management and critical care support for patients requiring close monitoring.",

    qualifications: [
      {
        icon: GraduationCap,
        text: "MBBS, MD, CU",
      },
      {
        icon: Building2,
        text: "Ex. SRRR Hospital, New Delhi",
      },
      {
        icon: Building2,
        text: "Ex. UMA Hospital, Patna",
      },
      {
        icon: HeartPulse,
        text: "General Physician & Critical Care",
      },
    ],
  },
];

/* =========================================================
   CONTACT
========================================================= */

const PHONE_NUMBER = "+919006884451";

const WHATSAPP_NUMBER = "918873734019";

const createWhatsAppLink = (doctorName: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello! I would like to book an appointment with ${doctorName} at Umar Emergency Clinic.`
  )}`;

/* =========================================================
   COMPONENT
========================================================= */

const DoctorIntro = () => {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-white py-14 sm:py-10 lg:py-12 xl:py-14"
    >
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-b from-white via-[#f8faff] to-white" />

      {/* Blue Glow */}

      <div className="pointer-events-none absolute -left-40 top-32 -z-10 h-[400px] w-[400px] rounded-full bg-[#4066c9]/[0.07] blur-[100px]" />

      {/* Green Glow */}

      <div className="pointer-events-none absolute -right-40 bottom-20 -z-10 h-[400px] w-[400px] rounded-full bg-[#77ce49]/[0.07] blur-[100px]" />

      {/* Grid Pattern */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.018]"
        style={{
          backgroundImage:
            "linear-gradient(#4066c9 1px, transparent 1px), linear-gradient(90deg, #4066c9 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* =====================================================
          CONTAINER
      ===================================================== */}

      <div className="container relative mx-auto max-w-[1450px] px-3 sm:px-6 lg:px-8">
        {/* ===================================================
            SECTION HEADING
        =================================================== */}

        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12 lg:mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#4066c9]/15 bg-[#4066c9]/[0.06] px-4 py-2 shadow-sm">
            <Stethoscope className="h-3.5 w-3.5 text-[#4066c9]" />

            <span className="text-[10px] font-black uppercase tracking-[0.15em] text-[#3154a5] sm:text-xs">
              Meet Our Doctors
            </span>
          </div>

          <h2 className="mt-4 text-[30px] font-black leading-tight tracking-[-0.03em] text-[#263b72] sm:text-[38px] lg:text-[44px]">
            Experienced Doctors.
            <span className="block text-[#4066c9]">
              Dedicated Patient Care.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[13px] font-medium leading-6 text-[#667085] sm:text-[15px] sm:leading-7">
            Meet our experienced medical team providing general medicine,
            surgical care, emergency treatment and critical care support for
            patients and families in Gopalganj.
          </p>

          <div className="mx-auto mt-5 flex items-center justify-center gap-1.5">
            <span className="h-1.5 w-8 rounded-full bg-[#4066c9]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#77ce49]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#77ce49]/50" />
          </div>
        </div>

        {/* ===================================================
            DOCTOR CARDS
        =================================================== */}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-6 xl:gap-7">
          {doctors.map((doctor) => (
            <article
              key={doctor.name}
              className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-[#4066c9]/10 bg-white shadow-[0_12px_40px_rgba(38,59,114,0.08)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#4066c9]/20 hover:shadow-[0_22px_55px_rgba(38,59,114,0.14)] sm:rounded-[30px]"
            >
              {/* =============================================
                  IMAGE AREA
              ============================================= */}

              <div className="relative overflow-hidden bg-gradient-to-br from-[#edf3ff] via-[#f8faff] to-[#f0f8eb]">
                {/* Decoration */}

                <div className="pointer-events-none absolute -left-14 -top-14 h-40 w-40 rounded-full bg-[#4066c9]/10 blur-2xl" />

                <div className="pointer-events-none absolute -bottom-14 -right-14 h-40 w-40 rounded-full bg-[#77ce49]/10 blur-2xl" />

                {/* Doctor Image */}

                <div className="relative mx-auto h-[350px] w-full overflow-hidden sm:h-[400px] md:h-[370px] lg:h-[350px] xl:h-[400px]">
                  <Image
                    src={doctor.image}
                    alt={`${doctor.name} — ${doctor.designation} at Umar Emergency Clinic`}
                    fill
                    sizes="(max-width: 768px) 95vw, (max-width: 1024px) 48vw, 32vw"
                    className="object-contain object-bottom transition-transform duration-700 group-hover:scale-[1.025]"
                  />
                </div>

                {/* Bottom Overlay */}

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#172b62]/95 via-[#263b72]/55 to-transparent" />

                {/* ===========================================
                    TOP BADGE
                =========================================== */}

                <div className="absolute left-4 top-4 z-10 flex items-center gap-1.5 rounded-full border border-white/70 bg-white/95 px-3 py-1.5 shadow-lg backdrop-blur-md">
                  <BadgeCheck className="h-3.5 w-3.5 text-[#5cb832]" />

                  <span className="text-[9px] font-black uppercase tracking-[0.07em] text-[#3154a5]">
                    {doctor.badge}
                  </span>
                </div>

                {/* ===========================================
                    EMERGENCY BADGE
                =========================================== */}

                {doctor.emergency && (
                  <div className="absolute right-4 top-4 z-10 flex items-center gap-1.5 rounded-full bg-[#e5352a] px-3 py-1.5 shadow-[0_5px_15px_rgba(229,53,42,0.25)]">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60" />

                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
                    </span>

                    <span className="text-[8px] font-black uppercase tracking-[0.08em] text-white">
                      Emergency Care
                    </span>
                  </div>
                )}

                {/* ===========================================
                    NAME
                =========================================== */}

                <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
                  <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#b9ef9c]">
                    Umar Emergency Clinic
                  </p>

                  <h3 className="mt-1 text-[23px] font-black leading-tight tracking-[-0.025em] text-white sm:text-[26px]">
                    {doctor.name}
                  </h3>

                  <p className="mt-1 text-[11px] font-bold text-white/90 sm:text-[12px]">
                    {doctor.designation}
                  </p>

                  {/* Available */}

                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1.5 backdrop-blur-md">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#a8e37f] opacity-60" />

                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#a8e37f]" />
                    </span>

                    <span className="text-[8px] font-black uppercase tracking-wide text-white">
                      Available for Patient Care
                    </span>
                  </div>
                </div>
              </div>

              {/* =============================================
                  CONTENT
              ============================================= */}

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                {/* ===========================================
                    EDUCATION / SPECIALITY
                =========================================== */}

                <div className="rounded-xl border border-[#4066c9]/10 bg-gradient-to-r from-[#f4f7ff] to-[#f7fbf4] px-3.5 py-3">
                  <p className="text-[10px] font-extrabold leading-5 text-[#3154a5] sm:text-[11px]">
                    {doctor.subtitle}
                  </p>
                </div>

                {/* Description */}

                <p className="mt-4 text-[12px] font-medium leading-6 text-[#667085] sm:text-[13px]">
                  {doctor.description}
                </p>

                <div className="my-5 h-px bg-gradient-to-r from-[#4066c9]/5 via-[#4066c9]/15 to-transparent" />

                {/* ===========================================
                    QUALIFICATIONS HEADING
                =========================================== */}

                <div className="mb-4 flex items-center gap-2">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#4066c9]/[0.07]">
                    <GraduationCap className="h-4 w-4 text-[#4066c9]" />
                  </span>

                  <h4 className="text-[11px] font-black uppercase tracking-[0.04em] text-[#263b72] sm:text-[12px]">
                    Qualifications &amp; Expertise
                  </h4>
                </div>

                {/* ===========================================
                    QUALIFICATIONS
                =========================================== */}

                <ul className="space-y-2.5">
                  {doctor.qualifications.map((item, index) => (
                    <li
                      key={`${doctor.name}-${index}`}
                      className="group/item flex items-start gap-3 rounded-xl border border-[#4066c9]/[0.07] bg-[#f8faff] p-3 transition-all duration-300 hover:border-[#4066c9]/15 hover:bg-[#f4f7ff]"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white shadow-[0_2px_8px_rgba(38,59,114,0.06)]">
                        <item.icon
                          className={`h-4 w-4 ${
                            doctor.emergency && index === 3
                              ? "text-[#e5352a]"
                              : "text-[#5cb832]"
                          }`}
                          aria-hidden="true"
                        />
                      </span>

                      <span className="pt-1 text-[11px] font-semibold leading-[1.65] text-[#475467] sm:text-[12px]">
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* ===========================================
                    EMERGENCY AVAILABILITY
                =========================================== */}

                {doctor.emergency && (
                  <div className="mt-4 flex items-center gap-3 rounded-xl border border-[#e5352a]/10 bg-[#fff5f4] p-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#e5352a]/10">
                      <Siren className="h-4 w-4 text-[#e5352a]" />
                    </span>

                    <div>
                      <p className="text-[10px] font-black text-[#d83228] sm:text-[11px]">
                        Available for Emergency Care
                      </p>

                      <p className="mt-0.5 text-[9px] font-medium leading-4 text-[#667085]">
                        Emergency &amp; critical care support available when
                        required.
                      </p>
                    </div>
                  </div>
                )}

                {/* ===========================================
                    ACTIONS
                =========================================== */}

                <div className="mt-auto grid grid-cols-[0.8fr_1.2fr] gap-2.5 pt-5">
                  {/* Call */}

                  <a
                    href={`tel:${PHONE_NUMBER}`}
                    className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#4066c9]/15 bg-[#4066c9]/[0.06] px-3 text-[11px] font-black text-[#3154a5] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#4066c9] hover:text-white hover:no-underline sm:text-[12px]"
                  >
                    <Phone className="h-4 w-4" />

                    Call Now
                  </a>

                  {/* WhatsApp */}

                  <a
                    href={createWhatsAppLink(doctor.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#5cb832] px-3 text-[10px] font-black text-white shadow-[0_7px_18px_rgba(92,184,50,0.20)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#50aa2c] hover:shadow-[0_10px_24px_rgba(92,184,50,0.27)] hover:no-underline sm:text-[11px] xl:text-[12px]"
                  >
                    <FaWhatsapp className="h-[17px] w-[17px] shrink-0" />

                    Book Appointment
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* ===================================================
            BOTTOM TRUST BAR
        =================================================== */}

        <div className="mx-auto mt-8 flex max-w-5xl flex-col items-center justify-center gap-3 rounded-2xl border border-[#4066c9]/10 bg-gradient-to-r from-[#f4f7ff] via-white to-[#f3faef] px-4 py-4 shadow-[0_6px_25px_rgba(38,59,114,0.05)] sm:flex-row sm:flex-wrap sm:gap-5 sm:px-6">
          {/* Experienced Care */}

          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4066c9]/10">
              <Stethoscope className="h-4 w-4 text-[#4066c9]" />
            </span>

            <span className="text-[10px] font-extrabold text-[#475467] sm:text-[11px]">
              Experienced Medical Care
            </span>
          </div>

          <span className="hidden h-5 w-px bg-[#4066c9]/10 sm:block" />

          {/* Emergency */}

          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e5352a]/10">
              <Siren className="h-4 w-4 text-[#e5352a]" />
            </span>

            <span className="text-[10px] font-extrabold text-[#475467] sm:text-[11px]">
              24×7 Emergency Support
            </span>
          </div>

          <span className="hidden h-5 w-px bg-[#4066c9]/10 sm:block" />

          {/* Critical Care */}

          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#5cb832]/10">
              <HeartPulse className="h-4 w-4 text-[#5cb832]" />
            </span>

            <span className="text-[10px] font-extrabold text-[#475467] sm:text-[11px]">
              ICU &amp; Critical Care
            </span>
          </div>

          <span className="hidden h-5 w-px bg-[#4066c9]/10 sm:block" />

          {/* Patient First */}

          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#4066c9]" />

            <span className="text-[10px] font-extrabold text-[#475467] sm:text-[11px]">
              Patient-First Care
            </span>
          </div>

          <span className="hidden h-5 w-px bg-[#4066c9]/10 sm:block" />

          {/* 24x7 */}

          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5cb832] opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#5cb832]" />
            </span>

            <Clock3 className="h-3.5 w-3.5 text-[#5cb832]" />

            <span className="text-[10px] font-extrabold text-[#4b932a] sm:text-[11px]">
              Open for Emergency 24×7
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DoctorIntro;