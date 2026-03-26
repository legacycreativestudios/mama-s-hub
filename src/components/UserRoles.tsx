import { motion } from "framer-motion";
import { 
  User, 
  Crown, 
  GraduationCap, 
  Store, 
  Building2,
  ArrowUpRight
} from "lucide-react";

const roles = [
  {
    icon: User,
    title: "Free Member",
    description: "Access courses, community forums, marketplace, and basic features at no cost.",
    badge: "Free",
    color: "bg-blue-500/10 text-blue-500",
  },
  {
    icon: Crown,
    title: "Premium Member",
    description: "Unlock premium courses, advanced features, priority support, and exclusive content.",
    badge: "Premium",
    color: "bg-brand-pink/10 text-brand-pink",
  },
  {
    icon: GraduationCap,
    title: "Mentor",
    description: "Create and publish courses, access mentor tools, and guide other mothers on their journey.",
    badge: "Teaching",
    color: "bg-emerald-500/10 text-emerald-500",
  },
  {
    icon: Store,
    title: "Shop Owner",
    description: "Manage your store, list products, track orders, and coordinate deliveries within Woddi.",
    badge: "Commercial",
    color: "bg-amber-500/10 text-amber-500",
  },
  {
    icon: Building2,
    title: "Sponsor",
    description: "Run impact campaigns, track fund deployment, and measure social impact analytics.",
    badge: "Corporate",
    color: "bg-indigo-500/10 text-indigo-500",
  },
];

const UserRoles = () => {
  return (
    <section className="py-16 lg:py-24 bg-white relative overflow-hidden" id="roles">
      {/* Subtle Background Elements */}
      <div className="absolute top-1/2 -right-20 w-96 h-96 bg-brand-pink/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 -left-20 w-96 h-96 bg-brand-purple/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] font-black text-brand-pink uppercase tracking-[0.3em] mb-4"
          >
            For Everyone
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-brand-dark mb-6 leading-tight"
          >
            A role for <span className="text-brand-pink italic tracking-tight">every woman.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-sm lg:text-lg"
          >
            Whether you're learning, teaching, selling, or sponsoring — Woddi has a place for you.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-y-16 gap-x-8">
          {roles.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              className="group relative"
            >
              {/* Role Header */}
              <div className="flex flex-col items-center text-center mb-6">
                <div className={`w-14 h-14 rounded-2xl ${r.color} flex items-center justify-center mb-4 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                  <r.icon className="w-7 h-7" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/40 bg-muted/30 px-3 py-1 rounded-full group-hover:bg-brand-pink/10 group-hover:text-brand-pink transition-colors duration-300">
                  {r.badge}
                </span>
              </div>

              {/* Role Content */}
              <div className="text-center space-y-3">
                <div className="flex items-center justify-center gap-2">
                  <h3 className="text-lg font-bold text-brand-dark tracking-tight">{r.title}</h3>
                  <ArrowUpRight className="w-3.5 h-3.5 text-brand-pink opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300" />
                </div>
                <p className="text-muted-foreground text-xs leading-relaxed group-hover:text-brand-dark transition-colors duration-300">
                  {r.description}
                </p>
              </div>

              {/* Decorative Underline */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-0 h-px bg-gradient-to-r from-transparent via-brand-pink/40 to-transparent group-hover:w-full transition-all duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UserRoles;

