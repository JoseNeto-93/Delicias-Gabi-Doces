import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, ChevronLeft, ChevronRight, MessageSquareQuote, Quote } from "lucide-react";
import { REVIEWS } from "../data";

export default function Reviews() {
  const [activeIdx, setActiveIdx] = useState(0);

  const nextReview = () => {
    setActiveIdx((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  const prevReview = () => {
    setActiveIdx((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  return (
    <section id="avaliacoes" className="relative py-24 bg-gradient-to-b from-[#FFF5EE] via-[#FFFFFF] to-[#FFFFFF] overflow-hidden select-none">
      
      {/* Background Sweet Circular Gradients */}
      <div className="absolute top-1/4 right-[-5%] w-96 h-96 rounded-full bg-[#FFF0F4]/30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-[-5%] w-80 h-80 rounded-full bg-orange-100/30 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Statistics Avg Google Reviews Highlight Banner */}
        <div className="max-w-4xl mx-auto mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex flex-col sm:flex-row items-center gap-6 sm:gap-10 px-8 py-6 rounded-[2.5rem] bg-white border border-[#F8D7E5]/70 shadow-lg mb-12"
          >
            {/* Total reviews */}
            <div className="text-center sm:text-left">
              <span className="font-sans text-[10px] text-neutral-400 font-bold uppercase tracking-widest block mb-1">Total Zelo</span>
              <span className="font-sans text-3xl md:text-4xl font-extrabold text-neutral-800">500+</span>
              <span className="font-sans text-xs text-neutral-500 block mt-1 font-light">Avaliações no Google</span>
            </div>

            {/* Separator line on sm+ screens */}
            <div className="hidden sm:block w-[1px] h-12 bg-neutral-200" />

            {/* Star ratings display */}
            <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
              <span className="font-sans text-[10px] text-[#D4AF37] font-bold uppercase tracking-widest block mb-1">Média Excelente</span>
              <div className="flex items-center gap-1">
                <span className="font-sans text-3xl md:text-3xl font-extrabold text-neutral-800 mr-2">4.8</span>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <span className="font-sans text-xs text-neutral-500 block mt-1 font-light">Nota máxima de aprovação</span>
            </div>

            {/* Separator line on sm+ screens */}
            <div className="hidden sm:block w-[1px] h-12 bg-neutral-200" />

            {/* Micro Badge */}
            <div className="px-5 py-3 rounded-2xl bg-gradient-to-r from-[#FFF5EE] to-[#FFF0F4] border border-[#F8D7E5]/40 text-center flex items-center justify-center gap-2">
              <MessageSquareQuote className="w-5 h-5 text-[#FF6FAE]" />
              <span className="font-sans text-[11px] font-bold text-neutral-700 tracking-wide uppercase">Destaque Local</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-semibold tracking-widest text-[#FF6FAE] uppercase block mb-3 font-sans">
              Segredos Revelados Pelos Clientes
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-neutral-800 leading-tight">
              O que dizem de nossas dulçuras
            </h2>
          </motion.div>
        </div>

        {/* Carousel Slider Panel */}
        <div className="max-w-4xl mx-auto relative px-4 md:px-12">
          
          <div className="relative overflow-hidden min-h-[380px] sm:min-h-[280px] md:min-h-[240px] flex items-center justify-center">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIdx}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="w-full bg-white border border-[#F8D7E5]/50 rounded-[2.5rem] p-8 md:p-12 shadow-xl shadow-neutral-100/50 flex flex-col md:flex-row gap-8 items-start relative overflow-hidden"
              >
                {/* Visual quote stamp in back */}
                <Quote className="absolute -bottom-6 -right-6 w-32 h-32 text-[#FFF5EE] opacity-50 z-0 pointer-events-none transform -rotate-12" />

                {/* Left: Avatar and meta */}
                <div className="flex flex-row md:flex-col items-center gap-4 text-left md:text-center md:w-36 flex-shrink-0 z-10 relative">
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-2 border-[#FF6FAE] p-1 bg-white shadow-md">
                    <img
                      src={REVIEWS[activeIdx].avatar}
                      alt={REVIEWS[activeIdx].name}
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  <div>
                    <h4 className="font-serif text-neutral-800 font-bold text-base md:text-lg leading-tight">
                      {REVIEWS[activeIdx].name}
                    </h4>
                    <span className="font-sans text-[11px] text-neutral-400 block mt-1">
                      {REVIEWS[activeIdx].date}
                    </span>
                  </div>
                </div>

                {/* Right: Stars and Quote Commentary */}
                <div className="flex-1 flex flex-col justify-center z-10 relative">
                  {/* Rating Stars block */}
                  <div className="flex gap-1.5 mb-4">
                    {Array.from({ length: REVIEWS[activeIdx].rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>

                  <p className="font-sans text-neutral-600 font-light text-sm md:text-base leading-relaxed italic mb-4">
                    &ldquo;{REVIEWS[activeIdx].comment}&rdquo;
                  </p>
                  
                  {/* Sourcing stamp */}
                  <div className="flex items-center gap-1.5 text-[11px] font-mono tracking-widest uppercase text-neutral-400 font-medium">
                    <span className="w-4 h-[1px] bg-neutral-300 inline-block" />
                    Avaliado via Google Maps
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

          </div>

          {/* Navigation Control Buttons */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevReview}
              className="cursor-pointer p-4 rounded-full bg-white border border-neutral-100 hover:border-[#F8D7E5] text-neutral-600 hover:text-[#FF6FAE] transition-all hover:scale-105 active:scale-95 shadow-md shadow-neutral-100"
              aria-label="Anterior depoimento"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            {/* Sliding tracker dots */}
            <div className="flex gap-2.5">
              {REVIEWS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIdx(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    activeIdx === idx ? "w-8 bg-[#FF6FAE]" : "w-2.5 bg-neutral-200"
                  }`}
                  aria-label={`Visualizar depoimento ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextReview}
              className="cursor-pointer p-4 rounded-full bg-white border border-neutral-100 hover:border-[#F8D7E5] text-neutral-600 hover:text-[#FF6FAE] transition-all hover:scale-105 active:scale-95 shadow-md shadow-neutral-100"
              aria-label="Próximo depoimento"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
