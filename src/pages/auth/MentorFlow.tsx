import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  Award,
  FileCheck,
  BookOpen,
  Check,
  ArrowRight,
  ChevronLeft,
  Settings,
  Plus
} from "lucide-react";
import AuthLayout from "@/components/auth/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const MentorFlow = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ name: "", email: "", password: "", expertise: "", bio: "" });
  const [courseDraft, setCourseDraft] = useState({ title: "", description: "" });

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  return (
    <AuthLayout>
      <div className={`w-full min-h-[600px] grid ${step === 3 ? "grid-cols-1" : "lg:grid-cols-2 gap-12 lg:gap-24"} items-start py-8`}>
        {/* Left Side: Branding & Context - Only show in steps 1 & 2 */}
        {step !== 3 && (
          <div className="space-y-8 sticky top-32">
            <div className="space-y-4">
              <h2 className="text-4xl lg:text-5xl font-bold text-brand-dark tracking-tight leading-tight">
                Share your wisdom.
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-md">
                {step === 1 && "Help Zainab and other experts guide the next generation of African women. Your expertise is the bridge to their success."}
                {step === 2 && "The community trusts Woddi because of experts like you. Tell us more about your background and certifications."}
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
                      {s === 2 && "Verification"}
                      {s === 3 && "Course Draft"}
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
                  <h1 className="text-2xl font-bold text-brand-dark tracking-tight">Expert Registration</h1>
                  <p className="text-muted-foreground text-sm">Start your journey as a Woddi Mentor.</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="Dr. Zainab..."
                      className="h-12 rounded-xl focus:ring-brand-pink/20"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Work Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="zainab@expert.com"
                      className="h-12 rounded-xl focus:ring-brand-pink/20"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Security Password</Label>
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
                  className="w-full h-14 rounded-full font-bold bg-brand-pink hover:bg-brand-pink/90 text-white shadow-none"
                >
                  Verification Details <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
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
                  <h1 className="text-3xl font-bold text-brand-dark tracking-tight">Expertise & Background</h1>
                  <p className="text-muted-foreground">This helps us verify your profile for our mothers.</p>
                </div>

                <div className="space-y-4 pt-4">
                  <div className="space-y-2">
                    <Label htmlFor="expertise">Major Expertise Area</Label>
                    <Input
                      id="expertise"
                      placeholder="e.g. Maternal Health, Financial Planning"
                      className="h-12 rounded-xl"
                      value={formData.expertise}
                      onChange={(e) => setFormData({ ...formData, expertise: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bio">Professional Bio</Label>
                    <Textarea
                      id="bio"
                      placeholder="Briefly describe your experience..."
                      className="min-h-[120px] rounded-2xl resize-none py-3"
                      value={formData.bio}
                      onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    />
                  </div>

                  <div className="p-4 rounded-2xl border-2 border-dashed border-muted flex items-center justify-center gap-4 text-muted-foreground hover:bg-muted/30 transition-colors cursor-pointer group">
                    <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center group-hover:scale-110 transition-transform">
                      <FileCheck className="w-5 h-5" />
                    </div>
                    <div className="text-xs text-left">
                      <span className="font-bold text-brand-dark block">Upload Credentials</span>
                      Certifications, degree, or professional ID (PDF/JPG)
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 pt-6">
                  <Button variant="ghost" onClick={prevStep} className="h-12 rounded-full font-bold px-6">
                    <ChevronLeft className="w-4 h-4 mr-2" /> Back
                  </Button>
                  <Button
                    onClick={nextStep}
                    className="flex-1 h-12 rounded-full font-bold bg-brand-pink hover:bg-brand-pink/90 text-white"
                  >
                    Create Your First Lesson <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6 flex flex-col items-center justify-center text-center h-full pt-4"
              >
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-brand-pink/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-brand-pink">
                    <BookOpen className="w-8 h-8" />
                  </div>
                  <h1 className="text-3xl font-bold text-brand-dark tracking-tight">The 60-Second Lesson</h1>
                  <p className="text-muted-foreground text-sm max-w-sm mx-auto">
                    Transform your wisdom into a lesson. Sketch your first course module below.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Lesson Title</Label>
                    <Input
                      placeholder="e.g. Budgeting 101 for New Mothers"
                      className="h-12 rounded-xl"
                      value={courseDraft.title}
                      onChange={(e) => setCourseDraft({ ...courseDraft, title: e.target.value })}
                    />
                  </div>

                  <div className="mt-8 p-6 rounded-[2rem] bg-brand-dark text-white relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-20">
                      <Settings className="w-6 h-6 animate-spin-slow" />
                    </div>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-[9px] font-black uppercase tracking-widest bg-brand-pink px-2 py-0.5 rounded-full">DRAFT PREVIEW</span>
                    </div>
                    <h3 className="text-xl font-bold mb-3 min-h-[30px]">
                      {courseDraft.title || "Your Lesson Title Here..."}
                    </h3>
                    <div className="flex items-center gap-4 text-xs text-white/60">
                      <div className="flex items-center gap-1">
                        <Award className="w-3 h-3" /> Expert Course
                      </div>
                      <div className="flex items-center gap-1 font-bold text-brand-pink">
                        <Plus className="w-3 h-3" /> New Module
                      </div>
                    </div>
                    <div className="mt-6 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-white/10" />
                      <div className="text-[10px] text-white/40">By {formData.name || "Dr. Zainab"}</div>
                    </div>
                  </div>
                </div>

                <Button
                  className="w-full h-14 rounded-full font-bold bg-brand-pink hover:bg-brand-pink/90 text-white mt-4"
                  disabled={!courseDraft.title}
                  onClick={() => window.location.href = "/"}
                >
                  Submit Application <Check className="w-5 h-5 ml-2" />
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </AuthLayout>
  );
};

export default MentorFlow;
