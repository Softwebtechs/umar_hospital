import Image from 'next/image';
import { GraduationCap, Stethoscope, Scissors, Activity } from 'lucide-react';

const qualifications = [
  { icon: GraduationCap, text: 'B.A.M.S. (Patna)' },
  { icon: Stethoscope, text: 'Physician & Surgeon' },
  {
    icon: Scissors,
    text: 'General Surgery — Hydrocele, Hernia, Appendix, Gallbladder & Urinary Stones',
  },
  { icon: Activity, text: 'Tumor & Uterus Tumor Treatment, Caesarean & General Operations' },
];

const DoctorIntro = () => {
  return (
    <section id="about" className="bg-white py-12 md:py-16 lg:py-20">
      <div className="container mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mb-10 text-center md:mb-12">
          <span className="inline-block rounded-full bg-[#4066c9]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#2f56b5]">
            Senior Consultant
          </span>
          <h2 className="mt-3 font-extrabold text-[#2f56b5]">Dr. R. N. Mishra</h2>
          <p className="mt-2 text-base font-semibold tracking-wide text-[#5cb832] sm:text-lg">
            Physician &amp; Surgeon
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#5b6472] sm:text-base">
            Safe and effective treatment — with modern facilities, years of experience and compassionate care
            for every patient.
          </p>
        </div>

        <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-stretch lg:gap-12">
          {/* Doctor Image */}
          <div className="flex w-full justify-center lg:w-1/2">
            <div className="relative w-full max-w-[420px]">
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-[#77ce49]/20 via-[#4066c9]/20 to-[#fa3c30]/20 blur-xl" />
              <div className="relative overflow-hidden rounded-3xl border-4 border-white shadow-2xl">
                <Image
                  src="/images/dr-mishra.jpg"
                  alt="Dr. R. N. Mishra, Physician and Surgeon at Umar Emergency Clinic"
                  width={800}
                  height={800}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Qualifications */}
          <div className="flex w-full lg:w-1/2">
            <div className="w-full rounded-3xl border border-[#4066c9]/10 bg-[#eef3fd] p-6 shadow-lg sm:p-8">
              <h3 className="mb-5 font-bold text-[#2f56b5]">Qualifications &amp; Expertise</h3>
              <ul className="space-y-4">
                {qualifications.map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-white shadow-sm">
                      <item.icon className="h-5 w-5 text-[#5cb832]" aria-hidden="true" />
                    </span>
                    <span className="pt-2 text-sm leading-relaxed text-[#1f2937] sm:text-base">
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DoctorIntro;
