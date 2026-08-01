"use client";

import React, { useRef, useState } from "react";
import { CalendarCheck } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const WHATSAPP_NUMBER = "918873734019";

const AppointmentForm = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [modalMessage, setModalMessage] = useState<string>("");
  const [modalType, setModalType] = useState<"success" | "error" | "">("");
  const [hour, setHour] = useState("10");
  const [minute, setMinute] = useState("00");
  const [ampm, setAmpm] = useState("AM");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    const formData = new FormData(formRef.current);
    const firstName = formData.get("first_name") as string;
    const lastName = (formData.get("last_name") as string) || "";
    const phone = formData.get("phone") as string;
    const date = formData.get("appointment_date") as string;
    const message = (formData.get("message") as string) || "-";
    const time = `${hour}:${minute} ${ampm}`;

    try {
      const text = encodeURIComponent(
        `Hello! I would like to book an appointment at Umar Emergency Clinic.\n\n` +
          `Name: ${firstName} ${lastName}\n` +
          `Phone: ${phone}\n` +
          `Preferred Date: ${date}\n` +
          `Preferred Time: ${time}\n` +
          `Message: ${message}`
      );
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
      setModalMessage(
        "Your appointment details are ready on WhatsApp. Please send the message to confirm your booking."
      );
      setModalType("success");
      formRef.current.reset();
    } catch (error) {
      console.error(error);
      setModalMessage("Something went wrong. Please call us directly at +91 90068 84451.");
      setModalType("error");
    }
  };

  const inputClass =
    "w-full rounded-xl border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-[#4066c9] focus:ring-2 focus:ring-[#4066c9]/20";

  return (
    <section className="bg-[#f8fafc] py-12 md:py-16 lg:py-20">
      <div className="container mx-auto">
        <div className="mx-auto max-w-3xl rounded-3xl bg-white p-6 shadow-2xl sm:p-8 md:p-12">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#eef3fd]">
              <CalendarCheck className="h-7 w-7 text-[#2f56b5]" aria-hidden="true" />
            </div>
            <h2 className="font-extrabold text-[#2f56b5]">Book Your Consultation</h2>
            <p className="mt-2 text-sm text-[#5b6472]">
              Fill in your details and we&apos;ll confirm your appointment over WhatsApp.
            </p>
          </div>

          <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <input type="text" name="first_name" placeholder="First Name *" required className={inputClass} />
              <input type="text" name="last_name" placeholder="Last Name" className={inputClass} />
            </div>

            <input type="tel" name="phone" placeholder="Phone Number *" required className={inputClass} />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#5b6472]">Preferred Date</label>
                <input type="date" name="appointment_date" required className={inputClass} />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#5b6472]">Preferred Time</label>
                <div className="flex gap-2">
                  <select value={hour} onChange={(e) => setHour(e.target.value)} className={inputClass}>
                    {Array.from({ length: 12 }, (_, i) => {
                      const h = (i + 1).toString().padStart(2, "0");
                      return (
                        <option key={h} value={h}>
                          {h}
                        </option>
                      );
                    })}
                  </select>
                  <select value={minute} onChange={(e) => setMinute(e.target.value)} className={inputClass}>
                    {["00", "15", "30", "45"].map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                  <select value={ampm} onChange={(e) => setAmpm(e.target.value)} className={inputClass}>
                    <option value="AM">AM</option>
                    <option value="PM">PM</option>
                  </select>
                </div>
              </div>
            </div>

            <textarea
              name="message"
              placeholder="Message (symptoms / queries)"
              rows={4}
              className={inputClass}
            />

            <div className="pt-2 text-center">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#5cb832] px-10 py-4 text-base font-bold text-white shadow-lg transition-transform hover:scale-[1.02] hover:bg-[#4da028] sm:w-auto"
              >
                <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                Book via WhatsApp
              </button>
              <p className="mt-3 text-xs text-[#5b6472]">
                For emergencies, please call{" "}
                <a href="tel:+919006884451" className="font-bold text-[#e5352a]">
                  +91 90068 84451
                </a>{" "}
                directly.
              </p>
            </div>
          </form>
        </div>
      </div>

      {/* Modal Popup */}
      {modalMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-8 text-center shadow-2xl">
            <h3
              className={`mb-3 text-xl font-bold ${
                modalType === "success" ? "text-[#4da028]" : "text-[#e5352a]"
              }`}
            >
              {modalType === "success" ? "Almost Done!" : "Error"}
            </h3>
            <p className="mb-6 text-sm text-[#5b6472]">{modalMessage}</p>
            <button
              onClick={() => {
                setModalMessage("");
                setModalType("");
              }}
              className="rounded-lg bg-[#2f56b5] px-6 py-2.5 font-semibold text-white shadow transition hover:bg-[#1e3f92]"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default AppointmentForm;
