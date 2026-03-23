import { motion } from "framer-motion";
import { BookOpen, Users, Wallet, ShoppingBag, HeartPulse, Briefcase } from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Education & Courses",
    description: "Full LMS with 42+ curated courses on parenting, finance, health, and career. Earn certificates, track progress, and learn from local expert mentors.",
    gradient: "from-primary/15 to-primary/5",
    iconColor: "text-primary",
  },
  {
    icon: Users,
    title: "Community & Forum",
    description: "Join 500+ communities. Discuss parenting tips, share experiences, earn badges on the leaderboard, and connect with mothers who understand your journey.",
    gradient: "from-secondary/15 to-secondary/5",
    iconColor: "text-secondary",
  },
  {
    icon: Wallet,
    title: "Finance & Savings",
    description: "Access digital savings groups (Ajo/Esusu), micro-loans from ₦10K–₦500K, and transparent financial tools built for women-led households.",
    gradient: "from-success/15 to-success/5",
    iconColor: "text-success",
  },
  {
    icon: ShoppingBag,
    title: "Marketplace & Commerce",
    description: "Shop vetted baby care, maternity, and educational products from trusted local vendors. Full checkout with Paystack, tracking, and delivery confirmation.",
    gradient: "from-warning/15 to-warning/5",
    iconColor: "text-warning",
  },
  {
    icon: HeartPulse,
    title: "Health & Telemedicine",
    description: "Access 24 doctors, 100+ health articles, prenatal to mental wellness guides, and book video consultations — no matter where you are in Africa.",
    gradient: "from-destructive/15 to-destructive/5",
    iconColor: "text-destructive",
  },
  {
    icon: Briefcase,
    title: "Career & Mentorship",
    description: "AI-powered mentor matching, flexible remote job listings, competitions with cash prizes, and professional development tailored for mothers.",
    gradient: "from-secondary/15 to-secondary/5",
    iconColor: "text-secondary",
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
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Six Integrated Pillars</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
            Everything she needs.{" "}
            <span className="text-gradient-primary">One platform.</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Designed around the real life of an African mother — from pregnancy through raising teenagers.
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
              className="group relative p-7 rounded-2xl border border-border bg-card hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.gradient} flex items-center justify-center mb-5`}>
                <f.icon className={`w-7 h-7 ${f.iconColor}`} />
              </div>
              <h3 className="text-lg font-bold mb-2">{f.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">{f.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
