import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface Props {
  images: string[];
  interval?: number;
}

export default function ImageCarousel({ images, interval = 3500 }: Props) {
  const [index, setIndex] = useState(0);
  const timerRef = useRef<number | null>(null);
  const hovering = useRef(false);

  useEffect(() => {
    const start = () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      timerRef.current = window.setInterval(() => {
        if (!hovering.current) setIndex((i) => (i + 1) % images.length);
      }, interval);
    };
    if (images.length > 0) start();
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [images.length, interval]);

  const onEnter = () => {
    hovering.current = true;
  };
  const onLeave = () => {
    hovering.current = false;
  };

  return (
    <div
      className="w-full h-full relative overflow-hidden rounded-[2.5rem]"
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      {images.map((src, i) => (
        <AnimatePresence key={src}>
          <motion.img
            key={src}
            src={src}
            alt={`carousel-${i}`}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={index === i ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>
      ))}
    </div>
  );
}
