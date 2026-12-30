import { MotionConfig } from 'framer-motion';
import { useCallback, useState } from 'react';
import { About } from './components/About';
import { BeforeAfter } from './components/BeforeAfter';
import { BookingSection } from './components/BookingSection';
import { BridalPackages } from './components/BridalPackages';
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
import { RegionalBridalLooks } from './components/RegionalBridalLooks';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { WeddingFunctions } from './components/WeddingFunctions';
import { WhatsAppFloat } from './components/WhatsAppFloat';

export default function App() {
  const [heroReady, setHeroReady] = useState(false);
  const [preselectedCategory, setPreselectedCategory] = useState('');
  const [preselectedFunction, setPreselectedFunction] = useState('');
  const [preselectedNote, setPreselectedNote] = useState('');

  const handlePreloaderComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  const scrollToBooking = (options?: {
    category?: string;
    fn?: string;
    note?: string;
  }) => {
    if (options?.category) setPreselectedCategory(options.category);
    if (options?.fn) setPreselectedFunction(options.fn);
    if (options?.note) setPreselectedNote(options.note);
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#FBF7F0] text-[#231712]">
        <Preloader onComplete={handlePreloaderComplete} />
        <CustomCursor />
        <Navbar />

        <main>
          <Hero ready={heroReady} />

          <MarqueeDivider
            tone="maroon"
            items={[
              'Maharashtrian Paithani',
              'North Indian Royal',
              'South Indian Kanjeevaram',
              'Gujarati Panetar',
              'Punjabi Chooda & Kalire',
              'Bengali Shola Mukut',
            ]}
          />

          <About />

          <RegionalBridalLooks
            onEnquireCategory={(categoryName, note) =>
              scrollToBooking({ category: categoryName, note })
            }
          />

          <WeddingFunctions
            onEnquireFunction={(functionLabel) =>
              scrollToBooking({ fn: functionLabel, note: `${functionLabel} Makeup` })
            }
          />

          <Services
            onSelectService={(serviceName) => scrollToBooking({ note: serviceName })}
          />

          <Portfolio
            onBookLook={(categoryHint, lookLabel) =>
              scrollToBooking({ category: categoryHint, note: lookLabel })
            }
          />

          <BeforeAfter />

          <BridalPackages
            onSelectPackage={(packageName) =>
              scrollToBooking({ note: `Package: ${packageName}` })
            }
          />

          <Testimonials />

          <BookingSection
            preselectedCategory={preselectedCategory}
            preselectedFunction={preselectedFunction}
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
