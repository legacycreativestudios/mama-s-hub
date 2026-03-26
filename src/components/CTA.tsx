import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-16 lg:py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-pink/5 skew-x-12 translate-x-1/4" />
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-brand-dark tracking-tight">
            Ready to join the <br />
            <span className="text-brand-pink">movement?</span>
          </h2>
          <p className="text-muted-foreground text-xl mb-12 leading-relaxed max-w-xl mx-auto">
            Be among the first to experience a platform truly built for women. Sign up for early access — it's completely free.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-8 py-4 rounded-full border-2 border-border bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-brand-pink w-full transition-colors font-medium"
            />
            <Button size="lg" className="rounded-full px-10 font-bold h-14 bg-brand-pink hover:bg-brand-pink/90 text-white border border-brand-pink shadow-none transition-all active:scale-95 whitespace-nowrap text-lg">
              Get Early Access <ArrowRight className="w-5 h-5 ml-1" />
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
