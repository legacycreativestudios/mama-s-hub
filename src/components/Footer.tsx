const footerLinks = {
  Platform: ["Courses", "Community", "Marketplace", "Telemedicine", "Job Portal"],
  Company: ["About Us", "Careers", "Contact", "Partners", "Press"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
  Support: ["Help Centre", "FAQ", "Feedback", "Report Issue"],
};

const Footer = () => {
  return (
    <footer className="py-16 bg-brand-dark text-primary-foreground/80">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-primary-foreground mb-2">
              <span className="text-gradient-primary">Woddi</span>
            </h3>
            <p className="text-primary-foreground/50 text-sm leading-relaxed">
              Good Mother Network. Built for African mothers. Powered by community.
            </p>
            <div className="flex gap-3 mt-4">
              <span className="text-xs bg-primary-foreground/10 px-3 py-1 rounded-full">🇳🇬 Nigeria</span>
              <span className="text-xs bg-primary-foreground/10 px-3 py-1 rounded-full">🇰🇪 Kenya</span>
              <span className="text-xs bg-primary-foreground/10 px-3 py-1 rounded-full">🇬🇭 Ghana</span>
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-primary-foreground mb-4">{category}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-primary-foreground/50 hover:text-primary-foreground transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-primary-foreground/40 text-xs">
            © {new Date().getFullYear()} Woddi Good Mother Network. All rights reserved.
          </p>
          <div className="flex gap-6 text-primary-foreground/40 text-xs">
            <span>English</span>
            <span>Yoruba</span>
            <span>Hausa</span>
            <span>Igbo</span>
            <span>Français</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
