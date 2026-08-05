"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  CalendarCheck,
  CalendarDays,
  Clock3,
  Phone,
  UserRound,
  MessageSquareText,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  X,
  HeartPulse,
  Stethoscope,
  ArrowRight,
  Siren,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

/* =========================================================
   CONTACT
========================================================= */

const WHATSAPP_NUMBER = "918873734019";
const PHONE_NUMBER = "+91 90068 84451";
const PHONE_HREF = "tel:+919006884451";

/* =========================================================
   COMPONENT
========================================================= */

const AppointmentForm = () => {
  const formRef = useRef<HTMLFormElement>(null);

  const [modalMessage, setModalMessage] = useState("");
  const [modalType, setModalType] = useState<"success" | "error" | "">("");

  const [hour, setHour] = useState("10");
  const [minute, setMinute] = useState("00");
  const [ampm, setAmpm] = useState("AM");

  /* =======================================================
     TODAY DATE
  ======================================================= */

  const today = useMemo(() => {
    const date = new Date();

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }, []);

  /* =======================================================
     SUBMIT
  ======================================================= */

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formRef.current) return;

    const formData = new FormData(formRef.current);

    const firstName = String(formData.get("first_name") || "").trim();
    const lastName = String(formData.get("last_name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const date = String(formData.get("appointment_date") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const fullName = `${firstName} ${lastName}`.trim();
    const time = `${hour}:${minute} ${ampm}`;

    /* Basic validation */

    if (!firstName || !phone || !date) {
      setModalType("error");
      setModalMessage(
        "Please enter your name, phone number and preferred appointment date."
      );
      return;
    }

    if (!/^[0-9+\-\s]{8,15}$/.test(phone)) {
      setModalType("error");
      setModalMessage("Please enter a valid phone number.");
      return;
    }

    try {
      const whatsappMessage = [
        "Hello! I would like to book an appointment at Umar Emergency Clinic.",
        "",
        "APPOINTMENT DETAILS",
        `Name: ${fullName}`,
        `Phone: ${phone}`,
        `Preferred Date: ${date}`,
        `Preferred Time: ${time}`,
        `Symptoms / Query: ${message || "Not specified"}`,
        "",
        "Please confirm the appointment availability.",
      ].join("\n");

      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        whatsappMessage
      )}`;

      window.open(whatsappUrl, "_blank", "noopener,noreferrer");

      setModalMessage(
        "Your appointment details have been prepared on WhatsApp. Please send the message there to request confirmation."
      );

      setModalType("success");

      formRef.current.reset();

      setHour("10");
      setMinute("00");
      setAmpm("AM");
    } catch (error) {
      console.error("Appointment booking error:", error);

      setModalMessage(
        `Something went wrong. Please call us directly at ${PHONE_NUMBER}.`
      );

      setModalType("error");
    }
  };

  /* =======================================================
     SHARED STYLES
  ======================================================= */

  const inputClass = `
    w-full
    rounded-[14px]
    border border-[#4066c9]/10
    bg-[#f8faff]
    px-4 py-3.5
    text-[12px]
    font-semibold
    text-[#263b72]
    outline-none
    transition-all duration-300
    placeholder:text-[#98a2b3]
    hover:border-[#4066c9]/20
    hover:bg-white
    focus:border-[#4066c9]/40
    focus:bg-white
    focus:ring-4
    focus:ring-[#4066c9]/[0.07]
    sm:text-[13px]
  `;

  const labelClass =
    "mb-2 block text-[9px] font-black uppercase tracking-[0.08em] text-[#667085] sm:text-[10px]";

  return (
    <section
      id="appointment"
      aria-labelledby="appointment-heading"
      className="relative isolate overflow-hidden bg-[#f7f9ff] py-14 sm:py-10 lg:py-12 xl:py-14"
    >
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="pointer-events-none absolute inset-0 -z-20 bg-gradient-to-b from-[#f7f9ff] via-white to-[#f4f8ff]" />

      <div className="pointer-events-none absolute -left-52 top-20 -z-10 h-[450px] w-[450px] rounded-full bg-[#4066c9]/[0.06] blur-[120px]" />

      <div className="pointer-events-none absolute -right-52 bottom-0 -z-10 h-[450px] w-[450px] rounded-full bg-[#77ce49]/[0.07] blur-[120px]" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.018]"
        style={{
          backgroundImage:
            "linear-gradient(#4066c9 1px, transparent 1px), linear-gradient(90deg, #4066c9 1px, transparent 1px)",
          backgroundSize: "42px 42px",
        }}
      />

      <div className="container relative mx-auto px-3 sm:px-6 lg:px-8">
        {/* ===================================================
            SECTION HEADING
        =================================================== */}

        <div className="mx-auto mb-9 max-w-3xl text-center sm:mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#4066c9]/10 bg-[#4066c9]/[0.06] px-3.5 py-2 shadow-sm">
            <CalendarCheck
              className="h-3.5 w-3.5 text-[#4066c9]"
              aria-hidden="true"
            />

            <span className="text-[9px] font-black uppercase tracking-[0.16em] text-[#3154a5] sm:text-[10px]">
              Online Appointment
            </span>
          </div>

          <h2
            id="appointment-heading"
            className="mt-4 text-[30px] font-black leading-[1.08] tracking-[-0.035em] text-[#263b72] sm:text-[38px] lg:text-[44px] xl:text-[48px]"
          >
            Book Your
            <span className="ml-2 text-[#4066c9]">Consultation</span>
          </h2>

          <p className="mx-auto mt-4 max-w-[650px] text-[12px] font-medium leading-6 text-[#667085] sm:text-[14px] sm:leading-7">
            Share your preferred date and time. Your appointment request will
            open directly in WhatsApp for quick communication with our clinic.
          </p>

          <div className="mx-auto mt-5 flex items-center justify-center gap-1.5">
            <span className="h-1.5 w-8 rounded-full bg-[#4066c9]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#5cb832]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#5cb832]/40" />
          </div>
        </div>

        {/* ===================================================
            MAIN APPOINTMENT CARD
        =================================================== */}

        <div className="mx-auto grid max-w-[1100px] overflow-hidden rounded-[26px] border border-[#4066c9]/[0.08] bg-white shadow-[0_20px_60px_rgba(38,59,114,0.10)] lg:grid-cols-[0.72fr_1.28fr]">
          {/* =================================================
              LEFT INFORMATION PANEL
          ================================================= */}

          <div className="relative overflow-hidden bg-[#263b72] p-5 sm:p-7 lg:p-8">
            {/* Background */}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#263b72] via-[#3154a5] to-[#29498d]" />

            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#77ce49]/15 blur-[80px]" />

            <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-[#4066c9]/30 blur-[80px]" />

            <HeartPulse
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 -right-10 h-52 w-52 text-white/[0.035]"
              strokeWidth={1}
            />

            <div className="relative flex h-full flex-col">
              {/* Top */}

              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-[15px] border border-white/10 bg-white/10">
                    <Stethoscope className="h-5 w-5 text-[#b9ef9c]" />
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#5cb832] px-2.5 py-1.5 text-[7px] font-black uppercase tracking-wide text-white">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-white" />
                    </span>

                    Available
                  </span>
                </div>

                <p className="mt-6 text-[9px] font-black uppercase tracking-[0.15em] text-[#b9ef9c]">
                  Umar Emergency Clinic
                </p>

                <h3 className="mt-2 text-[24px] font-black leading-[1.15] tracking-[-0.03em] text-white sm:text-[28px]">
                  Your Health,
                  <span className="block text-[#b9ef9c]">
                    Our Priority.
                  </span>
                </h3>

                <p className="mt-4 text-[10px] font-medium leading-[1.8] text-white/60 sm:text-[11px]">
                  Request your consultation in a few simple steps and continue
                  directly on WhatsApp.
                </p>
              </div>

              {/* Steps */}

              <div className="mt-7 space-y-3">
                <div className="flex items-center gap-3 rounded-[14px] border border-white/[0.08] bg-white/[0.06] p-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-white/10 text-[9px] font-black text-[#b9ef9c]">
                    01
                  </span>

                  <div>
                    <p className="text-[9px] font-black text-white">
                      Enter Your Details
                    </p>

                    <p className="mt-0.5 text-[7px] font-medium text-white/45">
                      Name and contact number
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-[14px] border border-white/[0.08] bg-white/[0.06] p-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-white/10 text-[9px] font-black text-[#b9ef9c]">
                    02
                  </span>

                  <div>
                    <p className="text-[9px] font-black text-white">
                      Choose Date &amp; Time
                    </p>

                    <p className="mt-0.5 text-[7px] font-medium text-white/45">
                      Select your preferred schedule
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-[14px] border border-white/[0.08] bg-white/[0.06] p-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[#5cb832] text-[9px] font-black text-white">
                    03
                  </span>

                  <div>
                    <p className="text-[9px] font-black text-white">
                      Continue on WhatsApp
                    </p>

                    <p className="mt-0.5 text-[7px] font-medium text-white/45">
                      Send your request to the clinic
                    </p>
                  </div>
                </div>
              </div>

              {/* Emergency */}

              <div className="mt-auto pt-7">
                <div className="rounded-[16px] border border-[#e5352a]/20 bg-[#e5352a]/10 p-3.5">
                  <div className="flex items-start gap-2.5">
                    <Siren className="mt-0.5 h-4 w-4 shrink-0 text-[#ff8b82]" />

                    <div>
                      <p className="text-[9px] font-black text-white">
                        Medical Emergency?
                      </p>

                      <p className="mt-1 text-[7px] font-medium leading-4 text-white/50">
                        Do not wait for an appointment request. Call our
                        emergency team directly.
                      </p>

                      <a
                        href={PHONE_HREF}
                        className="mt-2 inline-flex items-center gap-1.5 text-[9px] font-black text-[#ffaaa4] transition-colors hover:text-white hover:no-underline"
                      >
                        <Phone className="h-3 w-3" />
                        {PHONE_NUMBER}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =================================================
              FORM
          ================================================= */}

          <div className="p-5 sm:p-7 lg:p-8 xl:p-10">
            {/* Form heading */}

            <div className="mb-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] bg-[#4066c9]/[0.08]">
                  <CalendarDays className="h-[18px] w-[18px] text-[#4066c9]" />
                </span>

                <div>
                  <h3 className="text-[17px] font-black tracking-[-0.02em] text-[#263b72] sm:text-[19px]">
                    Appointment Details
                  </h3>

                  <p className="mt-0.5 text-[8px] font-medium text-[#98a2b3] sm:text-[9px]">
                    Fields marked with * are required
                  </p>
                </div>
              </div>
            </div>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              {/* =============================================
                  NAME
              ============================================= */}

              <div>
                <label className={labelClass}>
                  <span className="inline-flex items-center gap-1.5">
                    <UserRound className="h-3 w-3 text-[#4066c9]" />
                    Patient Name
                  </span>
                </label>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    name="first_name"
                    placeholder="First name *"
                    autoComplete="given-name"
                    required
                    className={inputClass}
                  />

                  <input
                    type="text"
                    name="last_name"
                    placeholder="Last name"
                    autoComplete="family-name"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* =============================================
                  PHONE
              ============================================= */}

              <div>
                <label
                  htmlFor="appointment-phone"
                  className={labelClass}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="h-3 w-3 text-[#4066c9]" />
                    Phone Number
                  </span>
                </label>

                <input
                  id="appointment-phone"
                  type="tel"
                  name="phone"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="Enter your phone number *"
                  required
                  className={inputClass}
                />
              </div>

              {/* =============================================
                  DATE & TIME
              ============================================= */}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Date */}

                <div>
                  <label
                    htmlFor="appointment-date"
                    className={labelClass}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays className="h-3 w-3 text-[#4066c9]" />
                      Preferred Date
                    </span>
                  </label>

                  <input
                    id="appointment-date"
                    type="date"
                    name="appointment_date"
                    min={today}
                    required
                    className={`${inputClass} min-h-[49px]`}
                  />
                </div>

                {/* Time */}

                <div>
                  <label className={labelClass}>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock3 className="h-3 w-3 text-[#4066c9]" />
                      Preferred Time
                    </span>
                  </label>

                  <div className="grid grid-cols-[1fr_1fr_1.05fr] gap-2">
                    {/* Hour */}

                    <select
                      aria-label="Appointment hour"
                      value={hour}
                      onChange={(e) => setHour(e.target.value)}
                      className={`${inputClass} min-h-[49px] appearance-none px-2 text-center`}
                    >
                      {Array.from({ length: 12 }, (_, i) => {
                        const h = String(i + 1).padStart(2, "0");

                        return (
                          <option key={h} value={h}>
                            {h}
                          </option>
                        );
                      })}
                    </select>

                    {/* Minute */}

                    <select
                      aria-label="Appointment minute"
                      value={minute}
                      onChange={(e) => setMinute(e.target.value)}
                      className={`${inputClass} min-h-[49px] appearance-none px-2 text-center`}
                    >
                      {["00", "15", "30", "45"].map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>

                    {/* AM / PM */}

                    <select
                      aria-label="AM or PM"
                      value={ampm}
                      onChange={(e) => setAmpm(e.target.value)}
                      className={`${inputClass} min-h-[49px] appearance-none px-2 text-center`}
                    >
                      <option value="AM">AM</option>
                      <option value="PM">PM</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* =============================================
                  MESSAGE
              ============================================= */}

              <div>
                <label
                  htmlFor="appointment-message"
                  className={labelClass}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <MessageSquareText className="h-3 w-3 text-[#4066c9]" />
                    Symptoms / Query
                  </span>
                </label>

                <textarea
                  id="appointment-message"
                  name="message"
                  placeholder="Briefly describe symptoms or your query..."
                  rows={4}
                  className={`${inputClass} resize-none`}
                />

                <p className="mt-1.5 text-[7px] font-medium text-[#98a2b3] sm:text-[8px]">
                  Optional — you can also explain your concern directly on
                  WhatsApp.
                </p>
              </div>

              {/* =============================================
                  SUBMIT
              ============================================= */}

              <div className="pt-1">
                <button
                  type="submit"
                  className="
                    group
                    flex min-h-[54px] w-full
                    items-center justify-between
                    rounded-[15px]
                    bg-[#5cb832]
                    px-4
                    text-white
                    shadow-[0_9px_25px_rgba(92,184,50,0.22)]
                    transition-all duration-300
                    hover:-translate-y-0.5
                    hover:bg-[#50a92d]
                    hover:shadow-[0_13px_30px_rgba(92,184,50,0.28)]
                  "
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
                      <FaWhatsapp className="text-[19px]" />
                    </span>

                    <span className="text-left">
                      <span className="block text-[8px] font-bold uppercase tracking-[0.1em] text-white/70">
                        Continue to WhatsApp
                      </span>

                      <span className="mt-0.5 block text-[11px] font-black sm:text-[12px]">
                        Request Appointment
                      </span>
                    </span>
                  </span>

                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>

                {/* Security / notice */}

                <div className="mt-3 flex items-start justify-center gap-2 px-2 text-center">
                  <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5cb832]" />

                  <p className="max-w-[470px] text-[7px] font-medium leading-4 text-[#98a2b3] sm:text-[8px]">
                    Submitting this form opens WhatsApp with your entered
                    details. Your appointment is not confirmed until the clinic
                    responds.
                  </p>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* ===================================================
            EMERGENCY MOBILE NOTICE
        =================================================== */}

        <div className="mx-auto mt-4 max-w-[1100px] rounded-[16px] border border-[#e5352a]/10 bg-[#fff8f7] px-4 py-3 lg:hidden">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[#e5352a]/10">
                <Siren className="h-3.5 w-3.5 text-[#e5352a]" />
              </span>

              <div className="min-w-0">
                <p className="text-[9px] font-black text-[#263b72]">
                  Need emergency care?
                </p>

                <p className="mt-0.5 text-[7px] font-medium text-[#667085]">
                  Call our emergency team directly.
                </p>
              </div>
            </div>

            <a
              href={PHONE_HREF}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-[10px] bg-[#e5352a] px-3 py-2 text-[8px] font-black text-white shadow-sm hover:no-underline"
            >
              <Phone className="h-3 w-3" />
              Call Now
            </a>
          </div>
        </div>
      </div>

      {/* =====================================================
          MODAL
      ===================================================== */}

      {modalMessage && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center bg-[#15254d]/60 px-4 backdrop-blur-[5px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="appointment-modal-title"
          onClick={() => {
            setModalMessage("");
            setModalType("");
          }}
        >
          <div
            className="relative w-full max-w-[400px] overflow-hidden rounded-[24px] border border-white bg-white p-6 text-center shadow-[0_30px_80px_rgba(0,0,0,0.25)] sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}

            <button
              type="button"
              onClick={() => {
                setModalMessage("");
                setModalType("");
              }}
              aria-label="Close appointment message"
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#f4f7ff] text-[#667085] transition-colors hover:bg-[#eef3fd] hover:text-[#263b72]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Icon */}

            <div
              className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${
                modalType === "success"
                  ? "bg-[#5cb832]/10"
                  : "bg-[#e5352a]/10"
              }`}
            >
              {modalType === "success" ? (
                <CheckCircle2 className="h-8 w-8 text-[#5cb832]" />
              ) : (
                <AlertCircle className="h-8 w-8 text-[#e5352a]" />
              )}
            </div>

            {/* Title */}

            <p className="mt-4 text-[8px] font-black uppercase tracking-[0.14em] text-[#98a2b3]">
              Umar Emergency Clinic
            </p>

            <h3
              id="appointment-modal-title"
              className={`mt-1.5 text-[21px] font-black tracking-[-0.025em] ${
                modalType === "success"
                  ? "text-[#263b72]"
                  : "text-[#e5352a]"
              }`}
            >
              {modalType === "success"
                ? "Almost Done!"
                : "Unable to Continue"}
            </h3>

            {/* Message */}

            <p className="mx-auto mt-3 max-w-[310px] text-[10px] font-medium leading-[1.8] text-[#667085] sm:text-[11px]">
              {modalMessage}
            </p>

            {/* Button */}

            <button
              type="button"
              onClick={() => {
                setModalMessage("");
                setModalType("");
              }}
              className={`mt-6 min-h-[44px] w-full rounded-[12px] px-5 text-[10px] font-black text-white shadow-lg transition-all hover:-translate-y-0.5 ${
                modalType === "success"
                  ? "bg-[#4066c9] hover:bg-[#3154a5]"
                  : "bg-[#e5352a] hover:bg-[#cf2e24]"
              }`}
            >
              Got It
            </button>

            {/* Emergency */}

            <p className="mt-4 text-[7px] font-medium text-[#98a2b3]">
              Emergency?{" "}
              <a
                href={PHONE_HREF}
                className="font-black text-[#e5352a] hover:underline"
              >
                Call {PHONE_NUMBER}
              </a>
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default AppointmentForm;