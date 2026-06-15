import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import Loader from "./components/Loader";
import InteractiveCursor from "./components/InteractiveCursor";
import ParticleBackdrop from "./components/ParticleBackdrop";
import Hero from "./components/Hero";
import About from "./components/About";
import Features from "./components/Features";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import Location from "./components/Location";
import Footer from "./components/Footer";

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div id="main-application" className="relative min-h-screen bg-[#FFF5EE]/35 overflow-hidden text-neutral-800">
      
      {/* 1. Global Custom Trailing Spark Cursor (Desktop Only) */}
      <InteractiveCursor />

      {/* 2. Startup Loader with entrance animations */}
      <AnimatePresence mode="wait">
        {loading && (
          <Loader key="app-loader-instance" onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {/* 3. Main Application Content (fades in when loaded) */}
      <AnimatePresence>
        {!loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative min-h-screen flex flex-col justify-between"
          >
            {/* 4. Falling Ambient Sprinkles Backdrop (Continuous Motion) */}
            <ParticleBackdrop />

            {/* 5. Beautiful Header & Hero Segment */}
            <Hero />

            {/* 6. Story & Highlight Statistics Module */}
            <About />

            {/* 8. Bento Grid Differentials / Qualities */}
            <Features />

            {/* 9. Pinterest Masonry Grid & Lightbox Preview */}
            <Gallery />

            {/* 10. Testimonials, ratings, and feedback Carousel */}
            <Reviews />

            {/* 11. Location, Address Navigation and hours details */}
            <Location />

            {/* 12. Final Call-To-Action & Footer block */}
            <Footer />

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
