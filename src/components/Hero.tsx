import { motion } from "motion/react";
import { Sparkles, MessageCircle, ArrowRight, Instagram, MapPin } from "lucide-react";
import heroCake from "../imagens/gabi11.png";

export default function Hero() {
  const whatsappUrl = "https://wa.me/5515981353386?text=Ol%C3%A1%20Gabi!%20Visitei%20o%20seu%20site%20e%20gostaria%20de%20fazer%20um%20pedido%20gourmet.";

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#FFF5EE] via-[#FFF0F4] to-[#FFFFFF] select-none">
      {/* Decorative Blob */}
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] rounded-full bg-gradient-to-br from-[#F8D7E5]/50 to-[#FF6FAE]/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-10 w-[30vw] h-[30vw] rounded-full bg-gradient-to-tr from-[#FFF5EE] to-[#F8D7E5]/30 blur-3xl pointer-events-none" />

      {/* Modern Transparent Header */}
      <motion.header 
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between"
      >
        <span className="font-serif text-xl md:text-2xl font-bold text-neutral-800 tracking-tight flex items-center gap-2">
          Gabi
          <span className="text-[#FF6FAE] font-sans font-light">Doceria</span>
        </span>

        {/* Action button inside Header */}
        <div className="flex items-center gap-4">
          <a
            href="https://www.instagram.com/deliciasdagabidoceria/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-neutral-600 hover:text-[#FF6FAE] hover:scale-110 transition-transform duration-200 hidden sm:flex"
            aria-label="Instagram"
          >
            <Instagram className="w-5 h-5" />
          </a>
          <button
            onClick={() => scrollToSection("localizacao")}
            className="p-2 text-neutral-600 hover:text-[#FF6FAE] hover:scale-110 transition-transform duration-200 flex items-center gap-1 text-sm hidden md:flex"
          >
            <MapPin className="w-4 h-4 text-[#FF6FAE] -mt-0.5" />
            Centro, Itapetininga
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-full bg-neutral-900 text-white font-sans text-xs font-semibold tracking-wider uppercase hover:bg-[#FF6FAE] transition-all shadow-md shadow-neutral-950/5 hover:-translate-y-0.5 flex gap-2 items-center"
          >
            <MessageCircle className="w-4 h-4 text-[#F8D7E5]" />
            Pedir Agora
          </a>
        </div>
      </motion.header>

      {/* Hero Body Layout */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-8 pb-16">
        
        {/* Left Column: Premium Typography & Description */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          
          {/* Accent Gold Label */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-[#F8D7E5]/70 border border-[#FFF0F4] backdrop-blur-md px-4 py-1.5 rounded-full text-[#FF6FAE] text-xs font-semibold uppercase tracking-widest mb-6 w-fit"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
            Confeitaria Fina e Artesanal
          </motion.div>

          {/* Majestic Title */}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-neutral-800 leading-[1.1] tracking-tight mb-6">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
              className="block"
            >
              Os doces mais
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
              className="block font-normal text-gradient bg-gradient-to-r from-[#FF6FAE] via-rose-500 to-[#D4AF37] bg-clip-text text-transparent italic"
            >
              apaixonantes
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8, ease: "easeOut" }}
              className="block"
            >
              de Itapetininga
            </motion.span>
          </h1>

          {/* Beautiful Subtitle description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="text-neutral-600 text-base md:text-lg max-w-xl leading-relaxed mb-10 font-sans font-light"
          >
            Bolos decorados, tortas cremosas, brigadeiros finos e sobremesas requintadas elaboradas com ingredientes premium para acolher o paladar e eternizar seus melhores dias.
          </motion.p>

          {/* Action Clicks Group */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
          >
            <button
              onClick={() => scrollToSection("galeria")}
              className="group cursor-pointer px-8 py-4 rounded-full bg-gradient-to-r from-[#FF6FAE] to-rose-500 text-white font-semibold text-sm tracking-wide shadow-lg shadow-[#FF6FAE]/20 hover:shadow-xl hover:shadow-[#FF6FAE]/30 transition-all hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              Ver Nossas Criações
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full bg-white text-neutral-800 font-semibold text-sm tracking-wide border border-neutral-200 shadow-md hover:bg-neutral-50/80 transition-all hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4.5 h-4.5 text-[#FF6FAE]" />
              Fazer Encomenda
            </a>
          </motion.div>

          {/* Micro stats under the buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 1 }}
            className="mt-12 flex items-center gap-8 border-t border-neutral-200/60 pt-6 text-xs text-neutral-500 tracking-wider font-mono uppercase"
          >
            <div>
              <span className="text-neutral-800 font-bold block text-lg font-sans">100%</span>
              Artesanal
            </div>
            <div className="h-4 w-[1px] bg-neutral-300" />
            <div>
              <span className="text-neutral-800 font-bold block text-lg font-sans">Premium</span>
              Ingredientes
            </div>
            <div className="h-4 w-[1px] bg-neutral-300" />
            <div>
              <span className="text-neutral-800 font-bold block text-lg font-sans">Fresco</span>
              Feito no Dia
            </div>
          </motion.div>
        </div>

        {/* Right Column: Floating Luxury Graphics Stage */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          
          {/* Majestic Glow Ring Background */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-4 rounded-full border border-dashed border-[#FF6FAE]/30 pointer-events-none"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-10 rounded-full border border-dashed border-[#D4AF37]/20 pointer-events-none hidden sm:block"
          />

          {/* Floating decorative element (no text) */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-4 -right-2 z-20 bg-white/0 px-4 py-2 rounded-2xl shadow-none pointer-events-none"
          />

          {/* Floating Star Element */}
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 45, 0]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-8 left-10 z-20 bg-white/90 border border-[#FFF5EE] p-3 rounded-full shadow-lg flex items-center justify-center"
          >
            <Sparkles className="w-5 h-5 text-[#D4AF37]" />
          </motion.div>

          {/* Main Visual Frame (Glassmorphism stage + photo) */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.6, duration: 1, ease: "easeOut" }}
            className="relative w-[75vw] h-[75vw] sm:w-[420px] sm:h-[420px] rounded-full p-4 bg-gradient-to-tr from-white to-[#F8D7E5]/50 shadow-2xl border border-white/60 flex items-center justify-center"
          >
            <div className="absolute inset-2 rounded-full border-2 border-dashed border-[#FF6FAE]/20" />
            
            {/* The actual premium image wrapper */}
            <motion.div 
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.4 }}
              className="relative w-full h-full rounded-full overflow-hidden border-4 border-white shadow-xl"
            >
              <img
                src={heroCake}
                alt="Bolo Trufado Especial da Gabi"
                className="w-full h-full object-cover select-none pointer-events-none"
                referrerPolicy="no-referrer"
              />
              {/* Subtle Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
            </motion.div>
          </motion.div>
        </div>

      </div>

      {/* Floating Sparkles in down page arrow */}
      <div className="w-full flex justify-center py-4 relative z-10">
        <motion.button
          onClick={() => scrollToSection("sobre")}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-neutral-400 hover:text-[#FF6FAE] flex flex-col items-center gap-1 text-[11px] font-mono tracking-widest uppercase cursor-pointer"
        >
          <span>Descubra mais</span>
          <svg className="w-4 h-4 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.button>
      </div>
    </section>
  );
}
