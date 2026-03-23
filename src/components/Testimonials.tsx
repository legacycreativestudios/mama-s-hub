import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Amina Yusuf",
    role: "Mother of 3, Lagos",
    quote: "Woddi changed my life. I completed the Financial Literacy course, joined a savings group, and started my own small business — all from one app. The community is incredibly supportive.",
    rating: 5,
  },
  {
    name: "Chinwe Okoro",
    role: "First-time Mother, Abuja",
    quote: "As a new mom, I was overwhelmed. Woddi's prenatal courses and telemedicine feature gave me access to real doctors when I needed them most. The parenting community made me feel less alone.",
    rating: 5,
  },
  {
    name: "Fatima Bello",
    role: "Entrepreneur & Mother, Kano",
    quote: "The mentorship matching connected me with an amazing business mentor. Within 6 months, I grew my revenue by 40%. The marketplace also helps me sell my handmade products to other mothers.",
    rating: 5,
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 lg:py-28 bg-muted/30" id="community">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Success Stories</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
            Hear from{" "}
            <span className="text-gradient-primary">our mothers.</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Real stories from real mothers across Nigeria and Africa.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              className="p-7 rounded-2xl bg-card border border-border shadow-sm"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-warning text-warning" />
                ))}
              </div>
              <p className="text-foreground leading-relaxed mb-6 text-sm italic">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-pink flex items-center justify-center text-primary-foreground font-bold text-sm">
                  {t.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
