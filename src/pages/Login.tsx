import React, { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Eye, EyeOff, ShieldCheck, User, Shield, Store, HandHeart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleDemoLogin = (role: string) => {
    // In a real app, this would set the auth state
    console.log(`Logging in as ${role}`);
    navigate("/dashboard");
  };

  const demoRoles = [
    { name: "Member", icon: User, color: "bg-brand-pink" },
    { name: "Mentor", icon: Shield, color: "bg-brand-purple" },
    { name: "Merchant", icon: Store, color: "bg-blue-600" },
    { name: "Sponsor", icon: HandHeart, color: "bg-emerald-600" },
  ];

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
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-purple/10 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />
        
        <div className="relative z-10 max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-brand-pink font-black uppercase tracking-[0.3em] text-[10px] mb-6 block">Welcome Back</span>
            <h1 className="text-4xl xl:text-5xl font-bold text-white mb-8 leading-[1.15]">
              Continue Your Journey to <span className="text-brand-pink italic underline decoration-brand-pink/20 underline-offset-8">Growth</span> and Success.
            </h1>
            <p className="text-white/60 text-lg leading-relaxed mb-12 font-medium">
              Log in to access your personalised dashboard, track your savings, 
              and connect with your community mentors.
            </p>

            <div className="p-8 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-xl bg-brand-pink flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-white font-bold text-sm tracking-tight">Secure Access</div>
                  <div className="text-white/40 text-[10px] font-black uppercase tracking-widest">End-to-End Encryption</div>
                </div>
              </div>
              <p className="text-white/70 text-xs leading-relaxed italic">
                "Your privacy and financial security are our top priorities. 
                Keep your credentials safe and never share your PIN with anyone."
              </p>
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
            <h2 className="text-3xl font-bold text-brand-dark mb-2 tracking-tight">Log In</h2>
            <p className="text-muted-foreground mb-10 font-medium">Welcome back to your space of growth.</p>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-[11px] font-black uppercase tracking-widest text-brand-dark/40 ml-1">Email Address</label>
                <Input 
                  type="email" 
                  placeholder="jane@example.com" 
                  className="h-14 bg-muted/30 border-none focus-visible:ring-2 focus-visible:ring-brand-pink/20 rounded-2xl px-6 font-bold placeholder:text-muted-foreground/40 transition-all border border-transparent focus:border-brand-pink/10"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center ml-1">
                  <label className="text-[11px] font-black uppercase tracking-widest text-brand-dark/40">Password</label>
                  <Link to="#" className="text-[11px] font-bold text-brand-pink hover:underline uppercase tracking-wider">Forgot Password?</Link>
                </div>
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
                <input type="checkbox" className="w-4 h-4 rounded border-muted text-brand-pink focus:ring-brand-pink" id="remember" />
                <label htmlFor="remember" className="text-xs text-muted-foreground font-medium">
                  Remember me on this device
                </label>
              </div>

              <Button 
                className="w-full h-14 rounded-2xl bg-brand-pink hover:bg-brand-pink/90 text-white font-bold text-base transition-all active:scale-[0.98]"
              >
                Log In to My Space <ArrowRight className="w-5 h-5 ml-2" />
              </Button>

              <p className="text-center text-sm text-muted-foreground font-medium mt-8">
                Don't have an account? <Link to="/register" className="text-brand-pink font-bold hover:underline">Sign up now</Link>
              </p>

              <div className="mt-12 pt-8 border-t border-border/50">
                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/40 text-center mb-6">Quick Demo Access</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {demoRoles.map((role) => (
                    <button
                      key={role.name}
                      onClick={() => handleDemoLogin(role.name)}
                      className="flex flex-col items-center gap-2 group p-2 rounded-xl hover:bg-muted/30 transition-colors"
                    >
                      <div className={`w-10 h-10 ${role.color} rounded-xl flex items-center justify-center text-white shadow-lg shadow-black/5 group-hover:scale-110 transition-transform`}>
                        <role.icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-bold text-brand-dark/60">{role.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </form>
          </motion.div>
        </div>

        {/* Mobile Footer (Social Links) */}
        <div className="mt-auto pt-12 flex justify-center gap-6 text-muted-foreground/30 font-bold text-[10px] uppercase tracking-widest">
          <Link to="#" className="hover:text-brand-pink transition-colors">Privacy</Link>
          <Link to="#" className="hover:text-brand-pink transition-colors">Terms</Link>
          <Link to="#" className="hover:text-brand-pink transition-colors">Help Center</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
