import { motion } from "framer-motion";
import { BookOpen, Users, Wallet, ShoppingBag, HeartPulse, Briefcase } from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Education",
    description: "Curated courses on parenting, life skills, and child development — from local experts who understand your context.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Users,
    title: "Community",
    description: "Connect with mothers near you and across Africa. Share experiences, ask questions, and build lasting bonds.",
    color: "bg-secondary/20 text-secondary-foreground",
  },
  {
    icon: Wallet,
    title: "Finance",
    description: "Access micro-loans, savings groups, and transparent financial tools designed for women-led households.",
    color: "bg-earth-green/10 text-earth-green",
  },
  {
    icon: ShoppingBag,
    title: "Commerce",
    description: "Discover and buy vetted products — from baby essentials to school supplies — from trusted local vendors.",
    color: "bg-warm-gold/15 text-deep-brown",
  },
  {
    icon: HeartPulse,
    title: "Health",
    description: "Telemedicine, health tracking, and expert guidance for maternal and child wellness — no matter where you are.",
    color: "bg-destructive/10 text-destructive",
  },
  {
    icon: Briefcase,
    title: "Career",
    description: "Professional development, mentorship, and flexible opportunities for mothers re-entering or growing in the workforce.",
    color: "bg-accent/10 text-accent",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Features = () => {
  return (
    <section className="py-20 lg:py-28 bg-background" id="features">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Everything she needs.{" "}
            <span className="text-gradient-primary">One place.</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Six integrated pillars designed around the real life of an African mother.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={item}
              className="group relative p-6 rounded-2xl border border-border bg-card hover:shadow-xl hover:shadow-primary/5 transition-shadow duration-300"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${f.color}`}>
                <f.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">{f.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
