import { motion } from "framer-motion";
import { QrCode, ShieldAlert, Radio, Brain, Clock, Smartphone, BarChart3, Lock } from "lucide-react";
import AnimatedBackground from "@/components/AnimatedBackground";
import GlassCard from "@/components/GlassCard";

const features = [
  { icon: QrCode, title: "QR-Based Attendance", desc: "Students scan a dynamic QR code to mark attendance instantly. No manual roll calls needed." },
  { icon: ShieldAlert, title: "Anti-Proxy System", desc: "QR codes expire in seconds and are location-aware, preventing proxy attendance entirely." },
  { icon: Radio, title: "Real-Time Tracking", desc: "Professors see attendance counts update live as students check in during class." },
  { icon: Brain, title: "AI Academic Insights", desc: "Machine learning models detect at-risk students based on attendance patterns." },
  { icon: Clock, title: "Instant Reports", desc: "Generate comprehensive attendance reports for any course, section, or time period." },
  { icon: Smartphone, title: "Mobile-First Design", desc: "Fully responsive interface that works beautifully on any device." },
  { icon: BarChart3, title: "Advanced Analytics", desc: "Visual dashboards with charts, trends, and predictive metrics for administrators." },
  { icon: Lock, title: "Secure & Private", desc: "End-to-end encrypted data with role-based access control for all users." },
];

const Features = () => (
  <div className="min-h-screen pt-20 pb-12">
    <AnimatedBackground />
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold mb-4">
          Powerful <span className="gradient-text">Features</span>
        </h1>
        <p className="text-muted-foreground max-w-lg mx-auto text-lg">
          Everything you need to modernize attendance management and improve student outcomes.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((f, i) => (
          <GlassCard key={i} delay={i * 0.08} className="group">
            <div className="w-13 h-13 rounded-2xl bg-primary/8 border border-primary/15 flex items-center justify-center mb-5 group-hover:bg-primary/12 group-hover:border-primary/25 transition-all w-[52px] h-[52px]">
              <f.icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-display font-bold text-lg mb-2">{f.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
          </GlassCard>
        ))}
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-24 text-center bg-card rounded-3xl p-12 border border-border/60 shadow-[var(--shadow-large)] gradient-border max-w-2xl mx-auto"
      >
        <h2 className="font-display text-2xl sm:text-3xl font-extrabold mb-4">
          Ready to <span className="gradient-text">Transform</span> Attendance?
        </h2>
        <p className="text-sm text-muted-foreground mb-8">Join hundreds of institutions already using AttendIQ.</p>
        <a
          href="/student"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-primary text-primary-foreground font-bold text-sm hover:scale-105 active:scale-95 transition-all duration-200 shadow-[var(--shadow-glow)]"
        >
          Get Started Now
        </a>
      </motion.div>
    </div>
  </div>
);

export default Features;
