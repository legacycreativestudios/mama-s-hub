import { motion, AnimatePresence, useMotionValue, useAnimationFrame } from "framer-motion";
import { UserPlus, Sparkles, Rocket } from "lucide-react";
import { useState, useRef, useEffect } from "react";

const steps = [
  {
    icon: UserPlus,
    step: "01",
    title: "Sign Up Free",
    description: "Create your account in seconds. Tell us about your children, interests, and goals so we can personalise your experience.",
    tags: ["Onboarding", "Profile"]
  },
  {
    icon: Sparkles,
    step: "02",
    title: "Get Personalised",
    description: "Our 5-step onboarding wizard customises your dashboard, course recommendations, community groups, and mentorship matches.",
    tags: ["Custom", "Wizard"]
  },
  {
    icon: Rocket,
    step: "03",
    title: "Grow & Thrive",
    description: "Access courses, join savings groups, shop the marketplace, book telemedicine, find jobs — all from one beautiful app.",
    tags: ["Community", "Courses", "Savings"]
  },
];

const HowItWorks = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isInteracting, setIsInteracting] = useState(false);
  const interactionTimerRef = useRef<NodeJS.Timeout | null>(null);
  
  const scrollY = useMotionValue(128);
  const itemHeight = 164; // Card height + gap
  const totalHeight = steps.length * itemHeight;
  const startOffset = 128; // Initial centering offset
  
  const resetInteractionTimer = () => {
    setIsInteracting(true);
    if (interactionTimerRef.current) clearTimeout(interactionTimerRef.current);
    interactionTimerRef.current = setTimeout(() => {
      setIsInteracting(false);
    }, 3000);
  };

  // Combined Auto-scroll and Interactive logic
  useAnimationFrame((_, delta) => {
    const currentY = scrollY.get();
    
    // 1. Auto-scroll when not interacting
    if (!isInteracting) {
      const speed = 0.04; // Adjust for desired auto-scroll speed
      let nextY = currentY - (delta * speed);
      
      // Loop logic: if we've scrolled past one full set of items, jump back
      if (nextY <= startOffset - totalHeight) {
        nextY += totalHeight;
      }
      scrollY.set(nextY);
    } else {
      // 2. Wrap-around logic for manual scrolling/dragging
      if (currentY <= startOffset - totalHeight) {
        scrollY.set(currentY + totalHeight);
      } else if (currentY > startOffset) {
        scrollY.set(currentY - totalHeight);
      }
    }
    
    // 3. Highlight Logic: find which item is closest to the middle
    const relativeScroll = (startOffset - currentY) / itemHeight;
    const index = Math.round(relativeScroll) % steps.length;
    const normalizedIndex = index < 0 ? (index + steps.length) % steps.length : index;
    
    if (normalizedIndex !== activeIndex) {
      setActiveIndex(normalizedIndex);
    }
  });

  useEffect(() => {
    return () => {
      if (interactionTimerRef.current) clearTimeout(interactionTimerRef.current);
    };
  }, []);

  return (
    <section className="py-10 lg:py-16 bg-white relative overflow-hidden" id="about">
      {/* Background Accents */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-brand-pink/5 rounded-full blur-[100px] -z-10" />
      
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-20 items-center">
          {/* Left Column: Narrative (60%) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-bold text-brand-pink uppercase tracking-[0.2em] px-4 py-2 bg-brand-pink/5 rounded-full">How It Works</span>
            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold mt-8 mb-6 text-brand-dark leading-[1.1]">
              Your journey starts <br />
              <span className="text-brand-pink underline decoration-brand-pink/20 underline-offset-8">in minutes.</span>
            </h2>
            <p className="text-muted-foreground text-lg sm:text-xl leading-relaxed max-w-xl mb-8">
              From sign-up to your personalised dashboard — it's seamless, supportive, and designed for every woman.
            </p>
            
            <div className="p-6 rounded-2xl bg-brand-pink/5 border border-brand-pink/10 hidden lg:block max-w-sm">
              <p className="text-brand-dark font-medium italic">"The personalized dashboard made me feel so prepared for my baby."</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-pink/20" />
                <div className="text-sm font-bold text-brand-dark">Mary J.</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Dynamic Vertical Journey */}
          <div 
            className="relative h-[420px] flex items-center cursor-grab active:cursor-grabbing select-none"
            onWheel={(e) => {
              scrollY.set(scrollY.get() - e.deltaY * 0.5);
              resetInteractionTimer();
            }}
          >
            {/* Scroll Indicator Line */}
            <div className="absolute left-6 top-0 bottom-0 w-px bg-brand-pink/10 hidden sm:block" />
            
            <div className="relative w-full h-full overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] px-4">
              <motion.div
                style={{ y: scrollY }}
                drag="y"
                dragConstraints={{ top: -1000, bottom: 1000 }} // Large constraints to allow wrap logic to kick in
                onDragStart={() => setIsInteracting(true)}
                onDragEnd={() => resetInteractionTimer()}
                className="flex flex-col gap-6"
              >
                {[...steps, ...steps, ...steps].map((s, i) => {
                  const isCurrent = i % steps.length === activeIndex;
                  return (
                    <div 
                      key={i} 
                      className={`p-4 sm:p-6 rounded-[1.5rem] transition-all duration-700 relative overflow-hidden flex flex-col justify-center min-h-[140px]
                        ${isCurrent 
                          ? "bg-brand-pink/[0.03] border border-brand-pink/20 ring-1 ring-brand-pink/10 scale-[1.02]" 
                          : "bg-white border border-brand-pink/5 opacity-40 blur-[0.2px] scale-[0.98]"
                        }`}
                    >
                      <div className="flex items-center gap-4 mb-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-500
                          ${isCurrent ? "bg-brand-pink text-white" : "bg-brand-pink/10 text-brand-pink"}`}>
                          <s.icon className={`w-5 h-5 ${isCurrent ? "animate-pulse" : ""}`} />
                        </div>
                        <div>
                          <span className="text-[9px] font-black text-brand-pink/40 uppercase tracking-widest leading-none">Step {s.step}</span>
                          <h3 className={`text-lg sm:text-xl font-bold leading-none mt-0.5 transition-colors duration-500 ${isCurrent ? "text-brand-pink" : "text-brand-dark"}`}>
                            {s.title}
                          </h3>
                        </div>
                      </div>

                      <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed max-w-xl">
                        {s.description}
                      </p>
                      
                      <AnimatePresence>
                        {isCurrent && (
                          <motion.div 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-4 flex flex-wrap gap-2"
                          >
                            {s.tags?.map((tag) => (
                              <span key={tag} className="px-3 py-1 bg-brand-pink/10 text-brand-pink text-[8px] font-black rounded-full uppercase tracking-[0.15em]">{tag}</span>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;


