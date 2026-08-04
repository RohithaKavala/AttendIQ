import { motion } from "framer-motion";
import { BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Brain, TrendingUp, AlertTriangle, ShieldCheck } from "lucide-react";
import AnimatedBackground from "@/components/AnimatedBackground";
import GlassCard from "@/components/GlassCard";

const attendanceData = [
  { day: "Mon", present: 42, absent: 8 },
  { day: "Tue", present: 45, absent: 5 },
  { day: "Wed", present: 38, absent: 12 },
  { day: "Thu", present: 44, absent: 6 },
  { day: "Fri", present: 40, absent: 10 },
];

const riskData = [
  { name: "Low Risk", value: 65, color: "hsl(142, 76%, 36%)" },
  { name: "Medium Risk", value: 25, color: "hsl(38, 92%, 50%)" },
  { name: "High Risk", value: 10, color: "hsl(0, 72%, 51%)" },
];

const trendData = [
  { week: "W1", rate: 78 },
  { week: "W2", rate: 82 },
  { week: "W3", rate: 75 },
  { week: "W4", rate: 88 },
  { week: "W5", rate: 85 },
  { week: "W6", rate: 91 },
];

const riskyStudents = [
  { name: "David Lee", attendance: "52%", risk: "High", trend: "↓" },
  { name: "Sarah Kim", attendance: "61%", risk: "Medium", trend: "↓" },
  { name: "Tom Brown", attendance: "65%", risk: "Medium", trend: "→" },
  { name: "Mia Chen", attendance: "58%", risk: "High", trend: "↓" },
];

const tooltipStyle = {
  background: "hsl(0 0% 100%)",
  border: "1px solid hsl(220 13% 91%)",
  borderRadius: "12px",
  fontSize: "12px",
  boxShadow: "0 4px 6px -1px rgba(0,0,0,0.07)",
};

const Analytics = () => (
  <div className="min-h-screen pt-20 pb-12">
    <AnimatedBackground />
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
        <div className="flex items-center gap-3 mb-1">
          <Brain className="w-7 h-7 text-primary" />
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold">AI <span className="gradient-text">Analytics</span></h1>
        </div>
        <p className="text-sm text-muted-foreground mt-2">Predictive insights & academic risk detection</p>
      </motion.div>

      {/* AI Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card rounded-3xl p-7 mb-10 border border-border/60 shadow-[var(--shadow-medium)] gradient-border flex flex-col sm:flex-row items-center gap-5"
      >
        <div className="w-14 h-14 rounded-2xl bg-primary/8 border border-primary/15 flex items-center justify-center flex-shrink-0 animate-pulse-glow">
          <Brain className="w-7 h-7 text-primary" />
        </div>
        <div>
          <h3 className="font-display font-bold text-lg">AI Risk Detection Active</h3>
          <p className="text-sm text-muted-foreground">Monitoring 500 students across 12 courses. 4 students flagged for intervention.</p>
        </div>
      </motion.div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Bar Chart */}
        <GlassCard delay={0.1}>
          <h3 className="font-display font-bold mb-5 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-primary" /> Weekly Attendance
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={attendanceData}>
              <XAxis dataKey="day" stroke="hsl(220 9% 46%)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="hsl(220 9% 46%)" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="present" fill="hsl(224, 76%, 53%)" radius={[6, 6, 0, 0]} />
              <Bar dataKey="absent" fill="hsl(0, 72%, 51%)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Pie Chart */}
        <GlassCard delay={0.2}>
          <h3 className="font-display font-bold mb-5 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-primary" /> Risk Distribution
          </h3>
          <div className="flex items-center gap-6">
            <ResponsiveContainer width="50%" height={200}>
              <PieChart>
                <Pie data={riskData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value">
                  {riskData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-3">
              {riskData.map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-muted-foreground">{item.name}</span>
                  <span className="text-sm font-bold ml-auto">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>

        {/* Trend Line */}
        <GlassCard delay={0.3}>
          <h3 className="font-display font-bold mb-5 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-primary" /> Attendance Trend
          </h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={trendData}>
              <XAxis dataKey="week" stroke="hsl(220 9% 46%)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="hsl(220 9% 46%)" fontSize={12} tickLine={false} axisLine={false} domain={[60, 100]} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="rate" stroke="hsl(224, 76%, 53%)" strokeWidth={2.5} dot={{ r: 4, fill: "hsl(224, 76%, 53%)" }} />
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* At-Risk Students */}
        <GlassCard delay={0.4} hover={false}>
          <h3 className="font-display font-bold mb-5 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-warning" /> At-Risk Students
          </h3>
          <div className="space-y-3">
            {riskyStudents.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center justify-between p-4 rounded-2xl bg-muted/40 border border-border/40"
              >
                <div>
                  <p className="text-sm font-semibold">{s.name}</p>
                  <p className="text-xs text-muted-foreground">Attendance: {s.attendance}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">{s.trend}</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    s.risk === "High" ? "bg-danger/10 text-danger" : "bg-warning/10 text-warning"
                  }`}>
                    {s.risk}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  </div>
);

export default Analytics;
