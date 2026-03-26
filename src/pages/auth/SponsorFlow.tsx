import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Building2, 
  Map, 
  Handshake, 
  Check, 
  ArrowRight, 
  ChevronLeft,
  Globe,
  Users,
  PieChart,
  ShieldCheck
} from "lucide-react";
import AuthLayout from "@/components/auth/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const SponsorFlow = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ 
    orgName: "", 
    sector: "", 
    website: "" 
  });
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);

  const regions = [
    { id: "west", name: "West Africa", impact: "2.4M+", initiatives: 12 },
    { id: "east", name: "East Africa", impact: "1.8M+", initiatives: 8 },
    { id: "south", name: "Southern Africa", impact: "1.2M+", initiatives: 5 },
    { id: "central", name: "Central Africa", impact: "0.9M+", initiatives: 4 }
  ];

  const toggleRegion = (id: string) => {
    setSelectedRegions(prev => 
      prev.includes(id) ? prev.filter(r => r !== id) : [...prev, id]
    );
  };

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  return (
    <AuthLayout>
      <div className={`w-full min-h-[600px] grid ${step === 3 ? "grid-cols-1" : "lg:grid-cols-2 gap-8 lg:gap-16"} items-start py-2`}>
        {/* Left Side: Branding & Context - Only show in steps 1 & 2 */}
        {step !== 3 && (
          <div className="space-y-6 sticky top-32">
            <div className="space-y-3">
              <h2 className="text-3xl lg:text-4xl font-bold text-brand-dark tracking-tight leading-tight">
                Create lasting impact.
              </h2>
              <p className="text-muted-foreground text-md leading-relaxed max-w-md">
                {step === 1 && "Join our strategic partners in funding the future of maternal health across Africa."}
                {step === 2 && "Select the regions where you want to focus your impact. Our map shows real-time needs."}
              </p>
            </div>

            {/* Progress Indicator */}
            <div className="hidden lg:flex flex-col gap-4 pt-4">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center gap-3 group">
                  <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-xs transition-all duration-500 ${
                    step === s ? "border-brand-pink bg-brand-pink text-white scale-110" : 
                    step > s ? "border-brand-pink bg-brand-pink/10 text-brand-pink" : "border-muted text-muted"
                  }`}>
                    {step > s ? <Check className="w-4 h-4" /> : s}
                  </div>
                  <span className={`text-xs font-bold tracking-tight ${step === s ? "text-brand-dark" : "text-muted"}`}>
                    {s === 1 && "Partner Details"}
                    {s === 2 && "Impact Selection"}
                    {s === 3 && "Verification"}
                  </span>
                </div>
              ))}
            </div>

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
                className="space-y-6"
              >
                <div className="space-y-2">
                  <h1 className="text-2xl font-bold text-brand-dark tracking-tight">Partner Profile</h1>
                  <p className="text-muted-foreground text-sm">Tell us about your organization.</p>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <Label htmlFor="orgName" className="text-xs">Organization Name</Label>
                    <Input 
                      id="orgName" 
                      placeholder="e.g. Global Health Initiative" 
                      className="h-10 rounded-xl"
                      value={formData.orgName}
                      onChange={(e) => setFormData({...formData, orgName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Sector</Label>
                    <Select onValueChange={(v) => setFormData({...formData, sector: v})}>
                      <SelectTrigger className="h-10 rounded-xl">
                        <SelectValue placeholder="Select sector" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="private">Private Sector / Corporate</SelectItem>
                        <SelectItem value="ngo">NGO / Foundation</SelectItem>
                        <SelectItem value="public">Public Sector / Government</SelectItem>
                        <SelectItem value="individual">High-Net-Worth Individual</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1">
                    <Label htmlFor="website" className="text-xs">Website (Optional)</Label>
                    <Input 
                      id="website" 
                      placeholder="https://organization.com" 
                      className="h-10 rounded-xl"
                      value={formData.website}
                      onChange={(e) => setFormData({...formData, website: e.target.value})}
                    />
                  </div>
                </div>

                <Button 
                  onClick={nextStep} 
                  disabled={!formData.orgName || !formData.sector}
                  className="w-full h-12 rounded-full font-bold bg-brand-pink hover:bg-brand-pink/90 text-white shadow-none"
                >
                  Configure Impact <ArrowRight className="w-4 h-4 ml-2" />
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
                <div className="space-y-1">
                  <h1 className="text-2xl font-bold text-brand-dark tracking-tight">Impact Allocation</h1>
                  <p className="text-muted-foreground text-sm">Where should your funding go?</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {regions.map((region) => (
                    <button
                      key={region.id}
                      onClick={() => toggleRegion(region.id)}
                      className={`flex flex-col p-3 rounded-xl border text-left transition-all duration-300 ${
                        selectedRegions.includes(region.id)
                          ? "border-brand-pink bg-brand-pink/5 ring-1 ring-brand-pink/20"
                          : "border-border hover:border-brand-pink/40"
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[8px] font-black uppercase tracking-widest text-brand-pink bg-brand-pink/5 px-2 py-0.5 rounded-full">
                          {region.name}
                        </span>
                        {selectedRegions.includes(region.id) && <Check className="w-3 h-3 text-brand-pink" />}
                      </div>
                      <div className="text-lg font-black text-brand-dark mb-1">{region.impact}</div>
                      <p className="text-[10px] text-muted-foreground">Potential lives reached</p>
                    </button>
                  ))}
                </div>

                <div className="bg-brand-dark text-white p-4 rounded-2xl relative overflow-hidden">
                   <div className="flex items-center gap-3 mb-2">
                      <PieChart className="w-4 h-4 text-brand-pink" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Simulation Metrics</span>
                   </div>
                   <div className="grid grid-cols-3 gap-2">
                      <div>
                        <div className="text-xs font-bold">{selectedRegions.length * 3}+</div>
                        <div className="text-[8px] opacity-60 uppercase">Clinics</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold">{selectedRegions.length * 450}+</div>
                        <div className="text-[8px] opacity-60 uppercase">Mothers</div>
                      </div>
                      <div>
                        <div className="text-xs font-bold">12+</div>
                        <div className="text-[8px] opacity-60 uppercase">Countries</div>
                      </div>
                   </div>
                   <Map className="absolute -bottom-2 -right-2 w-16 h-16 opacity-10 rotate-12" />
                </div>

                <div className="flex gap-3">
                  <Button variant="ghost" onClick={prevStep} className="h-10 rounded-full font-bold px-4 text-xs">
                    <ChevronLeft className="w-3 h-3 mr-1" /> Back
                  </Button>
                  <Button 
                    onClick={nextStep} 
                    disabled={selectedRegions.length === 0}
                    className="flex-1 h-10 rounded-full font-bold bg-brand-pink hover:bg-brand-pink/90 text-white shadow-none"
                  >
                    Commitment <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-4 flex flex-col items-center justify-center text-center h-full pt-4"
              >
                <div className="space-y-2">
                  <div className="w-14 h-14 bg-brand-pink/10 rounded-full flex items-center justify-center mx-auto text-brand-pink">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                    >
                      <Handshake className="w-7 h-7" />
                    </motion.div>
                  </div>
                  <h1 className="text-2xl font-bold text-brand-dark tracking-tight">Strategic Partner Agreement</h1>
                  <p className="text-muted-foreground text-xs max-w-sm mx-auto">
                    Finalize your commitment to the Woddi mission.
                  </p>
                </div>

                <div className="w-full max-w-lg bg-white p-6 rounded-[2rem] border-2 border-brand-pink/10 shadow-xl shadow-brand-pink/5">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-dark flex items-center justify-center text-white">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                      <h3 className="font-bold text-brand-dark">{formData.orgName || "Strategic Partner"}</h3>
                      <p className="text-muted-foreground text-[10px] uppercase font-bold tracking-widest">{formData.sector || "Impact Unit"}</p>
                    </div>
                  </div>
                  <div className="space-y-3 py-4 border-y border-dashed border-muted">
                    <div className="flex justify-between items-center text-xs">
                       <span className="text-muted-foreground">Verification Status</span>
                       <span className="text-brand-pink font-bold flex items-center gap-1">
                          <Check className="w-3 h-3" /> PRE-APPROVED
                       </span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                       <span className="text-muted-foreground">Strategic regions</span>
                       <span className="font-bold text-brand-dark">{selectedRegions.length} Active</span>
                    </div>
                  </div>
                  <div className="pt-4 text-left">
                    <Label className="text-[10px] uppercase font-bold text-muted-foreground mb-2 block">Electronic Signature</Label>
                    <div className="h-10 rounded-xl border bg-muted/20 flex flex-col justify-center px-4">
                       <span className="font-serif italic text-brand-dark opacity-40">Your Full Name Here...</span>
                    </div>
                  </div>
                </div>

                <Button 
                  className="w-full max-w-sm h-12 rounded-full font-bold bg-brand-pink hover:bg-brand-pink/90 text-white mt-4 shadow-none"
                  onClick={() => window.location.href = "/"}
                >
                  Complete Partnership <Check className="w-4 h-4 ml-2" />
                </Button>
                
                <p className="text-[10px] text-muted-foreground max-w-xs">
                  By clicking complete, you agree to our <span className="underline cursor-pointer">Strategic Partner Terms</span> and the Woddi transparency pledge.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </AuthLayout>
  );
};

export default SponsorFlow;
