import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, ArrowRight } from "lucide-react";

const links = [
  { label: "Programs", href: "#features" },
  { label: "Community", href: "#community" },
  { label: "Marketplace", href: "#services" },
  { label: "About", href: "#about" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled 
          ? "bg-white/95 backdrop-blur-md py-3 border-b border-border/40 shadow-none" 
          : "bg-transparent py-6 border-b border-transparent shadow-none"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-2xl font-bold text-brand-pink group-hover:text-brand-pink/80 transition-colors">Woddi</span>
          <span className="hidden sm:inline text-[9px] text-brand-pink/60 font-black bg-brand-pink/5 px-2 py-0.5 rounded-full uppercase tracking-widest border border-brand-pink/10">Mother Network</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-10">
          {links.map((l) => (
            <a 
              key={l.label} 
              href={l.href} 
              className="text-sm text-brand-dark/70 hover:text-brand-pink transition-all font-bold tracking-tight"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/login">
            <Button variant="ghost" size="sm" className="font-bold text-brand-dark hover:text-brand-pink hover:bg-transparent transition-colors">
              Log In
            </Button>
          </Link>
          <Link to="/register">
            <Button 
              size="sm" 
              className="rounded-full px-8 font-bold bg-brand-pink hover:bg-brand-pink/90 text-white transition-all active:scale-95 border border-brand-pink shadow-none"
            >
              Join Woddi <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-muted/50 text-brand-dark hover:bg-muted transition-colors" 
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white border-b border-border p-6 flex flex-col gap-6 animate-in slide-in-from-top duration-300">
          {links.map((l) => (
            <a 
              key={l.label} 
              href={l.href} 
              className="text-lg text-brand-dark/80 font-bold hover:text-brand-pink" 
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <div className="flex flex-col gap-3 pt-4 border-t border-border/40">
            <Link to="/login" onClick={() => setOpen(false)}>
              <Button variant="ghost" className="font-bold w-full justify-center h-12">Log In</Button>
            </Link>
            <Link to="/register" onClick={() => setOpen(false)}>
              <Button className="rounded-full font-bold bg-brand-pink text-white w-full h-12 border border-brand-pink">Join Woddi</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
