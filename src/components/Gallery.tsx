import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ZoomIn, ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { GALLERY_ITEMS } from "../data";
import { GalleryItem } from "../types";

export default function Gallery() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setSelectedIdx(index);
  };

  const closeLightbox = () => {
    setSelectedIdx(null);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx !== null) {
      setSelectedIdx((prev) => (prev === null ? null : prev === 0 ? GALLERY_ITEMS.length - 1 : prev - 1));
    }
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIdx !== null) {
      setSelectedIdx((prev) => (prev === null ? null : prev === GALLERY_ITEMS.length - 1 ? 0 : prev + 1));
    }
  };

  return (
    <section id="galeria" className="relative py-24 bg-gradient-to-b from-[#FFFFFF] to-[#FFF5EE] overflow-hidden select-none">
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Gallery Title Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
          <div>
            <span className="text-xs font-semibold tracking-widest text-[#FF6FAE] uppercase block mb-3 font-sans">
              Galeria de Sensações
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-neutral-800 leading-tight">
              Nossa vitrine <br />
              <span className="font-normal italic text-neutral-600">artística de encomendas</span>
            </h2>
          </div>
          <p className="font-sans text-neutral-500 font-light text-sm max-w-sm leading-relaxed">
            Navegue por pequenos flagrantes de casamentos reais, festas rústicas de aniversários e caixas gourmet entregues com carinho em Itapetininga. Clique sobre as fotos para ampliá-las.
          </p>
        </div>

        {/* Pinterest Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[250px]">
          {GALLERY_ITEMS.map((item, index) => {
            return (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                key={item.id}
                onClick={() => openLightbox(index)}
                className={`group relative overflow-hidden rounded-[2.5rem] border border-[#F8D7E5]/40 bg-white cursor-pointer ${
                  item.colsSpan || ""
                } ${item.rowsSpan || ""}`}
              >
                {/* Image Element */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Glass Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" />

                {/* Always visible linear gradient for smooth minimal display */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent md:bg-none group-hover:bg-gradient-to-t group-hover:from-black/70 group-hover:via-black/20" />

                {/* Hover action: only show zoom icon (no text) */}
                <div className="absolute bottom-4 right-4 p-2 bg-white/25 backdrop-blur-md rounded-full text-white border border-white/20 shadow-md opacity-80">
                  <ZoomIn className="w-5 h-5 text-white" />
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Lightbox Animated Backdrop Overlay */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          >
            {/* Close button (no title text) */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white border border-white/10 transition-colors z-10"
              aria-label="Close Lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Previous Image trigger */}
            <button
              onClick={prevImage}
              className="absolute left-6 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white border border-white/10 transition-colors hover:scale-105 hidden sm:block z-10"
              aria-label="Previous Image"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>

            {/* Main Active Media */}
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[75vh] w-full h-full flex flex-col justify-center items-center"
            >
              <img
                src={GALLERY_ITEMS[selectedIdx].image}
                alt={GALLERY_ITEMS[selectedIdx].title}
                className="max-w-full max-h-[65vh] object-contain rounded-2xl shadow-2xl border border-white/10 select-none"
                referrerPolicy="no-referrer"
              />
              
              {/* No textual footer - image only */}
            </motion.div>

            {/* Next Image trigger */}
            <button
              onClick={nextImage}
              className="absolute right-6 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white border border-white/10 transition-colors hover:scale-105 hidden sm:block z-10"
              aria-label="Next Image"
            >
              <ArrowRight className="w-6 h-6" />
            </button>

            {/* Mobile swipe info */}
            <div className="absolute bottom-6 text-neutral-400 text-xs font-sans tracking-wide sm:hidden">
              Toque fora para descartar a tela cheia
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
