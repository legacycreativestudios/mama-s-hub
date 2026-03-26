import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Play, ArrowRight, ShieldCheck, Heart, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-white min-h-[80vh] flex items-center pt-28 pb-20 md:pt-32 md:pb-24">
      {/* Premium Patterned Lines Background */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMCA0MEw0MCAwTS0xIDFUMSAtMU0zOSA0MUw0MSAzOSIgc3Ryb2tlPSIjZjk4YWJmIiBzdHJva2Utd2lkdGg9IjEuMiIgc3Ryb2tlLW9wYWNpdHk9IjAuMTUiIGZpbGw9Im5vbmUiLz48L3N2Zz4=')] opacity-100" />
      <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-transparent to-white/95 pointer-events-none" />
      
      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-brand-pink/10 rounded-full blur-3xl animate-pulse-soft" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-brand-purple/10 rounded-full blur-3xl animate-pulse-soft" />

      <div className="container mx-auto px-4 lg:px-6 relative z-10 max-w-[1400px]">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* Left Column: Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left order-2 lg:order-1"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight mb-6 text-brand-dark lg:max-w-none">
              Wealth, Growth, <br className="hidden lg:block" /> 
              and a <span className="text-brand-pink italic underline decoration-brand-pink/20 underline-offset-8">Better Future</span> for Every Woman
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed font-bold">
              Woddi is the world's first super-app built specifically for every woman's journey. 
              Clinical health, digital savings, and thriving community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-14">
              <Link to="/register">
                <Button size="lg" className="rounded-full px-10 text-base font-bold h-14 w-full sm:w-auto bg-brand-pink hover:bg-brand-pink/90 text-white transition-all hover:scale-105 active:scale-95 border border-brand-pink shadow-none">
                  Join Woddi Free <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <a href="#how-it-works">
                <Button variant="outline" size="lg" className="rounded-full px-10 text-base font-bold h-14 w-full sm:w-auto gap-3 border-2 border-brand-pink/20 hover:bg-brand-pink/5 transition-all text-brand-dark">
                  <Play className="w-4 h-4 text-brand-pink fill-current" />
                  See How It Works
                </Button>
              </a>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-6 pt-8 sm:pt-10 border-t border-brand-pink/10 max-w-2xl lg:max-w-none">
              <div className="flex flex-col sm:flex-row items-center sm:items-center gap-2 sm:gap-3 group">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-success/10 flex items-center justify-center text-success border border-success/10 group-hover:bg-success group-hover:text-white transition-all duration-300">
                  <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="text-center sm:text-left">
                  <div className="text-[10px] sm:text-base font-bold text-brand-dark leading-tight">Verified</div>
                  <div className="text-[7px] sm:text-[9px] text-muted-foreground font-bold uppercase tracking-widest leading-none mt-0.5 sm:mt-1">Expert Advice</div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row items-center sm:items-center gap-2 sm:gap-3 group">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/10 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="text-center sm:text-left">
                  <div className="text-[10px] sm:text-base font-bold text-brand-dark leading-tight">50K+</div>
                  <div className="text-[7px] sm:text-[9px] text-muted-foreground font-bold uppercase tracking-widest leading-none mt-0.5 sm:mt-1">Safe Community</div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row items-center sm:items-center gap-2 sm:gap-3 group">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-brand-purple/10 flex items-center justify-center text-brand-purple border border-brand-purple/10 group-hover:bg-brand-purple group-hover:text-white transition-all duration-300">
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="text-center sm:text-left">
                  <div className="text-[10px] sm:text-base font-bold text-brand-dark leading-tight">LMS</div>
                  <div className="text-[7px] sm:text-[9px] text-muted-foreground font-bold uppercase tracking-widest leading-none mt-0.5 sm:mt-1">Certification</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Circular Image with Floating Stats */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="order-1 lg:order-2 relative flex justify-center lg:justify-end"
          >
            <div className="relative group">
              <div className="relative z-10 w-[320px] sm:w-[400px] lg:w-[480px] aspect-square rounded-full overflow-hidden border-8 border-white bg-white shadow-[0_0_80px_-15px_rgba(249,138,191,0.25)] transition-all duration-700 hover:scale-105">
                <img 
                  src="/hero-landscape.png" 
                  alt="Empowered African Mothers" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-brand-pink/10 to-transparent pointer-events-none" />
              </div>
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-3 sm:-left-6 top-1/4 z-20 bg-white p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border border-brand-pink/10 flex items-center gap-2 sm:gap-3"
              >
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-brand-pink/10 flex items-center justify-center text-brand-pink shrink-0">
                  <Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                </div>
                <div>
                  <div className="text-sm sm:text-lg font-bold text-brand-dark leading-tight">50K+</div>
                  <div className="text-[8px] sm:text-[10px] text-muted-foreground font-bold uppercase tracking-tighter line-clamp-1">Happy Mothers</div>
                </div>
              </motion.div>

              {/* Floating Stat 2 */}
              <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -right-2 sm:-right-4 bottom-1/4 z-20 bg-white p-2.5 sm:p-4 rounded-xl sm:rounded-2xl border border-brand-purple/10 flex items-center gap-2 sm:gap-3"
              >
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-brand-purple/10 flex items-center justify-center text-brand-purple shrink-0">
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <div className="text-sm sm:text-lg font-bold text-brand-dark leading-tight">LMS</div>
                  <div className="text-[8px] sm:text-[10px] text-muted-foreground font-bold uppercase tracking-tighter line-clamp-1">Approved Courses</div>
                </div>
              </motion.div>
              
              {/* Soft Background Glows */}
              <div className="absolute -inset-10 bg-brand-pink/10 rounded-full blur-[80px] -z-10 animate-pulse-soft" />
              <div className="absolute -inset-6 bg-brand-purple/5 rounded-full blur-[60px] -z-10 animate-pulse-soft delay-700" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
