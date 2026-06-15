import { useEffect, useState } from "react";
import { motion } from "motion/react";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
  color: string;
}

export default function ParticleBackdrop() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate organic positions for particles throughout the vertical scroll height
    const colors = [
      "bg-amber-300/40", // Sugary Golden Spark
      "bg-pink-300/50",  // Sweet Pink
      "bg-rose-400/40",  // Deep pink
      "bg-white/60",     // Sugar crystal
      "border border-[#D4AF37]/40 bg-[#FFF5EE]" // Golden ring sparkle
    ];

    const generated: Particle[] = Array.from({ length: 14 }).map((_, i) => ({
      id: i,
      x: Math.random() * 95, // horizontal position %
      y: Math.random() * 95, // vertical position %
      size: Math.random() * 12 + 6, // 6px to 18px
      opacity: Math.random() * 0.4 + 0.2, // 20% to 60%
      duration: Math.random() * 18 + 12, // 12s to 30s
      delay: Math.random() * 3,
      color: colors[i % colors.length]
    }));

    setParticles(generated);
  }, []);

  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className={`absolute rounded-full pointer-events-none ${p.color}`}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
          }}
          animate={{
            y: [0, -100, 100, 0],
            x: [0, 50, -50, 0],
            scale: [1, 1.2, 0.8, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
