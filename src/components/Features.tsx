import { motion } from "framer-motion";
import { BookOpen, Users, Wallet, ShoppingBag, HeartPulse, Briefcase } from "lucide-react";

const pillars = [
  { icon: BookOpen, title: "Education", color: "text-primary" },
  { icon: Users, title: "Community", color: "text-secondary" },
  { icon: Wallet, title: "Finance", color: "text-success" },
  { icon: ShoppingBag, title: "Commerce", color: "text-warning" },
  { icon: HeartPulse, title: "Health", color: "text-destructive" },
  { icon: Briefcase, title: "Career", color: "text-secondary" },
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

        <div className="flex flex-wrap justify-center gap-4 max-w-2xl mx-auto">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.3 }}
              className="flex items-center gap-2.5 px-5 py-3 rounded-full border border-border bg-card hover:border-primary/30 transition-colors"
            >
              <p.icon className={`w-5 h-5 ${p.color}`} />
              <span className="text-sm font-semibold text-foreground">{p.title}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
