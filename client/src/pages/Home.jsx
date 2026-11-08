import { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import Loader from '../components/Loader.jsx';
import Background from '../components/Background.jsx';
import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero.jsx';
import Marquee from '../components/Marquee.jsx';
import Services from '../components/Services.jsx';
import Process from '../components/Process.jsx';
import Projects from '../components/Projects.jsx';
import Reviews from '../components/Reviews.jsx';
import Contact from '../components/Contact.jsx';
import CTA from '../components/CTA.jsx';
import Footer from '../components/Footer.jsx';
import WhatsAppButton from '../components/WhatsAppButton.jsx';

export default function Home() {
  const [loading, setLoading] = useState(true);
  const done = useCallback(() => setLoading(false), []);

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
            <Process />
            <Projects />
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
