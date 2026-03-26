import { motion } from "framer-motion";
import { Stethoscope, PiggyBank, Video, Trophy, BriefcaseBusiness, Store } from "lucide-react";

const services = [
  {
    icon: Stethoscope,
    title: "Telemedicine",
    description: "Connect with 24+ verified healthcare professionals via video, audio, or text. Book appointments or get emergency consultations.",
    stat: "15 min avg wait",
  },
  {
    icon: PiggyBank,
    title: "Savings Groups (Ajo)",
    description: "Digital cooperative savings inspired by traditional African models. Pool funds, track contributions, and build financial security together.",
    stat: "24 active groups",
  },
  {
    icon: Video,
    title: "Video Conferencing",
    description: "HD video calls for mentorship sessions, group meetings, and telemedicine — with noise cancellation, blur, and live captions.",
    stat: "4+ participants",
  },
  {
    icon: Trophy,
    title: "Competitions",
    description: "Enter business plan pitches, creative contests, and skill challenges. Win cash prizes up to ₦250K and gain recognition.",
    stat: "₦350K+ in prizes",
  },
  {
    icon: BriefcaseBusiness,
    title: "Job Portal",
    description: "Flexible remote, part-time, and full-time opportunities designed for mothers. Apply with one tap from your profile.",
    stat: "Remote-friendly",
  },
  {
    icon: Store,
    title: "Vendor Marketplace",
    description: "Trusted local vendors selling baby care, maternity, books, and toys. Full e-commerce with cart, checkout, and delivery tracking.",
    stat: "Paystack powered",
  },
];

const Services = () => {
  return (
    <section className="py-20 lg:py-28 bg-background" id="services">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Specialised Services</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4 text-brand-dark">
            Beyond the{" "}
            <span className="text-brand-pink">basics.</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Differentiated features that go far beyond a typical community app.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.4 }}
              className="group p-6 rounded-2xl border border-border bg-card hover:border-primary/30 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <s.icon className="w-6 h-6 text-primary" />
                </div>
                <span className="text-xs font-medium text-muted-foreground bg-muted px-2.5 py-1 rounded-full">{s.stat}</span>
              </div>
              <h3 className="text-lg font-bold mb-2">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
