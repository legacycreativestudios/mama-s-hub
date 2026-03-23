const Footer = () => {
  return (
    <footer className="py-12 bg-deep-brown">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h3 className="text-2xl font-bold text-primary-foreground">Woddi</h3>
            <p className="text-primary-foreground/60 text-sm mt-1">Built for African mothers. Powered by community.</p>
          </div>
          <div className="flex gap-8 text-primary-foreground/60 text-sm">
            <a href="#features" className="hover:text-primary-foreground transition-colors">Features</a>
            <a href="#" className="hover:text-primary-foreground transition-colors">About</a>
            <a href="#" className="hover:text-primary-foreground transition-colors">Contact</a>
            <a href="#" className="hover:text-primary-foreground transition-colors">Privacy</a>
          </div>
        </div>
        <div className="border-t border-primary-foreground/10 mt-8 pt-8 text-center text-primary-foreground/40 text-xs">
          © {new Date().getFullYear()} Woddi. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
