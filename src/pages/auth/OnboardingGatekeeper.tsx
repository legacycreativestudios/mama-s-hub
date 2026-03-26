import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { 
  User, 
  GraduationCap, 
  Store, 
  Building2, 
  ArrowRight,
  ChevronLeft
} from "lucide-react";

const paths = [
  {
    id: "member",
    title: "The Mother",
    description: "I want to learn, grow, and connect with a supportive community.",
    icon: User,
    color: "bg-blue-500",
    path: "/register/member",
    tagline: "Growth & Community",
  },
  {
    id: "mentor",
    title: "The Expert",
    description: "I want to teach, lead, and share my wisdom with other women.",
    icon: GraduationCap,
    color: "bg-emerald-500",
    path: "/register/mentor",
    tagline: "Leadership & Teaching",
  },
  {
    id: "merchant",
    title: "The Entrepreneur",
    description: "I want to sell products and reach customers across Africa.",
    icon: Store,
    color: "bg-brand-pink",
    path: "/register/merchant",
    tagline: "Commerce & Business",
  },
  {
    id: "sponsor",
    title: "The Partner",
    description: "I want to create impact and support maternal health initiatives.",
    icon: Building2,
    color: "bg-brand-purple",
    path: "/register/sponsor",
    tagline: "Impact & Funding",
  },
];

const OnboardingGatekeeper = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col font-body relative overflow-x-hidden">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none opacity-20 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand-pink/30 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-brand-purple/30 rounded-full blur-[120px]" />
      </div>

      {/* Persistent Header with Back Navigation */}
      <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-border/40 px-6 py-4 flex items-center justify-between">
        <button 
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-brand-pink transition-colors group"
        >
          <div className="w-8 h-8 rounded-full bg-muted/50 flex items-center justify-center group-hover:bg-brand-pink/10 transition-colors">
            <ChevronLeft className="w-4 h-4" />
          </div>
          <span>Home</span>
        </button>

        <div className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-brand-pink rounded-xl flex items-center justify-center text-white font-bold text-xs">W</div>
          <span className="text-xl font-bold text-brand-dark tracking-tighter">Woddi</span>
        </div>

        <div className="w-16 hidden lg:block" />
      </header>

      <div className="flex-1 flex flex-col items-center justify-center p-6 lg:p-12 relative z-10">
        <div className="max-w-5xl w-full">
          <div className="text-center mb-16">
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl lg:text-6xl font-bold text-brand-dark mb-6 leading-tight"
            >
              Choose your <span className="text-brand-pink italic tracking-tight">path.</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground text-lg max-w-2xl mx-auto"
            >
              Select the role that best defines your goals on Woddi. We'll tailor your experience from here.
            </motion.p>
          </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
          {paths.map((path, index) => (
            <motion.div
              key={path.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{ y: -5 }}
              onClick={() => navigate(path.path)}
              className="group cursor-pointer bg-white p-4 lg:p-8 rounded-2xl lg:rounded-[2rem] border border-border flex flex-col justify-between h-full transition-all duration-300 hover:border-brand-pink/30 relative overflow-hidden shadow-none"
            >
              {/* Custom Glow on Hover matches user request for premium feel */}
              <div className="absolute inset-0 bg-brand-pink/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className={`w-10 h-10 lg:w-14 lg:h-14 ${path.color} rounded-xl lg:rounded-2xl flex items-center justify-center text-white mb-4 lg:mb-6 group-hover:scale-110 transition-transform duration-500`}>
                  <path.icon className="w-5 h-5 lg:w-7 lg:h-7" />
                </div>
                <div className="mb-2 lg:mb-4">
                  <span className="text-[8px] lg:text-[10px] font-black uppercase tracking-[0.2em] text-brand-pink mb-1 lg:mb-2 block">
                    {path.tagline}
                  </span>
                  <h3 className="text-sm lg:text-2xl font-bold text-brand-dark mb-1 lg:mb-3 group-hover:text-brand-pink transition-colors duration-300 leading-tight">
                    {path.title}
                  </h3>
                  <p className="text-[10px] lg:text-sm text-muted-foreground leading-relaxed line-clamp-2 lg:line-clamp-none">
                    {path.description}
                  </p>
                </div>
              </div>

              <div className="relative z-10 pt-4 lg:pt-6 mt-auto flex items-center text-brand-pink font-bold text-[10px] lg:text-sm tracking-tight opacity-0 lg:group-hover:opacity-100 transition-all duration-300">
                <span className="hidden lg:inline">Start This Path</span> <ArrowRight className="w-3 h-3 lg:w-4 lg:h-4 ml-1 lg:ml-2 translate-x-[-4px] group-hover:translate-x-0 transition-transform duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 flex flex-col items-center gap-6">
          <button 
            onClick={() => navigate("/login")}
            className="text-muted-foreground hover:text-brand-dark text-sm font-medium transition-colors"
          >
            Already have an account? <span className="text-brand-pink font-bold underline underline-offset-4 ml-1">Log in</span>
          </button>
        </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingGatekeeper;
