import { motion } from "framer-motion";

const stats = [
  { value: "50K+", label: "Active Mothers", trend: "+12% monthly" },
  { value: "120K+", label: "Courses Completed", trend: "+23%" },
  { value: "500+", label: "Active Communities", trend: "+8%" },
  { value: "₦2.5M+", label: "Loans Disbursed", trend: "+15%" },
];

const Stats = () => {
  return (
    <section className="py-16 bg-gradient-pink relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIxIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L3N2Zz4=')] opacity-50" />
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
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="text-center"
            >
              <div className="text-4xl lg:text-5xl font-bold text-primary-foreground mb-1">{s.value}</div>
              <div className="text-primary-foreground/80 text-sm font-medium">{s.label}</div>
              <div className="text-primary-foreground/50 text-xs mt-1">{s.trend}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;
