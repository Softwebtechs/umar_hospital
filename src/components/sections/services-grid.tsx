import React from "react";
import {
  Siren,
  HeartPulse,
  Ambulance,
  Scissors,
  Baby,
  Stethoscope,
  FlaskConical,
  ShieldPlus,
  BedDouble,
  BadgePercent,
} from "lucide-react";

type ServiceCardProps = {
  icon: React.ElementType;
  title: string;
  description: string;
  tone: "blue" | "green" | "red";
};

const toneStyles: Record<ServiceCardProps["tone"], { bg: string; text: string; ring: string }> = {
  blue: { bg: "bg-[#eef3fd]", text: "text-[#2f56b5]", ring: "hover:border-[#4066c9]" },
  green: { bg: "bg-[#f1f7ec]", text: "text-[#4da028]", ring: "hover:border-[#77ce49]" },
  red: { bg: "bg-[#fdeceb]", text: "text-[#e5352a]", ring: "hover:border-[#fa3c30]" },
};

const servicesData: ServiceCardProps[] = [
  {
    icon: Siren,
    title: "24×7 Emergency & Trauma Care",
    description: "Round-the-clock emergency and trauma care service, every day of the week.",
    tone: "red",
  },
  {
    icon: HeartPulse,
    title: "ICU, NICU & Ventilator",
    description: "Modern ICU, NICU and ventilator support for critical adult and newborn patients.",
    tone: "blue",
  },
  {
    icon: Ambulance,
    title: "24×7 Ambulance Service",
    description: "Ambulance available day and night for fast emergency transport.",
    tone: "green",
  },
  {
    icon: Scissors,
    title: "General Surgery",
    description: "Hydrocele, hernia, appendix, gallbladder & urinary stones, tumor and general operations.",
    tone: "blue",
  },
  {
    icon: Baby,
    title: "Women's Health & Delivery",
    description: "Normal delivery, maternity care, infertility and successful treatment of women's health issues.",
    tone: "green",
  },
  {
    icon: Stethoscope,
    title: "General Physician Care",
    description: "Treatment for fever, typhoid, dengue, malaria, stomach and liver problems and more.",
    tone: "red",
  },
  {
    icon: FlaskConical,
    title: "Pathology & Diagnostics",
    description: "Oxygen, nebulizer, monitor and full pathology facilities under one roof.",
    tone: "blue",
  },
  {
    icon: ShieldPlus,
    title: "Poison & Snake Bite Treatment",
    description: "Emergency treatment available for poisoning and snake bite cases.",
    tone: "green",
  },
  {
    icon: BedDouble,
    title: "General & Private Ward",
    description: "Comfortable general and private ward facilities for admitted patients.",
    tone: "blue",
  },
  {
    icon: BadgePercent,
    title: "Free Operation Camps",
    description: "Special discount on all tests and free operation camps for those in need.",
    tone: "red",
  },
];

const ServiceCard = ({ icon: Icon, title, description, tone }: ServiceCardProps) => {
  const styles = toneStyles[tone];
  return (
    <div
      className={`group flex flex-col items-center rounded-2xl border-2 border-transparent bg-white p-5 text-center shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6 ${styles.ring}`}
    >
      <div
        className={`mb-4 flex h-14 w-14 items-center justify-center rounded-full ${styles.bg} transition-transform duration-300 group-hover:scale-110`}
      >
        <Icon className={`h-7 w-7 ${styles.text}`} aria-hidden="true" />
      </div>
      <h3 className="text-base font-bold leading-snug text-[#1f2937] sm:text-lg">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[#5b6472]">{description}</p>
    </div>
  );
};

const ServicesGrid = () => {
  return (
    <section className="bg-[#f8fafc] py-12 px-0 md:py-16 lg:py-20" id="services">
      <div className="container mx-auto">
        <div className="mb-10 text-center md:mb-12">
          <span className="inline-block rounded-full bg-[#5cb832]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#4da028]">
            What We Offer
          </span>
          <h2 className="mt-3 font-extrabold text-[#1f2937]">
            Our <span className="text-[#2f56b5]">Services</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#5b6472] sm:text-base">
            24×7 emergency care with ICU, NICU, ventilator, ambulance and safe treatment for the whole family.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 md:gap-6">
          {servicesData.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
