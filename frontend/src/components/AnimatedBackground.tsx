import { motion } from "framer-motion";

const AnimatedBackground = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden">
    {/* Base white */}
    <div className="absolute inset-0 bg-background" />

    {/* Subtle grid */}
    <div className="absolute inset-0 animate-grid opacity-60" />

    {/* Floating gradient blobs */}
    <motion.div
      animate={{ x: [0, 80, 0], y: [0, -60, 0] }}
      transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-[120px]"
      style={{ background: "hsl(224 76% 53% / 0.06)" }}
    />
    <motion.div
      animate={{ x: [0, -60, 0], y: [0, 80, 0] }}
      transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full blur-[120px]"
      style={{ background: "hsl(187 92% 42% / 0.06)" }}
    />
    <motion.div
      animate={{ x: [0, 40, 0], y: [0, -40, 0] }}
      transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      className="absolute top-1/2 right-1/3 w-[350px] h-[350px] rounded-full blur-[120px]"
      style={{ background: "hsl(263 70% 58% / 0.05)" }}
    />
  </div>
);

export default AnimatedBackground;
