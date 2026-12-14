import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

export default function ParallaxPhoto({
  src,
  alt,
  range = [-16, 16],
  className = "",
  priority = false,
  imgClassName = "",
}) {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : range
  );

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-slate-100 ${className}`}
    >
      <motion.div
        style={{ y }}
        className="absolute -inset-y-6 inset-x-0 will-change-transform"
      >
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${imgClassName}`}
        />
      </motion.div>
    </div>
  );
}
