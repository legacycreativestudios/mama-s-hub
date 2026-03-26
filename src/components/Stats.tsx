import { motion } from "framer-motion";

const stats = [
  { value: "50K+", label: "Women Impacted" },
  { value: "120K+", label: "Courses Completed" },
  { value: "500+", label: "Active Communities" },
  { value: "₦2.5M+", label: "Loans Disbursed" },
];

const Stats = () => {
  return (
    <section className="py-8 bg-white border-y border-brand-pink/10 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="text-center group"
            >
              <div className="text-3xl lg:text-4xl font-bold text-brand-dark mb-1 group-hover:text-brand-pink transition-colors">{s.value}</div>
              <div className="text-muted-foreground text-xs lg:text-sm font-bold uppercase tracking-widest">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;
