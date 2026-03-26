import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Amina Yusuf",
    role: "Mother of 3, Lagos",
    quote: "Woddi changed my life. I completed the Financial Literacy course, joined a savings group, and started my own small business — all from one app. The community is incredibly supportive.",
    rating: 5,
    color: "bg-rose-500",
  },
  {
    name: "Chinwe Okoro",
    role: "First-time Mother, Abuja",
    quote: "As a new mom, I was overwhelmed. Woddi's prenatal courses and telemedicine feature gave me access to real doctors when I needed them most. The parenting community made me feel less alone.",
    rating: 5,
    color: "bg-brand-pink",
  },
  {
    name: "Fatima Bello",
    role: "Entrepreneur & Mother, Kano",
    quote: "The mentorship matching connected me with an amazing business mentor. Within 6 months, I grew my revenue by 40%. The marketplace also helps me sell my handmade products to other mothers.",
    rating: 5,
    color: "bg-indigo-500",
  },
  {
    name: "Zainab Ibrahim",
    role: "Expectant Mother, Kaduna",
    quote: "The health guides and community forums have been my go-to. I've learned so much about newborn care that I didn't know as a first-timer.",
    rating: 5,
    color: "bg-emerald-500",
  },
  {
    name: "Bisi Akande",
    role: "Teacher & Mom, Ibadan",
    quote: "The savings group (Ajo) feature is so transparent and easy to use. It helped me save for my child's school fees without stress.",
    rating: 5,
    color: "bg-amber-500",
  },
];

const Testimonials = () => {
  // Duplicate testimonials for seamless looping
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="py-16 lg:py-24 bg-white relative overflow-hidden" id="community">
      {/* Background Decorative Accents */}
      <div className="absolute top-1/4 -right-20 w-[500px] h-[500px] bg-brand-pink/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-20 w-[400px] h-[400px] bg-brand-purple/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] font-black text-brand-pink uppercase tracking-[0.3em] mb-4"
          >
            Success Stories
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-brand-dark mb-6 leading-tight"
          >
            Hear from <span className="text-brand-pink italic tracking-tight">our community.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-sm lg:text-lg max-w-xl mx-auto"
          >
            Real stories from real women across the region who have transformed their lives with Woddi.
          </motion.p>
        </div>
      </div>

      {/* Infinite Horizontal Marquee */}
      <div className="relative flex overflow-hidden group">
        <motion.div
          animate={{
            x: [0, "-50%"],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 35,
              ease: "linear",
            },
          }}
          className="flex gap-6 py-4 px-3"
          style={{ width: "fit-content" }}
        >
          {duplicatedTestimonials.map((t, i) => (
            <div
              key={`${t.name}-${i}`}
              className="w-[350px] md:w-[450px] p-8 md:p-10 rounded-[2.5rem] bg-white border border-brand-pink/10 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_60px_-15px_rgba(249,138,191,0.15)] transition-all duration-500 hover:-translate-y-2 group/card relative overflow-hidden"
            >
              {/* Background Quote Icon */}
              <Quote className="absolute -top-4 -right-4 w-32 h-32 text-brand-pink/5 -rotate-12 group-hover/card:rotate-0 transition-transform duration-700" />
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                
                <p className="text-brand-dark text-[15px] md:text-base leading-relaxed mb-8 font-medium">
                  "{t.quote}"
                </p>

                <div className="mt-auto flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl ${t.color} flex items-center justify-center text-white font-black text-sm`}>
                    {t.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-brand-dark">{t.name}</div>
                    <div className="text-[11px] font-bold text-brand-pink uppercase tracking-widest bg-brand-pink/5 px-2 py-0.5 rounded-full inline-block mt-0.5">
                      {t.role}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Horizontal Masking */}
      <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-white to-transparent z-20 pointer-events-none" />
      <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-white to-transparent z-20 pointer-events-none" />
    </section>
  );
};

export default Testimonials;

