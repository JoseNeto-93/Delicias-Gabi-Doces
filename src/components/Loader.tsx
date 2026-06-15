import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Cake } from "lucide-react";

interface LoaderProps {
  onComplete: () => void;
  key?: string;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Show loader for 2.8 seconds, then trigger onComplete callback
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 600); // Wait for fade-out animation to complete
    }, 2800);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          id="app-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-radial from-[#FFF5EE] to-[#FFF0F4]"
        >
          {/* Subtle glowing ambient blobs behind */}
          <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-[#F8D7E5]/40 blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-[#FF6FAE]/20 blur-3xl" />

          {/* Sparkles Floating Gently */}
          <div className="relative flex flex-col items-center">
            {/* Logo Icon Container with golden/pink gradient */}
            <motion.div
              initial={{ scale: 0.4, opacity: 0, rotate: -20 }}
              animate={{ 
                scale: [0.4, 1.1, 1], 
                opacity: 1, 
                rotate: 0,
                transition: { duration: 1.2, ease: "easeOut" } 
              }}
              className="relative p-6 rounded-full bg-white shadow-xl shadow-brand-pink/10 border border-[#F8D7E5] flex items-center justify-center mb-6"
            >
              <Cake className="w-12 h-12 text-[#FF6FAE]" />
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 15, -15, 0]
                }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -top-1 -right-1 p-1 bg-white rounded-full shadow border border-[#F8D7E5]"
              >
                <Sparkles className="w-5 h-5 text-[#D4AF37]" />
              </motion.div>
            </motion.div>

            {/* Brand Title Animation */}
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ 
                y: 0, 
                opacity: 1,
                transition: { delay: 0.4, duration: 0.8, ease: "easeOut" } 
              }}
              className="font-serif text-3xl md:text-5xl text-neutral-800 tracking-tight text-center relative px-4"
            >
              Delícias da Gabi
              <motion.span 
                initial={{ width: 0 }}
                animate={{ width: "80%" }}
                transition={{ delay: 1, duration: 0.8, ease: "easeOut" }}
                className="absolute bottom-[-8px] left-[10%] h-[2px] bg-gradient-to-r from-transparent via-[#FF6FAE] to-transparent"
              />
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ y: 15, opacity: 0 }}
              animate={{ 
                y: 0, 
                opacity: 1,
                transition: { delay: 0.8, duration: 0.8, ease: "easeOut" } 
              }}
              className="font-sans text-xs md:text-sm tracking-[0.25em] uppercase text-[#FF6FAE] mt-5 font-semibold"
            >
              Confeitaria Artesanal Premium
            </motion.p>
          </div>

          {/* Interactive loading line */}
          <div className="absolute bottom-16 w-48 h-[2px] bg-neutral-200 rounded-full overflow-hidden">
            <motion.div
              initial={{ left: "-100%" }}
              animate={{ left: "100%" }}
              transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
              className="absolute top-0 bottom-0 w-1/3 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
            />
          </div>

          {/* Interactive City Label */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 1.2 }}
            className="absolute bottom-8 text-[11px] font-mono tracking-widest text-neutral-500 uppercase"
          >
            Itapetininga • SP
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
