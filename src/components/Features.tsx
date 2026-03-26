import React from "react";
import { motion } from "framer-motion";
import { 
  HeartPulse, 
  Wallet, 
  BookOpen,
  Users,
  Briefcase, 
  ShoppingBag,
  ArrowUpRight
} from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Education & Courses",
    badge: "42+ Curated Courses",
    description: "Full LMS with 42+ curated courses on parenting, finance, health, and career. Earn certificates, track progress, and learn from local expert mentors.",
    color: "bg-blue-500/10 text-blue-500",
  },
  {
    icon: Users,
    title: "Community & Forum",
    badge: "500+ Communities",
    description: "Join 500+ communities. Discuss parenting tips, share experiences, earn badges on the leaderboard, and connect with mothers who understand your journey.",
    color: "bg-emerald-500/10 text-emerald-500",
  },
  {
    icon: Wallet,
    title: "Finance & Savings",
    badge: "₦10K–₦500K Loans",
    description: "Access digital savings groups (Ajo/Esusu), micro-loans from ₦10K–₦500K, and transparent financial tools built for women-led households.",
    color: "bg-amber-500/10 text-amber-500",
  },
  {
    icon: ShoppingBag,
    title: "Marketplace & Commerce",
    badge: "Trusted Vendors",
    description: "Shop vetted baby care, maternity, and educational products from trusted local vendors. Full checkout with Paystack, tracking, and delivery confirmation.",
    color: "bg-pink-500/10 text-pink-500",
  },
  {
    icon: HeartPulse,
    title: "Health & Telemedicine",
    badge: "24/7 Access",
    description: "Access 24/7 doctors, 100+ health articles, prenatal to mental wellness guides, and book video consultations — no matter where you are in Africa.",
    color: "bg-rose-500/10 text-rose-500",
  },
  {
    icon: Briefcase,
    title: "Career & Mentorship",
    badge: "AI Mentor Matching",
    description: "AI-powered mentor matching, flexible remote job listings, competitions with cash prizes, and professional development tailored for mothers.",
    color: "bg-indigo-500/10 text-indigo-500",
  },
];

const Features = () => {
  return (
    <section className="py-12 lg:py-20 bg-white relative overflow-hidden" id="features">
      {/* Subtle Background Elements */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-brand-pink/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-brand-purple/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] font-bold text-brand-pink tracking-wider mb-4"
          >
            Capabilities
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-brand-dark mb-6 leading-tight"
          >
            Differentiated features that go far beyond a <br className="hidden md:block" />
            <span className="text-brand-pink italic tracking-tight">typical community app.</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              className="group relative"
            >
              {/* Feature Header */}
              <div className="flex items-start justify-between mb-6">
                <div className={`w-12 h-12 rounded-2xl ${f.color} flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                  <f.icon className="w-6 h-6" />
                </div>
                <span className="text-[9px] font-bold text-muted-foreground/40 tracking-wider bg-muted/30 px-3 py-1.5 rounded-full group-hover:bg-brand-pink/10 group-hover:text-brand-pink transition-colors duration-300">
                  {f.badge}
                </span>
              </div>

              {/* Feature Content */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-brand-dark tracking-tight">{f.title}</h3>
                  <ArrowUpRight className="w-4 h-4 text-brand-pink opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300" />
                </div>
                <p className="text-muted-foreground text-sm lg:text-[15px] leading-relaxed max-w-[90%] group-hover:text-brand-dark transition-colors duration-300">
                  {f.description}
                </p>
              </div>

              {/* Perspective Decorative Underline */}
              <div className="absolute -bottom-6 left-0 w-0 h-px bg-gradient-to-r from-brand-pink/40 to-transparent group-hover:w-full transition-all duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

