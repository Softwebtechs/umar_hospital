import Header from '@/components/sections/header';
import HeroCarousel from '@/components/sections/hero-carousel';
import DoctorIntro from '@/components/sections/doctor-intro';
import StatisticsBar from '@/components/sections/statistics-bar';
import ServicesGrid from '@/components/sections/services-grid';
import AboutDoctor from '@/components/sections/about-doctor';
import CallToActionSection from '@/components/sections/call-to-action';
import SocialMediaSection from '@/components/sections/social-media';
import ContactInfo from '@/components/sections/contact-info';
import AppointmentForm from '@/components/sections/appointment-form';
import Footer from '@/components/sections/footer';
import Team from '@/components/sections/team';

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroCarousel />
      <AboutDoctor />
      <DoctorIntro />
      <StatisticsBar />
      <ServicesGrid />
      <Team />
      <CallToActionSection />
      <SocialMediaSection />
      <ContactInfo />
      <AppointmentForm />
      <Footer />
    </main>
  );
}
