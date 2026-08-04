import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  hover?: boolean;
}

const GlassCard = ({ children, className = "", delay = 0, hover = true }: GlassCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    whileHover={hover ? { y: -8, transition: { duration: 0.25 } } : undefined}
    className={`bg-card rounded-2xl p-7 border border-border/60 shadow-[var(--shadow-medium)] hover:shadow-[var(--shadow-large)] transition-all duration-300 ${className}`}
  >
    {children}
  </motion.div>
);

export default GlassCard;
