import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Eye, EyeOff, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const roles = [
  { id: "member", label: "Member", description: "Learning & Community" },
  { id: "mentor", label: "Mentor", description: "Teaching & Guiding" },
  { id: "merchant", label: "Merchant", description: "Selling Products" },
];

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState("member");

  return (
    <div className="min-h-screen bg-white flex flex-col lg:flex-row overflow-hidden">
      {/* Back Button */}
      <Link 
        to="/" 
        className="fixed lg:absolute top-6 left-6 lg:top-10 lg:left-10 z-50 flex items-center gap-2 text-brand-dark/60 hover:text-brand-pink transition-colors group font-bold text-xs lg:text-sm"
      >
        <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-white/80 lg:bg-muted/50 backdrop-blur-sm border border-brand-pink/5 flex items-center justify-center group-hover:bg-brand-pink/10 transition-colors">
          <ArrowLeft className="w-4 h-4" />
        </div>
        <span className="hidden sm:inline">Back to Home</span>
      </Link>

      {/* Left Column: Visual & Messaging */}
      <div className="lg:w-1/2 relative bg-brand-dark hidden lg:flex flex-col justify-center p-16 xl:p-24 overflow-hidden">
        {/* Background Patterns */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNMCA0MEw0MCAwTS0xIDFUMSAtMU0zOSA0MUw0MSAzOSIgc3Ryb2tlPSIjZjk4YWJmIiBzdHJva2Utd2lkdGg9IjEuMiIgc3Ryb2tlLW9wYWNpdHk9IjAuMTUiIGZpbGw9Im5vbmUiLz48L3N2Zz4=')] opacity-20" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-pink/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
        
        <div className="relative z-10 max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-pink font-black uppercase tracking-[0.3em] text-[10px] mb-6 block">Join the Movement</span>
            <h1 className="text-4xl xl:text-5xl font-bold text-white mb-8 leading-[1.15]">
              Wealth, Growth, and a <span className="text-brand-pink italic">Better Future</span> for Every Woman.
            </h1>
            <p className="text-white/60 text-lg leading-relaxed mb-12 font-medium">
              Start your journey today and gain access to premium courses, 
              a supportive community, and health & wealth tools built for you.
            </p>

            <div className="space-y-6">
              {[
                "Personalised Learning Roadmap",
                "Interest-Free Micro-loans",
                "24/7 Expert Community Access"
              ].map((item, i) => (
                <motion.div 
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + (i * 0.1) }}
                  className="flex items-center gap-4 text-white/80"
                >
                  <div className="w-6 h-6 rounded-full bg-brand-pink/20 flex items-center justify-center">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-pink" />
                  </div>
                  <span className="font-bold text-sm tracking-tight">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Brand Mark */}
        <div className="absolute bottom-12 left-12 lg:left-16 xl:left-24 flex items-center gap-3">
          <span className="text-2xl font-bold text-white tracking-tight">Woddi</span>
          <div className="h-4 w-px bg-white/20" />
          <span className="text-[9px] text-white/40 font-black uppercase tracking-widest">Empowering Women</span>
        </div>
      </div>

      {/* Right Column: Form */}
      <div className="flex-1 flex flex-col justify-center p-6 sm:p-12 lg:p-16 xl:p-24 bg-white relative pt-24 lg:pt-0">
        <div className="max-w-md w-full mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold text-brand-dark mb-2 tracking-tight">Create Account</h2>
            <p className="text-muted-foreground mb-10 font-medium">Join thousands of women thriving on Woddi.</p>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-widest text-brand-dark/40 ml-1">Full Name</label>
                <Input 
                  placeholder="Jane Doe" 
                  className="h-14 bg-muted/30 border-none focus-visible:ring-2 focus-visible:ring-brand-pink/20 rounded-2xl px-6 font-bold placeholder:text-muted-foreground/40 transition-all border border-transparent focus:border-brand-pink/10"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-widest text-brand-dark/40 ml-1">Email Address</label>
                <Input 
                  type="email" 
                  placeholder="jane@example.com" 
                  className="h-14 bg-muted/30 border-none focus-visible:ring-2 focus-visible:ring-brand-pink/20 rounded-2xl px-6 font-bold placeholder:text-muted-foreground/40 transition-all border border-transparent focus:border-brand-pink/10"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-widest text-brand-dark/40 ml-1">Your Role</label>
                <div className="grid grid-cols-3 gap-3">
                  {roles.map((role) => (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setSelectedRole(role.id)}
                      className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all duration-300 ${
                        selectedRole === role.id 
                          ? "border-brand-pink bg-brand-pink/5 text-brand-pink" 
                          : "border-muted-foreground/5 bg-muted/30 text-muted-foreground hover:bg-muted/50"
                      }`}
                    >
                      <span className="text-[11px] font-bold tracking-tight mb-1">{role.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-widest text-brand-dark/40 ml-1">Password</label>
                <div className="relative">
                  <Input 
                    type={showPassword ? "text" : "password"} 
                    placeholder="••••••••" 
                    className="h-14 bg-muted/30 border-none focus-visible:ring-2 focus-visible:ring-brand-pink/20 rounded-2xl px-6 pr-12 font-bold placeholder:text-muted-foreground/40 transition-all border border-transparent focus:border-brand-pink/10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-brand-pink transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3 py-2">
                <input type="checkbox" className="w-4 h-4 rounded border-muted text-brand-pink focus:ring-brand-pink" id="terms" />
                <label htmlFor="terms" className="text-xs text-muted-foreground font-medium">
                  I agree to the <Link to="#" className="text-brand-pink hover:underline">Terms of Service</Link> and <Link to="#" className="text-brand-pink hover:underline">Privacy Policy</Link>
                </label>
              </div>

              <Button 
                className="w-full h-14 rounded-2xl bg-brand-pink hover:bg-brand-pink/90 text-white font-bold text-base transition-all active:scale-[0.98]"
              >
                Create My Account <ArrowRight className="w-5 h-5 ml-2" />
              </Button>

              <p className="text-center text-sm text-muted-foreground font-medium mt-8">
                Already have an account? <Link to="/login" className="text-brand-pink font-bold hover:underline">Log in</Link>
              </p>
            </form>
          </motion.div>
        </div>

        {/* Mobile Footer (Social Links) */}
        <div className="mt-auto pt-12 flex justify-center gap-6 text-muted-foreground/30 font-bold text-[10px] uppercase tracking-widest">
          <Link to="#" className="hover:text-brand-pink transition-colors">Privacy</Link>
          <Link to="#" className="hover:text-brand-pink transition-colors">Terms</Link>
          <Link to="#" className="hover:text-brand-pink transition-colors">Support</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
