import { Flame } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-card border-t border-border py-12 mt-auto">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2 font-heading text-lg font-bold text-primary">
          <Flame className="w-5 h-5" />
          SkillSwap
        </div>
        <div className="flex gap-6 text-sm text-muted-foreground">
          <Link to="/" className="hover:text-primary transition-colors">About</Link>
          <Link to="/" className="hover:text-primary transition-colors">Contact</Link>
          <Link to="/" className="hover:text-primary transition-colors">Terms</Link>
        </div>
        <p className="text-xs text-muted-foreground">© 2025 SkillSwap. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
