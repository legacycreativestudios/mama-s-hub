import { motion } from "framer-motion";
import heroImage from "@/assets/hero-mother.jpg";
import { Button } from "@/components/ui/button";
import { Play, ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-muted/30 min-h-[90vh] flex items-center">
      {/* Decorative blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 py-16 lg:py-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse-soft" />
              Good Mother Network 🌍
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight mb-6">
              Empowering{" "}
              <span className="text-primary">African mothers</span>{" "}
              with community, education & opportunities.
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mb-10 leading-relaxed">
              One super-app for education, community, finance, health, career, and commerce — beautifully designed to grow with you from pregnancy to raising teens.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="rounded-full px-8 text-base font-semibold shadow-lg shadow-primary/25 h-14 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
                Start Your Journey <ArrowRight className="w-5 h-5 ml-1" />
              </Button>
              <Button variant="outline" size="lg" className="rounded-full px-8 text-base font-semibold h-14 gap-2">
                <Play className="w-4 h-4" /> Watch Video
              </Button>
            </div>

            <div className="flex items-center gap-6 mt-10 pt-8 border-t border-border">
              <div>
                <div className="text-2xl font-bold text-foreground">50K+</div>
                <div className="text-xs text-muted-foreground">Active Mothers</div>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <div className="text-2xl font-bold text-foreground">120K+</div>
                <div className="text-xs text-muted-foreground">Courses Completed</div>
              </div>
              <div className="w-px h-10 bg-border" />
              <div>
                <div className="text-2xl font-bold text-foreground">500+</div>
                <div className="text-xs text-muted-foreground">Communities</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="relative flex justify-center"
          >
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-pink opacity-20 blur-2xl" />
              <img
                src={heroImage}
                alt="African mother joyfully holding her baby"
                width={1024}
                height={1024}
                className="relative z-10 w-80 h-80 lg:w-[460px] lg:h-[460px] object-cover rounded-[2rem] shadow-2xl"
              />
              {/* Floating cards */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-6 top-16 z-20 bg-card rounded-xl shadow-lg p-3 flex items-center gap-3 border border-border"
              >
                <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center text-success font-bold text-sm">📚</div>
                <div>
                  <div className="text-xs font-semibold text-foreground">Courses</div>
                  <div className="text-xs text-muted-foreground">42 available</div>
                </div>
              </motion.div>
              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-4 bottom-20 z-20 bg-card rounded-xl shadow-lg p-3 flex items-center gap-3 border border-border"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">💰</div>
                <div>
                  <div className="text-xs font-semibold text-foreground">Savings</div>
                  <div className="text-xs text-muted-foreground">₦2.5M+ saved</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
