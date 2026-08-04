import { Brain, Github, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="border-t border-border/50 bg-muted/30">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <Link to="/" className="flex items-center gap-2.5 mb-3">
            <div className="w-8 h-8 rounded-xl bg-primary/10 border border-primary/15 flex items-center justify-center">
              <Brain className="w-4 h-4 text-primary" />
            </div>
            <span className="font-display font-extrabold gradient-text">AttendIQ</span>
          </Link>
          <p className="text-sm text-muted-foreground leading-relaxed">
            AI-powered smart attendance and academic risk detection system for modern colleges.
          </p>
        </div>
        <div>
          <h4 className="font-display font-bold text-sm mb-4">Quick Links</h4>
          <div className="space-y-2.5">
            {["Features", "Student", "Dashboard", "Analytics"].map((item) => (
              <Link key={item} to={`/${item.toLowerCase()}`} className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                {item}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-display font-bold text-sm mb-4">Connect</h4>
          <div className="flex gap-3">
            <a href="#" className="w-10 h-10 rounded-xl bg-muted/60 border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all">
              <Github size={16} />
            </a>
            <a href="#" className="w-10 h-10 rounded-xl bg-muted/60 border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all">
              <Twitter size={16} />
            </a>
          </div>
        </div>
      </div>
      <div className="mt-12 pt-6 border-t border-border/30 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-muted-foreground">
        <span>© 2026 AttendIQ — V.S.M College Of Engineering</span>
        <span className="text-primary font-medium">🏆 Built for Hackathon — Team AttendIQ</span>
      </div>
    </div>
  </footer>
);

export default Footer;
