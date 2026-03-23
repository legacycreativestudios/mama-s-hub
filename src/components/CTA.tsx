import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const CTA = () => {
  return (
    <section className="py-20 lg:py-28 bg-soft-cream">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Ready to join the movement?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
            Be among the first African mothers to experience a platform truly built for you. Sign up for early access — it's free.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-6 py-3 rounded-full border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring w-full sm:w-80"
            />
            <Button size="lg" className="rounded-full px-8 font-semibold shadow-lg shadow-primary/25">
              Get Early Access
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-4">No spam. Just updates on our launch. 💛</p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
