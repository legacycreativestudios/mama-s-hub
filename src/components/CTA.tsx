import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-20 lg:py-28 bg-muted/30 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-3xl" />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto text-center"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Ready to join the{" "}
            <span className="text-primary">movement?</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
            Be among the first African mothers to experience a platform truly built for you. Sign up for early access — it's completely free.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-6 py-3.5 rounded-full border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring w-full"
            />
            <Button size="lg" className="rounded-full px-8 font-semibold shadow-lg shadow-primary/25 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors whitespace-nowrap">
              Get Early Access <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-4">No spam. Just updates on our launch. 💜</p>

          <div className="flex flex-wrap justify-center gap-6 mt-12 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">✓ Free to join</span>
            <span className="flex items-center gap-1.5">✓ 42+ courses</span>
            <span className="flex items-center gap-1.5">✓ 5 Nigerian languages</span>
            <span className="flex items-center gap-1.5">✓ Offline mode</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
