import { MotionConfig } from 'framer-motion';
import { useCallback, useState } from 'react';
import { About } from './components/About';
import { BeforeAfter } from './components/BeforeAfter';
import { BookingSection } from './components/BookingSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { InstagramShowcase } from './components/InstagramShowcase';
import { MarqueeDivider } from './components/MarqueeDivider';
import { Navbar } from './components/Navbar';
import { Portfolio } from './components/Portfolio';
import { Preloader } from './components/Preloader';
import { Services } from './components/Services';
import { SignatureLooks } from './components/SignatureLooks';
import { Testimonials } from './components/Testimonials';
import { WhatsAppFloat } from './components/WhatsAppFloat';

export default function App() {
  const [heroReady, setHeroReady] = useState(false);
  const [preselectedService, setPreselectedService] = useState('');
  const [preselectedNote, setPreselectedNote] = useState('');

  const handlePreloaderComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  const scrollToBooking = (service?: string, note?: string) => {
    if (service) setPreselectedService(service);
    if (note) setPreselectedNote(note);
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#FAF7F2] text-[#1A1816]">
        <Preloader onComplete={handlePreloaderComplete} />
        <CustomCursor />
        <Navbar />

        <main>
          <Hero ready={heroReady} />

          <MarqueeDivider
            tone="light"
            items={[
              'Bridal Couture',
              'HD Skin Artistry',
              'Airbrush Perfection',
              'Editorial Hairstyling',
              'Destination Weddings',
            ]}
          />

          <About />

          <Services
            onSelectService={(serviceName) => scrollToBooking(serviceName)}
          />

          <Portfolio
            onBookLook={(lookLabel) => scrollToBooking(undefined, lookLabel)}
          />

          <SignatureLooks
            onBookLook={(lookTitle) => scrollToBooking(undefined, lookTitle)}
          />

          <BeforeAfter />

          <Testimonials />

          <BookingSection
            preselectedService={preselectedService}
            preselectedNote={preselectedNote}
          />

          <InstagramShowcase />

          <FaqSection />

          <ContactSection />
        </main>

        <Footer />
        <WhatsAppFloat />
      </div>
    </MotionConfig>
  );
}
