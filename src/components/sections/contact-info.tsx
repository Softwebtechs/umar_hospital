import { MapPin, Phone, Clock, Siren } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const WHATSAPP_LINK =
  "https://wa.me/918873734019?text=Hello! I would like to book an appointment with a doctor at Umar Emergency Clinic.";

const contactCards = [
  {
    icon: Phone,
    title: "Call Us",
    lines: ["+91 90068 84451"],
    href: "tel:+919006884451",
    action: "Tap to call",
    accent: "bg-[#e5352a]",
  },
  {
    icon: FaWhatsapp,
    title: "WhatsApp",
    lines: ["+91 88737 34019"],
    href: WHATSAPP_LINK,
    action: "Send a message",
    accent: "bg-[#5cb832]",
    external: true,
  },
  {
    icon: MapPin,
    title: "Visit Us",
    lines: ["Jangaliya Mor, Janta Cinema Road,", "Opposite Raymond Showroom, Gopalganj, Bihar"],
    href: "#map-section",
    action: "Get directions",
    accent: "bg-[#2f56b5]",
  },
  {
    icon: Clock,
    title: "Open Hours",
    lines: ["OPD & General Ward: All Days", "Emergency: 24 hours"],
    accent: "bg-[#2f56b5]",
  },
];

const ContactInfo = () => {
  return (
    <section id="contact" className="bg-gradient-to-br from-[#2f56b5] via-[#3a5fc0] to-[#1e3f92] py-12 md:py-16 lg:py-20">
      <div className="container mx-auto">
        <div className="mb-10 text-center md:mb-12">
          <span className="inline-block rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#a8e37f] backdrop-blur-sm">
            Reach Out
          </span>
          <h2 className="mt-3 font-extrabold text-white">Contact Us</h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
            We&apos;re available around the clock. Call, message or walk in — our team is ready to help.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {contactCards.map((card) => {
            const Icon = card.icon;
            const content = (
              <>
                <div
                  className={`mb-4 flex h-14 w-14 items-center justify-center rounded-full ${card.accent} shadow-lg transition-transform duration-300 group-hover:scale-110`}
                >
                  <Icon className="h-7 w-7 text-white" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-[#1f2937] sm:text-lg">{card.title}</h3>
                <div className="mt-2 space-y-0.5">
                  {card.lines.map((line) => (
                    <p key={line} className="text-sm leading-relaxed text-[#5b6472]">
                      {line}
                    </p>
                  ))}
                </div>
                {card.action && (
                  <span className="mt-3 inline-block text-xs font-bold uppercase tracking-wide text-[#2f56b5]">
                    {card.action} →
                  </span>
                )}
              </>
            );

            const classes =
              "group flex h-full flex-col items-center rounded-2xl bg-white p-6 text-center shadow-xl transition-transform duration-300 hover:-translate-y-1 hover:no-underline";

            return card.href ? (
              <a
                key={card.title}
                href={card.href}
                target={card.external ? "_blank" : undefined}
                rel={card.external ? "noopener noreferrer" : undefined}
                className={classes}
              >
                {content}
              </a>
            ) : (
              <div key={card.title} className={classes}>
                {content}
              </div>
            );
          })}
        </div>

        {/* Emergency banner */}
        <div className="mt-8 flex flex-col items-center gap-4 rounded-2xl bg-[#e5352a] p-6 text-center shadow-xl sm:flex-row sm:justify-between sm:text-left">
          <div className="flex items-center gap-3">
            <Siren className="h-9 w-9 flex-shrink-0 text-white" aria-hidden="true" />
            <div>
              <p className="text-lg font-extrabold text-white">Medical Emergency?</p>
              <p className="text-sm text-white/90">Our emergency ward and ambulance are available 24×7.</p>
            </div>
          </div>
          <a
            href="tel:+919006884451"
            className="inline-flex flex-shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#e5352a] shadow-lg transition-transform hover:scale-105 hover:no-underline sm:text-base"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call Emergency
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;
