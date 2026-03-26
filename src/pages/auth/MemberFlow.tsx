import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Heart,
  TrendingUp,
  Baby,
  ShieldCheck,
  Check,
  ArrowRight,
  ChevronLeft
} from "lucide-react";
import AuthLayout from "@/components/auth/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";

const interests = [
  { id: "prenatal", label: "Prenatal Health", icon: Baby },
  { id: "finance", label: "Financial Literacy", icon: TrendingUp },
  { id: "parenting", label: "Early Childhood", icon: Heart },
  { id: "business", label: "Small Biz Growth", icon: Users },
  { id: "safety", label: "Safe Community", icon: ShieldCheck },
];

const circles = [
  { id: 1, name: "New Moms Lagos", description: "Sharing prenatal tips and postnatal support in Lagos.", area: "Health" },
  { id: 2, name: "Woddi Savings Group", description: "Learn to build wealth and secure your family's future.", area: "Finance" },
  { id: 3, name: "Young Entrepreneurs", description: "Support and guidance for mothers starting businesses.", area: "Business" },
];

const MemberFlow = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [joinedCircle, setJoinedCircle] = useState<number | null>(null);

  const toggleInterest = (id: string) => {
    setSelectedInterests(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const handleComplete = () => {
    // In a real app, we would save the data here
    navigate("/dashboard");
  };

  return (
    <AuthLayout>
      <div className={`w-full min-h-[600px] grid ${step === 3 ? "grid-cols-1" : "lg:grid-cols-2 gap-12 lg:gap-24"} items-start py-8`}>
        {/* Left Side: Branding & Context - Only show in steps 1 & 2 */}
        {step !== 3 && (
          <div className="space-y-8 sticky top-32">
            <div className="space-y-4">
              <h2 className="text-4xl lg:text-5xl font-bold text-brand-dark tracking-tight leading-tight">
                Start your growth journey.
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-md">
                {step === 1 && "Join Aisha and thousands of other women building their future today. Your journey to empowerment starts here."}
                {step === 2 && "Help us tailor your experience. Every mother's path is unique, and we want to make sure yours is perfect."}
              </p>
            </div>

            {/* Progress Indicator - Vertical on desktop */}
            <div className="hidden lg:flex flex-col gap-6 pt-8">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center gap-4 group">
                  <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold transition-all duration-500 ${step === s ? "border-brand-pink bg-brand-pink text-white scale-110" :
                      step > s ? "border-brand-pink bg-brand-pink/10 text-brand-pink" : "border-muted text-muted"
                    }`}>
                    {step > s ? <Check className="w-5 h-5" /> : s}
                  </div>
                  <div className="flex flex-col">
                    <span className={`text-sm font-bold tracking-tight ${step === s ? "text-brand-dark" : "text-muted"}`}>
                      {s === 1 && "Identity"}
                      {s === 2 && "Personalization"}
                      {s === 3 && "Community"}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile Progress Dots */}
            <div className="flex lg:hidden gap-2">
              {[1, 2, 3].map((s) => (
                <div key={s} className={`h-1.5 rounded-full transition-all duration-300 ${step === s ? "w-8 bg-brand-pink" : "w-4 bg-muted"}`} />
              ))}
            </div>
          </div>
        )}

        {/* Right Side / Centered: Form Content */}
        <div className={`${step === 3 ? "max-w-4xl mx-auto w-full" : "bg-white/50 backdrop-blur-sm p-0"}`}>
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-8"
              >
                <div className="space-y-4">
                  <h1 className="text-2xl font-bold text-brand-dark tracking-tight">Create your account</h1>
                  <p className="text-muted-foreground text-sm">Fill in your basic details to get started.</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="Enter your name"
                      className="h-12 rounded-xl focus:ring-brand-pink/20"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="name@company.com"
                      className="h-12 rounded-xl focus:ring-brand-pink/20"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      className="h-12 rounded-xl focus:ring-brand-pink/20"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    />
                  </div>
                </div>

                <Button
                  onClick={nextStep}
                  disabled={!formData.email || !formData.password}
                  className="w-full h-14 rounded-full font-bold bg-brand-pink hover:bg-brand-pink/90 text-white shadow-none"
                >
                  Continue <ArrowRight className="w-4 h-4 ml-2" />
                </Button>

                <p className="text-center text-xs text-muted-foreground">
                  By signing up, you agree to our <span className="underline cursor-pointer">Terms</span> and <span className="underline cursor-pointer">Privacy</span>.
                </p>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold text-brand-dark tracking-tight">Personalize your feed</h1>
                  <p className="text-muted-foreground">What topics interest you the most?</p>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-4">
                  {interests.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => toggleInterest(item.id)}
                      className={`flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 text-left ${selectedInterests.includes(item.id)
                          ? "border-brand-pink bg-brand-pink/5 text-brand-pink"
                          : "border-border hover:border-muted-foreground/30 text-brand-dark"
                        }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-lg ${selectedInterests.includes(item.id) ? "bg-brand-pink text-white" : "bg-muted text-muted-foreground"}`}>
                          <item.icon className="w-5 h-5" />
                        </div>
                        <span className="font-bold">{item.label}</span>
                      </div>
                      {selectedInterests.includes(item.id) && (
                        <Check className="w-5 h-5" />
                      )}
                    </button>
                  ))}
                </div>

                <div className="flex gap-4 pt-6">
                  <Button
                    variant="ghost"
                    onClick={prevStep}
                    className="h-12 rounded-full font-bold px-6"
                  >
                    <ChevronLeft className="w-4 h-4 mr-2" /> Back
                  </Button>
                  <Button
                    onClick={nextStep}
                    disabled={selectedInterests.length === 0}
                    className="flex-1 h-12 rounded-full font-bold bg-brand-pink hover:bg-brand-pink/90 text-white"
                  >
                    Final Step <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-8 flex flex-col items-center justify-center text-center h-full pt-4"
              >
                <div className="space-y-4">
                  <div className="w-20 h-20 bg-brand-pink/10 rounded-full flex items-center justify-center mx-auto mb-6 text-brand-pink">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                    >
                      <Users className="w-10 h-10" />
                    </motion.div>
                  </div>
                  <h1 className="text-3xl font-bold text-brand-dark tracking-tight">Join Your First Circle</h1>
                  <p className="text-muted-foreground max-w-sm mx-auto">
                    Circles are where the magic happens. Pick one to get started and connect.
                  </p>
                </div>

                <div className="flex flex-col gap-4 w-full">
                  {circles.map((circle) => (
                    <motion.div
                      key={circle.id}
                      whileHover={{ scale: 1.02 }}
                      className={`p-6 rounded-3xl border text-left transition-all duration-300 relative overflow-hidden group cursor-pointer ${joinedCircle === circle.id
                          ? "border-brand-pink ring-2 ring-brand-pink/20"
                          : "border-border hover:border-brand-pink/40"
                        }`}
                      onClick={() => setJoinedCircle(circle.id)}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] font-black uppercase tracking-widest text-brand-pink bg-brand-pink/5 px-2 py-0.5 rounded-full border border-brand-pink/10">
                          {circle.area}
                        </span>
                        {joinedCircle === circle.id && <Check className="w-4 h-4 text-brand-pink" />}
                      </div>
                      <h3 className="text-xl font-bold text-brand-dark mb-2">{circle.name}</h3>
                      <p className="text-muted-foreground text-xs leading-relaxed">{circle.description}</p>

                      <div className="mt-4 flex items-center gap-1 text-[10px] text-muted-foreground/60 font-bold">
                        <Users className="w-3 h-3" /> 2.4k women online
                      </div>
                    </motion.div>
                  ))}
                </div>

                <Button
                  className="w-full h-14 rounded-full font-bold bg-brand-pink hover:bg-brand-pink/90 text-white mt-4"
                  disabled={joinedCircle === null}
                  onClick={handleComplete}
                >
                  Complete Registration <Check className="w-5 h-5 ml-2" />
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </AuthLayout>
  );
};

export default MemberFlow;
