import { useState, useCallback, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import api from '../api';
import Loader from '../components/Loader.jsx';
import Background from '../components/Background.jsx';
import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import Marquee from '../components/Marquee.jsx';
import Services from '../components/Services.jsx';
import Industries from '../components/Industries.jsx';
import Projects from '../components/Projects.jsx';
import Pricing from '../components/Pricing.jsx';
import Process from '../components/Process.jsx';
import About from '../components/About.jsx';
import Reviews from '../components/Reviews.jsx';
import Contact from '../components/Contact.jsx';
import CTA from '../components/CTA.jsx';
import Footer from '../components/Footer.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';

export default function Home() {
  const [loading, setLoading] = useState(true);
  const done = useCallback(() => setLoading(false), []);

  // Wake the API server in the background (it sleeps on Render's free plan),
  // so the contact form is ready by the time a visitor fills it in.
  useEffect(() => {
    api.get('/health').catch(() => {});
  }, []);

  return (
    <>
      <AnimatePresence>{loading && <Loader key="loader" onDone={done} />}</AnimatePresence>
      <Background />
      {!loading && (
        <>
          <Navbar />
          <main>
            <Hero />
            <Marquee />
            <Services />
            <Industries />
            <Projects />
            <Pricing />
            <Process />
            <About />
            <Reviews />
            <Contact />
            <CTA />
          </main>
          <Footer />
          <WhatsAppButton />
        </>
      )}
    </>
  );
}
