import { motion } from "framer-motion";
import { User, Crown, GraduationCap, Store, Building2 } from "lucide-react";

const roles = [
  {
    icon: User,
    title: "Free Member",
    description: "Access courses, community forums, marketplace, and basic features at no cost.",
    badge: "Free",
  },
  {
    icon: Crown,
    title: "Premium Member",
    description: "Unlock premium courses, advanced features, priority support, and exclusive content.",
    badge: "Premium",
  },
  {
    icon: GraduationCap,
    title: "Mentor",
    description: "Create and publish courses, access mentor tools, and guide other mothers on their journey.",
    badge: "Teaching",
  },
  {
    icon: Store,
    title: "Shop Owner",
    description: "Manage your store, list products, track orders, and coordinate deliveries within Woddi.",
    badge: "Commercial",
  },
  {
    icon: Building2,
    title: "Sponsor",
    description: "Run impact campaigns, track fund deployment, and measure social impact analytics.",
    badge: "Corporate",
  },
];

const UserRoles = () => {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">For Everyone</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
            A role for{" "}
            <span className="text-gradient-primary">every woman.</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Whether you're learning, teaching, selling, or sponsoring — Woddi has a place for you.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {roles.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="text-center p-6 rounded-2xl border border-border bg-card hover:border-primary/30 transition-colors"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <r.icon className="w-7 h-7 text-primary" />
              </div>
              <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-secondary bg-secondary/10 px-2 py-0.5 rounded-full mb-3">
                {r.badge}
              </span>
              <h3 className="text-sm font-bold mb-2">{r.title}</h3>
              <p className="text-muted-foreground text-xs leading-relaxed">{r.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UserRoles;
