import { motion } from "motion/react";
import { MessageCircle, Heart, Instagram, Phone, MapPin, Sparkles, Send } from "lucide-react";

export default function Footer() {
  const whatsappUrl = "https://wa.me/5515981353386?text=Ol%C3%A1%20Gabi!%20Visitei%20o%20seu%20site%20e%20gostaria%20de%20fazer%20um%20pedido%20gourmet.";

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-gradient-to-t from-[#1F1116] to-[#2D1A21] text-[#FFF5EE] overflow-hidden select-none">
      
      {/* Decorative Blur Bubble */}
      <div className="absolute top-0 left-[-10%] w-96 h-96 rounded-full bg-[#FF6FAE]/10 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-[-10%] w-72 h-72 rounded-full bg-[#D4AF37]/5 blur-3xl pointer-events-none" />

      {/* --- SECTION 1: FINAL CTA BLOCK (Top Overlay Card) --- */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative bg-gradient-to-r from-[#FF6FAE] via-rose-600 to-amber-500 rounded-[3rem] p-10 md:p-16 text-center shadow-2xl overflow-hidden"
        >
          {/* Wave decor absolute behind */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.15),transparent_40%)]" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="absolute -top-16 -right-16 w-48 h-48 rounded-full border border-white/10"
          />

          <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
            {/* Sparkles visual badge */}
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="p-3 bg-white/10 rounded-full border border-white/20 text-[#FFF5EE] mb-6"
            >
              <Sparkles className="w-6 h-6 text-[#D4AF37]" />
            </motion.div>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white leading-tight mb-4 font-bold">
              Seu próximo momento especial começa aqui
            </h2>
            
            <p className="font-sans text-white/85 text-xs sm:text-sm md:text-base mb-10 max-w-lg font-light leading-relaxed">
              Traga os sabores dos seus sonhos para sua celebração particular. Faça seu pedido sob encomenda e retire tudo fresquinho no centro de Itapetininga.
            </p>

            {/* Main Action WhatsApp Trigger */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer inline-flex items-center gap-3 px-8 py-4.5 bg-white text-neutral-900 rounded-full font-sans text-sm md:text-base font-bold shadow-xl hover:shadow-2xl hover:bg-[#FFF5EE] hover:scale-105 active:scale-95 transition-all w-full sm:w-auto justify-center"
            >
              <MessageCircle className="w-5.5 h-5.5 text-[#FF6FAE] fill-[#FF6FAE]/10 animate-bounce" />
              Fazer Pedido pelo WhatsApp
            </a>

            {/* Direct Support Phone call */}
            <div className="mt-8 flex items-center justify-center gap-2 text-white/90 font-mono text-sm">
              <Phone className="w-4 h-4 text-[#D4AF37]" />
              WhatsApp: <span className="font-bold underline tracking-wider">(15) 98135-3386</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* --- SECTION 2: MAP SITEMAP INDEX METADATA --- */}
      <div className="max-w-7xl mx-auto px-6 py-12 border-t border-white/10 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-10">
        
        {/* Col 1: Branding block */}
        <div className="md:col-span-4 flex flex-col justify-start">
          <span className="font-serif text-2xl font-bold tracking-tight text-white flex items-center gap-1.5 mb-4">
            Delícias da Gabi
            <span className="p-1 px-1.5 rounded-lg bg-[#FF6FAE]/20 text-[#FF6FAE] text-[10px] font-bold font-sans">FINA</span>
          </span>
          <p className="font-sans text-xs text-neutral-400 font-light leading-relaxed mb-6">
            Confeitaria sofisticada de fabricação de bolos, tortas finas, doces gourmet, sobremesas exclusivas e kits festas artesanais sob encomenda. Elevando momentos comuns em Itapetininga / SP.
          </p>
          {/* Social connections */}
          <div className="flex gap-4 items-center">
            <a
              href="https://www.instagram.com/deliciasdagabidoceria/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-white/5 hover:bg-[#FF6FAE] hover:text-white text-neutral-300 transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-4.5 h-4.5" />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-white/5 hover:bg-emerald-500 hover:text-white text-neutral-300 transition-colors"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-4.5 h-4.5" />
            </a>
          </div>
        </div>

        {/* Col 2: Endereço Detalhes */}
        <div className="md:col-span-4 text-left">
          <h3 className="font-serif text-sm font-bold tracking-widest text-neutral-300 uppercase mb-4 pb-1.5 border-b border-white/5">
            Onde Estamos
          </h3>
          <ul className="space-y-3 font-sans text-xs text-neutral-400 font-light leading-relaxed">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4.5 h-4.5 text-[#FF6FAE] flex-shrink-0 mt-0.5" />
              <span>
                Rua Cel. Fernando Prestes, 215 <br />
                Centro — Itapetininga / SP <br />
                CEP: 18200-230
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
              <span>(15) 98135-3386</span>
            </li>
          </ul>
        </div>

        {/* Col 3: Horários Detalhes */}
        <div className="md:col-span-4 text-left">
          <h3 className="font-serif text-sm font-bold tracking-widest text-neutral-300 uppercase mb-4 pb-1.5 border-b border-white/5">
            Funcionamento
          </h3>
          <ul className="space-y-3 font-sans text-xs text-neutral-400 font-light leading-relaxed">
            <li>
              <strong>Segunda a Sábado:</strong> <br />
              11:00 às 18:00
            </li>
            <li>
              <strong>Domingo:</strong> <br />
              <span className="text-pink-400">Fechado para descanso da equipe</span>
            </li>
          </ul>
        </div>

      </div>

      {/* --- SECTION 3: BOTTOM COPYRIGHT LINE --- */}
      <div className="max-w-7xl mx-auto px-6 py-6 border-t border-white/5 relative z-10 flex flex-col sm:flex-row items-center justify-between text-[11px] font-sans text-neutral-500 font-light gap-4">
        <div>
          © {new Date().getFullYear()} Delícias da Gabi Doceria. Todos os direitos reservados.
        </div>
        <div className="flex items-center gap-1">
          Feito com <Heart className="w-3 h-3 text-[#FF6FAE] fill-[#FF6FAE]" /> com técnicas elegantes de confeitaria artesanal em Itapetininga/SP.
        </div>
        <button
          onClick={scrollToTop}
          className="cursor-pointer py-1 px-3 bg-white/5 hover:bg-white/10 rounded-full text-neutral-400 hover:text-white transition-colors"
        >
          Voltar ao Topo ↑
        </button>
      </div>

    </footer>
  );
}
