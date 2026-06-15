import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Clock, Navigation, Copy, Check, Heart, ShieldAlert } from "lucide-react";

export default function Location() {
  const [copied, setCopied] = useState(false);
  const addressText = "R. Cel. Fernando Prestes, 215, Centro - Itapetininga/SP, CEP 18200-230";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(addressText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const openGoogleMaps = () => {
    const destination = encodeURIComponent("R. Cel. Fernando Prestes, 215, Centro, Itapetininga - SP, 18200-230");
    window.open(`https://www.google.com/maps/search/?api=1&query=${destination}`, "_blank");
  };

  return (
    <section id="localizacao" className="relative py-24 bg-gradient-to-b from-[#FFF5EE] via-[#FFFFFF] to-[#FFFFFF] overflow-hidden select-none">
      
      {/* Background Sweet Gradients */}
      <div className="absolute top-1/2 left-[-10%] w-96 h-96 rounded-full bg-pink-100/30 blur-3xl" />
      <div className="absolute bottom-0 right-[-10%] w-80 h-80 rounded-full bg-[#FFF5EE]/60 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title panel */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest text-[#FF6FAE] uppercase block mb-3 font-sans">
            Visite Nossa Doceria
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-neutral-800 leading-tight">
            Onde encontrar a doçura
          </h2>
        </div>

        {/* Dynamic Card Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-6xl mx-auto">
          
          {/* Left Block: Time, Services & Address */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white border border-[#F8D7E5]/70 rounded-[2.5rem] p-8 md:p-10 shadow-xl flex-1 flex flex-col justify-between"
            >
              <div>
                {/* Header Spot */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-2xl bg-[#FFF5EE] border border-[#F8D7E5]/40 text-[#FF6FAE]">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl md:text-2xl text-neutral-800 font-bold">Endereço Principal</h3>
                    <p className="font-sans text-xs text-neutral-400">Itapetininga, SP</p>
                  </div>
                </div>

                {/* Main Physical Address String */}
                <p className="font-sans text-neutral-600 text-sm md:text-base leading-relaxed mb-8">
                  <strong>Delícias da Gabi Doceria</strong> <br />
                  Rua Cel. Fernando Prestes, 215 <br />
                  Centro — Itapetininga/SP <br />
                  CEP 18200-230
                </p>

                {/* Service Offerings Badges with checks */}
                <div className="space-y-3 mb-8">
                  <div className="flex items-center gap-3 text-sm text-neutral-700 font-medium">
                    <span className="p-1 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    Refeição no local
                  </div>
                  <div className="flex items-center gap-3 text-sm text-neutral-700 font-medium">
                    <span className="p-1 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    Retirada na porta
                  </div>
                  <div className="flex items-center gap-3 text-sm text-neutral-700 font-medium">
                    <span className="p-1 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    Entrega segura sem contato
                  </div>
                </div>
              </div>

              {/* Address Action button row */}
              <div className="border-t border-neutral-100 pt-6 mt-6 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
                <button
                  onClick={copyToClipboard}
                  className="cursor-pointer px-5 py-3.5 rounded-full border border-neutral-200 text-neutral-700 hover:border-[#FF6FAE] hover:text-[#FF6FAE] bg-white transition-colors text-xs font-semibold tracking-wide uppercase flex items-center justify-center gap-2"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-500" />
                      Copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copiar Endereço
                    </>
                  )}
                </button>
                <button
                  onClick={openGoogleMaps}
                  className="cursor-pointer px-6 py-3.5 rounded-full bg-neutral-900 border border-neutral-900 text-white hover:bg-[#FF6FAE] hover:border-[#FF6FAE] transition-all text-xs font-semibold tracking-wide uppercase flex items-center justify-center gap-2 shadow-md hover:-translate-y-0.5"
                >
                  <Navigation className="w-4 h-4" />
                  Traçar Rota no Waze/Maps
                </button>
              </div>

            </motion.div>
          </div>

          {/* Right Block: Horário de Funcionamento + Cozy Visual Board */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white border border-[#F8D7E5]/70 rounded-[2.5rem] p-8 md:p-10 shadow-xl flex-1 flex flex-col justify-between"
            >
              <div>
                {/* Header Spot */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-2xl bg-amber-50 border border-amber-100 text-[#D4AF37]">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl md:text-2xl text-neutral-800 font-bold">Horário de Funcionamento</h3>
                    <p className="font-sans text-xs text-neutral-400">Atendimento presencial e retiradas</p>
                  </div>
                </div>

                {/* Hours list detailing days */}
                <div className="border border-[#F8D7E5]/40 rounded-3xl p-5 bg-gradient-to-tr from-[#FFF5EE] to-[#FFF0F4]/30 space-y-4 mb-8">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-sans font-semibold text-neutral-700">Segunda-feira</span>
                    <span className="font-sans text-neutral-600 font-light">11h às 18h</span>
                  </div>
                  <div className="h-[1px] bg-[#F8D7E5]/40" />
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-sans font-semibold text-neutral-700">Terça-feira a Sábado</span>
                    <span className="font-sans text-neutral-600 font-light">11h às 18h</span>
                  </div>
                  <div className="h-[1px] bg-[#F8D7E5]/40" />
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-sans font-semibold text-neutral-400">Domingo</span>
                    <span className="font-sans text-rose-500 font-medium uppercase tracking-wider text-xs">Fechado</span>
                  </div>
                </div>

                {/* Callout Notice about fresh setup */}
                <div className="p-4 rounded-2xl bg-amber-50 text-amber-800 border border-amber-100 text-xs flex gap-3 items-start leading-relaxed font-sans font-light">
                  <ShieldAlert className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong>Instruções para Retirada:</strong> Como as tortas e brigadeiros são produzidos artesanalmente, recomendamos agendar sua retirada previamente via WhatsApp com 12h de antecedência para garantir a disponibilidade imediata fresca.
                  </div>
                </div>
              </div>

              {/* Tiny custom graphic representing map pin */}
              <div className="relative h-24 rounded-3xl overflow-hidden mt-8 border border-neutral-100 hidden sm:block">
                <div className="absolute inset-0 bg-neutral-50 flex items-center justify-center">
                  <div className="absolute inset-0 bg-[radial-gradient(#ec4899_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />
                  {/* Pointers mapping the pin */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="relative">
                      <div className="absolute inset-[-10px] bg-[#FF6FAE]/20 rounded-full animate-ping" />
                      <div className="w-6 h-6 rounded-full bg-[#FF6FAE] border-2 border-white shadow-md flex items-center justify-center">
                        <Heart className="w-3 h-3 text-white fill-white" />
                      </div>
                    </div>
                    <span className="text-[10px] font-semibold text-neutral-800 tracking-wider uppercase mt-1">Delícias da Gabi Doceria</span>
                  </div>
                </div>
              </div>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
