'use client';
import React from 'react';
import { Siren, HeartPulse, Ambulance, BadgePercent } from 'lucide-react';

const features = [
  {
    label: '24×7 Emergency',
    detail: 'Round-the-clock trauma & emergency care',
    icon: Siren,
    accent: 'bg-[#e5352a]',
  },
  {
    label: 'ICU · NICU · Ventilator',
    detail: 'Modern critical care for adults & newborns',
    icon: HeartPulse,
    accent: 'bg-[#2f56b5]',
  },
  {
    label: '24×7 Ambulance',
    detail: 'Fast emergency transport, day or night',
    icon: Ambulance,
    accent: 'bg-[#5cb832]',
  },
  {
    label: 'Free Operation Camps',
    detail: 'Special discount on all tests & investigations',
    icon: BadgePercent,
    accent: 'bg-[#2f56b5]',
  },
];

const StatisticsBar = () => {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-r from-[#2f56b5] via-[#3a5fc0] to-[#1e3f92] py-12 md:py-16">
      <div className="pointer-events-none absolute -left-20 top-0 h-56 w-56 rounded-full bg-[#77ce49]/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-56 w-56 rounded-full bg-[#fa3c30]/20 blur-3xl" />

      <div className="container relative mx-auto">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group rounded-2xl bg-white/10 p-6 text-center shadow-xl backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1"
            >
              <div
                className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full ${feature.accent} shadow-lg transition-transform duration-300 group-hover:scale-110`}
              >
                <feature.icon className="h-7 w-7 text-white" aria-hidden="true" />
              </div>
              <p className="text-lg font-extrabold leading-snug text-white sm:text-xl">{feature.label}</p>
              <p className="mt-2 text-sm leading-relaxed text-white/80">{feature.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatisticsBar;
