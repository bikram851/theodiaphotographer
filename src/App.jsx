import { useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useLenis } from './hooks/useLenis';
import { useVisitorAnalytics } from './hooks/useVisitorAnalytics';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PuriSection from './components/PuriSection';
import BhubaneswarSection from './components/BhubaneswarSection';
import FestivalsSection from './components/FestivalsSection';
import PortfolioSection from './components/PortfolioSection';
import InstagramSection from './components/InstagramSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import InsightsDialog from './components/InsightsDialog';

export default function App() {
  const reducedMotion = useReducedMotion();
  useLenis(reducedMotion);
  const analytics = useVisitorAnalytics();
  const [insightsOpen, setInsightsOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="film-grain" aria-hidden="true" />
      <Navbar />
      <main id="main-content">
        <Hero reducedMotion={reducedMotion} />
        <PuriSection reducedMotion={reducedMotion} />
        <BhubaneswarSection reducedMotion={reducedMotion} />
        <FestivalsSection reducedMotion={reducedMotion} />
        <PortfolioSection reducedMotion={reducedMotion} />
        <InstagramSection reducedMotion={reducedMotion} />
        <ContactSection reducedMotion={reducedMotion} />
      </main>
      <Footer
        reducedMotion={reducedMotion}
        analytics={analytics}
        onOpenInsights={() => setInsightsOpen(true)}
      />
      <ScrollToTop
        reducedMotion={reducedMotion}
        analytics={analytics}
        onOpenInsights={() => setInsightsOpen(true)}
      />
      <AnimatePresence>
        {insightsOpen && (
          <InsightsDialog
            analytics={analytics}
            onClose={() => setInsightsOpen(false)}
            reducedMotion={reducedMotion}
          />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
