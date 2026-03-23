import { motion } from "framer-motion";
import { UserPlus, Sparkles, Rocket } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    step: "01",
    title: "Sign Up Free",
    description: "Create your account in seconds. Tell us about your children, interests, and goals so we can personalise your experience.",
  },
  {
    icon: Sparkles,
    step: "02",
    title: "Get Personalised",
    description: "Our 5-step onboarding wizard customises your dashboard, course recommendations, community groups, and mentorship matches.",
  },
  {
    icon: Rocket,
    step: "03",
    title: "Grow & Thrive",
    description: "Access courses, join savings groups, shop the marketplace, book telemedicine, find jobs — all from one beautiful app.",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-20 lg:py-28 bg-muted/30" id="about">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">How It Works</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
            Your journey starts{" "}
            <span className="text-gradient-primary">in minutes.</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            From sign-up to your personalised dashboard — it's seamless.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="relative text-center"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-pink mb-6 shadow-lg shadow-primary/20">
                <s.icon className="w-9 h-9 text-primary-foreground" />
              </div>
              <div className="text-xs font-bold text-primary mb-2 uppercase tracking-widest">Step {s.step}</div>
              <h3 className="text-xl font-bold mb-3">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mx-auto">{s.description}</p>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 -right-6 lg:-right-10 w-12 lg:w-20 border-t-2 border-dashed border-primary/30" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
