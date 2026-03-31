import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import SolarSection from './components/SolarSection';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PrivacyPolicy from './components/PrivacyPolicy';
import LegalNotice from './components/LegalNotice';
import CookiePolicy from './components/CookiePolicy';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function Home() {
  return (
    <>
      <Hero />
      <Services />
      <SolarSection />
      
      {/* Stats Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            <div>
              <p className="text-4xl md:text-5xl font-bold mb-2 text-secondary">15+</p>
              <p className="text-slate-300 font-medium uppercase tracking-wide text-sm">Years Experience</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold mb-2 text-secondary">2.5k+</p>
              <p className="text-slate-300 font-medium uppercase tracking-wide text-sm">Projects Completed</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold mb-2 text-secondary">1.8k+</p>
              <p className="text-slate-300 font-medium uppercase tracking-wide text-sm">Happy Clients</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold mb-2 text-secondary">12k+</p>
              <p className="text-slate-300 font-medium uppercase tracking-wide text-sm">Solar Panels Installed</p>
            </div>
          </div>
        </div>
      </section>

      <Portfolio />
      <Contact />
    </>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/legal-notice" element={<LegalNotice />} />
          <Route path="/cookie-policy" element={<CookiePolicy />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
