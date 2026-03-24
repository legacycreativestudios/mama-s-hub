import { motion } from "framer-motion";
import { BookOpen, Users, Wallet, ShoppingBag, HeartPulse, Briefcase } from "lucide-react";

const pillars = [
  { icon: BookOpen, title: "Education", description: "42+ courses on parenting, finance, health & career with certificates.", color: "text-primary", bg: "bg-primary/10" },
  { icon: Users, title: "Community", description: "500+ forums to share experiences and connect with other mothers.", color: "text-secondary", bg: "bg-secondary/10" },
  { icon: Wallet, title: "Finance", description: "Digital savings groups (Ajo), micro-loans up to ₦500K.", color: "text-success", bg: "bg-success/10" },
  { icon: ShoppingBag, title: "Commerce", description: "Shop vetted baby care & maternity products from local vendors.", color: "text-warning", bg: "bg-warning/10" },
  { icon: HeartPulse, title: "Health", description: "Telemedicine, prenatal guides & mental wellness support.", color: "text-destructive", bg: "bg-destructive/10" },
  { icon: Briefcase, title: "Career", description: "AI mentor matching, remote jobs & competitions with cash prizes.", color: "text-secondary", bg: "bg-secondary/10" },
];

const Features = () => {
  return (
    <section className="py-16 lg:py-20 bg-background" id="features">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Six Integrated Pillars</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-3 mb-3">
            Everything she needs. <span className="text-primary">One platform.</span>
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            From pregnancy through raising teenagers — one trusted app that grows with her.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.3 }}
              className="flex items-start gap-3 p-4 rounded-xl border border-border bg-card hover:border-primary/30 transition-colors"
            >
              <div className={`w-10 h-10 shrink-0 rounded-lg ${p.bg} flex items-center justify-center`}>
                <p.icon className={`w-5 h-5 ${p.color}`} />
              </div>
              <div>
                <h3 className="text-sm font-bold mb-0.5">{p.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{p.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
