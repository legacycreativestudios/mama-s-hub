import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Programs", href: "#features" },
  { label: "Community", href: "#community" },
  { label: "Marketplace", href: "#services" },
  { label: "About", href: "#about" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <span className="text-2xl font-bold text-primary">Woddi</span>
          <span className="hidden sm:inline text-xs text-muted-foreground font-medium bg-muted px-2 py-0.5 rounded-full">GMN</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors font-medium">
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" size="sm" className="font-semibold">Log In</Button>
          <Button size="sm" className="rounded-full px-6 font-semibold bg-primary text-primary-foreground hover:bg-primary/90">Join Free</Button>
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-background px-4 py-4 flex flex-col gap-4">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="text-sm text-muted-foreground font-medium" onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <div className="flex gap-2 pt-2">
            <Button variant="ghost" size="sm" className="font-semibold">Log In</Button>
            <Button size="sm" className="rounded-full font-semibold bg-primary text-primary-foreground hover:bg-primary/90">Join Free</Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
