import { Phone, Siren } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

const WHATSAPP_LINK =
  'https://wa.me/918873734019?text=Hello! I would like to book an appointment with a doctor at Umar Emergency Clinic.';

const CallToActionSection = () => {
  return (
    <section className="bg-white py-12 md:py-16 lg:py-20">
      <div className="container mx-auto">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#2f56b5] via-[#3a5fc0] to-[#1e3f92] p-6 shadow-2xl sm:p-8 md:p-12">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#77ce49]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-[#fa3c30]/20 blur-3xl" />

          <div className="relative flex flex-col items-center gap-7 lg:flex-row lg:justify-between lg:gap-10">
            <div className="text-center lg:flex-1 lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#e5352a] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
                <Siren className="h-3.5 w-3.5" aria-hidden="true" />
                Emergency? Call Now
              </span>

              <h2 className="mt-3 font-extrabold leading-tight text-white">
                Get Expert Care Now — Book Your Appointment
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-white/90 sm:text-base md:text-lg">
                Dr. R. Alam &amp; Dr. R. N. Mishra — trusted doctors at Umar Emergency Clinic, Gopalganj.
                24×7 emergency care with ICU, NICU and ambulance service for your family&apos;s health.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:flex-row sm:justify-center lg:w-auto lg:flex-shrink-0 lg:flex-col xl:flex-row">
              <a
                href="tel:+919006884451"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#e5352a] px-6 py-4 text-sm font-bold text-white shadow-lg transition-transform hover:scale-[1.03] hover:bg-[#cf2e24] hover:no-underline sm:text-base"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                Call +91 90068 84451
              </a>

              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#5cb832] px-6 py-4 text-sm font-bold text-white shadow-lg transition-transform hover:scale-[1.03] hover:bg-[#4da028] hover:no-underline sm:text-base"
              >
                <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToActionSection;
