import { motion } from "motion/react";
import { Sparkles, Heart, MessageSquareText, Clock, Award, Truck } from "lucide-react";
import { DIFFERENTIALS } from "../data";

export default function Features() {

  // Dynamic Lucide Router helper
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case "Sparkles":
        return <Sparkles className="w-6 h-6 text-[#D4AF37]" />;
      case "Heart":
        return <Heart className="w-6 h-6 text-[#FF6FAE] fill-[#FF6FAE]/10" />;
      case "MessageCircleHeart":
        return <MessageSquareText className="w-6 h-6 text-[#FF6FAE]" />;
      case "Clock":
        return <Clock className="w-6 h-6 text-indigo-500" />;
      case "Award":
        return <Award className="w-6 h-6 text-amber-500" />;
      case "Truck":
        return <Truck className="w-6 h-6 text-rose-500" />;
      default:
        return <Sparkles className="w-6 h-6 text-[#FF6FAE]" />;
    }
  };

  return (
    <section id="features" className="relative py-24 bg-gradient-to-b from-[#FFFFFF] to-[#FFF5EE] overflow-hidden select-none">
      
      {/* Visual background accents */}
      <div className="absolute top-2/3 left-[5%] w-72 h-72 rounded-full bg-pink-100/30 blur-3xl pointer-events-none" />
      <div className="absolute top-10 right-0 w-80 h-80 rounded-full bg-amber-50/50 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Title panel */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-widest text-[#FF6FAE] uppercase block mb-3 font-sans">
            Pilares da Excelência
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-neutral-800 leading-tight">
            Com compromisso, amor e rigor em cada fornada
          </h2>
        </div>

        {/* Bento/Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DIFFERENTIALS.map((diff, index) => {
            return (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                key={diff.id}
                className="group p-8 rounded-[2.5rem] bg-white border border-[#F8D7E5]/50 hover:border-[#FF6FAE]/35 shadow-md shadow-neutral-100 hover:shadow-xl hover:shadow-[#FF6FAE]/5 transition-all duration-300 relative overflow-hidden"
              >
                {/* Accent mini blob in corner on hover */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#FFF5EE] to-transparent rounded-bl-[2.5rem] pointer-events-none transition-transform duration-300 scale-90 group-hover:scale-110" />

                {/* Styled Circle Icon Frame */}
                <div className="w-14 h-14 rounded-2xl bg-[#FFF5EE] border border-[#F8D7E5]/30 flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300">
                  {renderIcon(diff.iconName)}
                </div>

                {/* Text Content */}
                <h3 className="font-serif text-xl text-neutral-800 font-bold mb-3">
                  {diff.title}
                </h3>
                
                <p className="font-sans text-neutral-500 font-light text-sm leading-relaxed">
                  {diff.description}
                </p>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
