import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Scan, ShieldCheck, BarChart3, Sparkles } from "lucide-react";
import AnimatedBackground from "@/components/AnimatedBackground";
import GlassCard from "@/components/GlassCard";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 99.2, suffix: "%", label: "Accuracy" },
  { value: 2, prefix: "< ", suffix: "s", label: "Scan Time" },
  { value: 500, suffix: "+", label: "Students" },
  { value: 24, suffix: "/7", label: "Monitoring" },
];

const highlights = [
  { icon: Scan, title: "QR Attendance", desc: "Instant scan-based attendance with anti-proxy detection" },
  { icon: ShieldCheck, title: "Anti-Spoof", desc: "QR codes expire in seconds, preventing proxy attendance" },
  { icon: BarChart3, title: "Live Analytics", desc: "Real-time dashboards with attendance trends & patterns" },
  { icon: Sparkles, title: "AI Insights", desc: "Predictive risk detection for academic intervention" },
];

const CountUpNumber = ({ value, suffix = "", prefix = "" }: { value: number; suffix?: string; prefix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const duration = 1500;
    const steps = 40;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) { setCount(value); clearInterval(timer); }
      else setCount(Math.floor(current * 10) / 10);
    }, duration / steps);
    return () => clearInterval(timer);
  }, [started, value]);

  return (
    <div ref={ref} className="font-display text-3xl font-extrabold gradient-text">
      {prefix}{Number.isInteger(value) ? Math.floor(count) : count.toFixed(1)}{suffix}
    </div>
  );
};

const Landing = () => (
  <div className="min-h-screen">
    <AnimatedBackground />

    {/* Hero */}
    <section className="min-h-screen flex items-center justify-center pt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-primary/5 border border-primary/15 text-xs font-semibold text-primary mb-8"
          >
            <Sparkles size={14} />
            AI-Powered Attendance System
          </motion.div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-8xl font-extrabold leading-[1.05] mb-6">
            <span className="gradient-text">AttendIQ</span>
            <br />
            <span className="text-foreground">Smart Attendance</span>
            <br />
            <span className="text-muted-foreground">with AI</span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-xl sm:text-2xl text-muted-foreground font-medium max-w-xl mx-auto mb-4"
          >
            Attendance. Analytics. Action.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-sm text-muted-foreground/80 max-w-md mx-auto mb-12"
          >
            Transform how your institution tracks attendance and identifies at-risk students with cutting-edge AI.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/student"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-sm bg-primary text-primary-foreground hover:scale-105 active:scale-95 transition-all duration-200 shadow-[var(--shadow-glow)] animate-pulse-glow btn-glow-border"
            >
              Get Started <ArrowRight size={16} />
            </Link>
            <Link
              to="/dashboard"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-sm bg-card border border-border/60 text-foreground hover:bg-muted/60 hover:scale-105 active:scale-95 transition-all duration-200 shadow-[var(--shadow-soft)]"
            >
              View Demo
            </Link>
          </motion.div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-5 max-w-2xl mx-auto mt-24"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              className="bg-card rounded-2xl p-5 text-center border border-border/50 shadow-[var(--shadow-soft)] animate-float"
              style={{ animationDelay: `${i * 0.5}s` }}
            >
              <CountUpNumber value={stat.value} suffix={stat.suffix} prefix={stat.prefix} />
              <div className="text-xs text-muted-foreground font-medium mt-1.5">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* Highlights */}
    <section className="py-28 section-alt">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold mb-4">
            Why <span className="gradient-text">AttendIQ</span>?
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto text-lg">Everything your institution needs to modernize attendance tracking.</p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, i) => (
            <GlassCard key={i} delay={i * 0.1}>
              <div className="w-12 h-12 rounded-2xl bg-primary/8 border border-primary/15 flex items-center justify-center mb-5">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-bold text-lg mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default Landing;
