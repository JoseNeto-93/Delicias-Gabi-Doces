import { motion } from "motion/react";
import { Star, ShieldCheck, Heart, Sparkles } from "lucide-react";
import ImageCarousel from "./ImageCarousel";
import gabi1 from "../imagens/gabi1.png";
import gabi2 from "../imagens/gabi2.png";
import gabi3 from "../imagens/gabi3.png";
import gabi4 from "../imagens/gabi4.png";
import gabi5 from "../imagens/gabi5.png";
import gabi6 from "../imagens/gabi6.png";
import gabi7 from "../imagens/gabi7.png";
import gabi8 from "../imagens/gabi8.png";
import gabi9 from "../imagens/gabi9.png";
import gabi10 from "../imagens/gabi10.png";
import gabi11 from "../imagens/gabi11.png";

export default function About() {
  const stats = [
    {
      value: "500+",
      label: "Avaliações no Google",
      sub: "Reconhecimento local real",
      icon: Star,
      iconColor: "text-amber-400"
    },
    {
      value: "4.8",
      label: "Nota no Google",
      sub: "Excelência em cada detalhe",
      icon: Sparkles,
      iconColor: "text-[#D4AF37]"
    },
    {
      value: "100%",
      label: "Clientes Satisfeitos",
      sub: "Momentos inesquecíveis",
      icon: Heart,
      iconColor: "text-[#FF6FAE]"
    }
  ];

  return (
    <section id="sobre" className="relative py-24 bg-gradient-to-b from-[#FFFFFF] to-[#FFF5EE] overflow-hidden">
      {/* Decorative Blur and grid background */}
      <div className="absolute top-20 right-[-10%] w-80 h-80 rounded-full bg-[#FFF0F4]/60 blur-3xl" />
      <div className="absolute bottom-10 left-[-10%] w-80 h-80 rounded-full bg-[#F8D7E5]/30 blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left: Cozy photo block with decorative offset frames */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden border border-[#F8D7E5] shadow-2xl z-10 bg-white"
            >
              <ImageCarousel
                images={[gabi1, gabi2, gabi3, gabi4, gabi5, gabi6, gabi7, gabi8, gabi9, gabi10, gabi11]}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
            </motion.div>

            {/* Behind Frame Offset */}
            <div className="absolute -top-6 -left-6 w-full h-full border-2 border-dashed border-[#FF6FAE]/20 rounded-[2.5rem] pointer-events-none z-0" />
            
            {/* Decorative stamp removed (text overlays removed) */}
          </div>

          {/* Right: Copywriting and animated counts */}
          <div className="lg:col-span-7 select-none">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-xs font-semibold tracking-widest text-[#FF6FAE] uppercase block mb-3 font-sans">
                Nossa Doce História
              </span>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-neutral-800 leading-tight mb-8">
                Uma experiência doce <br />
                <span className="font-normal italic text-neutral-600">em cada detalhe</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="space-y-6 text-neutral-600 font-sans font-light leading-relaxed"
            >
              <p>
                A <strong>Delícias da Gabi Doceria</strong> nasceu da paixão sincera pela confeitaria artística e artesanal, de mãos dadas com o desejo de criar pontes de açúcar entre datas marcantes e as memórias mais preciosas dos nossos clientes em <strong>Itapetininga e região</strong>.
              </p>
              <p>
                Acreditamos que um doce perfeito vai muito além da combinação milimétrica de ingredientes de elite; ele carrega o aroma do afeto cozido em fogo brando, a leveza do merengue fresco batido no dia e o carinho com que desenhamos as curvas de chocolate rústico. Cada receita é uma assinatura de carinho.
              </p>
            </motion.div>

            {/* Feature lists */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12"
            >
              {stats.map((stat, idx) => {
                const IconComp = stat.icon;
                return (
                  <motion.div
                    key={idx}
                    whileHover={{ y: -6 }}
                    className="p-5 rounded-3xl bg-white border border-[#F8D7E5]/60 shadow-md shadow-neutral-100/60 relative overflow-hidden group"
                  >
                    {/* Tiny decor pink corner */}
                    <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-bl from-[#FFF0F4] to-transparent rounded-bl-3xl group-hover:bg-[#FFF0F4]/40" />
                    
                    <div className="flex items-center gap-2 mb-3">
                      <IconComp className={`w-5 h-5 ${stat.iconColor}`} />
                      <span className="font-serif text-2xl font-bold text-neutral-800">
                        {stat.value}
                      </span>
                    </div>
                    <h3 className="font-sans font-semibold text-xs text-neutral-800 tracking-wide uppercase mb-1">
                      {stat.label}
                    </h3>
                    <p className="font-sans text-[11px] text-neutral-500 font-light">
                      {stat.sub}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
