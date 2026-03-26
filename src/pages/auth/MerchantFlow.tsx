import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Store, 
  ShieldCheck, 
  PackagePlus, 
  Check, 
  ArrowRight, 
  ChevronLeft,
  Camera,
  Upload,
  CreditCard,
  Building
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

const MerchantFlow = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ 
    businessName: "", 
    category: "", 
    taxId: "",
    idType: "",
    idNumber: "" 
  });
  const [productData, setProductData] = useState({ 
    name: "", 
    price: "", 
    description: "" 
  });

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
                Scale your business.
              </h2>
              <p className="text-muted-foreground text-md leading-relaxed max-w-md">
                {step === 1 && "Join Bisi and thousands of other entrepreneurs reaching customers across the continent."}
                {step === 2 && "Help us keep Woddi safe. Professional verification ensures trust in our marketplace."}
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
                    {s === 1 && "Business Profile"}
                    {s === 2 && "KYC Verification"}
                    {s === 3 && "First Listing"}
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
                  <h1 className="text-2xl font-bold text-brand-dark tracking-tight">Business Profile</h1>
                  <p className="text-muted-foreground text-sm">Tell us about your brand.</p>
                </div>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <Label htmlFor="businessName" className="text-xs">Business Name</Label>
                    <Input 
                      id="businessName" 
                      placeholder="e.g. Bisi's Organic Oils" 
                      className="h-10 rounded-xl"
                      value={formData.businessName}
                      onChange={(e) => setFormData({...formData, businessName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Category</Label>
                    <Select onValueChange={(v) => setFormData({...formData, category: v})}>
                      <SelectTrigger className="h-10 rounded-xl">
                        <SelectValue placeholder="Select business type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="healthcare">Healthcare & Wellness</SelectItem>
                        <SelectItem value="retail">Retail & Essentials</SelectItem>
                        <SelectItem value="logistics">Logistics & Delivery</SelectItem>
                        <SelectItem value="finance">Financial Services</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="pt-2">
                    <div className="w-full h-24 rounded-2xl border-2 border-dashed border-muted flex flex-col items-center justify-center gap-2 text-muted-foreground hover:bg-muted/30 transition-colors cursor-pointer group">
                      <Upload className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      <span className="text-[10px] font-bold">Upload Business Logo</span>
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={nextStep} 
                  disabled={!formData.businessName || !formData.category}
                  className="w-full h-12 rounded-full font-bold bg-brand-pink hover:bg-brand-pink/90 text-white shadow-none"
                >
                  Verify Identity <ArrowRight className="w-4 h-4 ml-2" />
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
                  <h1 className="text-2xl font-bold text-brand-dark tracking-tight">KYC & Verification</h1>
                  <p className="text-muted-foreground text-sm">Submit your ID for professional verification.</p>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <Label className="text-xs">ID Type</Label>
                      <Select onValueChange={(v) => setFormData({...formData, idType: v})}>
                        <SelectTrigger className="h-10 rounded-xl">
                          <SelectValue placeholder="Type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="national">National ID</SelectItem>
                          <SelectItem value="passport">Passport</SelectItem>
                          <SelectItem value="license">Driver's License</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1">
                      <Label htmlFor="idNumber" className="text-xs">ID Number</Label>
                      <Input 
                        id="idNumber" 
                        placeholder="ID number" 
                        className="h-10 rounded-xl"
                        value={formData.idNumber}
                        onChange={(e) => setFormData({...formData, idNumber: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="aspect-[4/3] rounded-xl border-2 border-dashed border-muted flex flex-col items-center justify-center gap-2 text-muted-foreground hover:bg-muted/30 transition-colors cursor-pointer group">
                      <Camera className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      <span className="text-[10px] font-bold">Front of ID</span>
                    </div>
                    <div className="aspect-[4/3] rounded-xl border-2 border-dashed border-muted flex flex-col items-center justify-center gap-2 text-muted-foreground hover:bg-muted/30 transition-colors cursor-pointer group">
                      <Camera className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      <span className="text-[10px] font-bold">Back of ID</span>
                    </div>
                  </div>

                  <div className="bg-brand-pink/5 p-3 rounded-xl border border-brand-pink/20 flex gap-3">
                    <ShieldCheck className="w-5 h-5 text-brand-pink shrink-0" />
                    <p className="text-[10px] text-brand-dark/70 leading-relaxed">
                      Your data is encrypted. We only use this to comply with local trade regulations and protect against fraud.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button variant="ghost" onClick={prevStep} className="h-10 rounded-full font-bold px-4 text-xs">
                    <ChevronLeft className="w-3 h-3 mr-1" /> Back
                  </Button>
                  <Button 
                    onClick={nextStep} 
                    disabled={!formData.idType || !formData.idNumber}
                    className="flex-1 h-10 rounded-full font-bold bg-brand-pink hover:bg-brand-pink/90 text-white shadow-none"
                  >
                    Setup Marketplace <ArrowRight className="w-4 h-4 ml-2" />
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
                      <PackagePlus className="w-7 h-7" />
                    </motion.div>
                  </div>
                  <h1 className="text-2xl font-bold text-brand-dark tracking-tight">Create your first listing</h1>
                  <p className="text-muted-foreground text-xs max-w-sm mx-auto">
                    Put your business on the map. Add one item to see it live.
                  </p>
                </div>

                <div className="w-full max-w-2xl grid md:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-3 text-left">
                    <div className="space-y-1">
                      <Label className="text-xs">Product Name</Label>
                      <Input 
                        placeholder="e.g. Organic Shea Butter" 
                        className="h-10 rounded-xl"
                        value={productData.name}
                        onChange={(e) => setProductData({...productData, name: e.target.value})}
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs">Price (NGN)</Label>
                      <Input 
                        type="number" 
                        placeholder="₦ 0.00" 
                        className="h-10 rounded-xl"
                        value={productData.price}
                        onChange={(e) => setProductData({...productData, price: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="aspect-square rounded-2xl border-2 border-dashed border-muted flex flex-col items-center justify-center bg-muted/20 relative group overflow-hidden">
                       <Upload className="w-6 h-6 text-muted-foreground group-hover:scale-110 transition-transform mb-2" />
                       <span className="text-[10px] font-bold text-muted-foreground">Add Product Photo</span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 p-4 rounded-2xl bg-brand-dark text-white w-full max-w-md relative overflow-hidden text-left">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[8px] font-black uppercase tracking-widest bg-brand-pink px-2 py-0.5 rounded-full">MARKETPLACE PREVIEW</span>
                  </div>
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h3 className="font-bold text-md mb-1">{productData.name || "Product Name"}</h3>
                      <p className="text-white/60 text-[10px] mb-2">{formData.businessName || "Your Brand"}</p>
                      <div className="text-brand-pink font-black text-lg">
                        {productData.price ? `₦${productData.price}` : "₦ 0.00"}
                      </div>
                    </div>
                    <div className="w-16 h-16 bg-white/10 rounded-xl flex items-center justify-center">
                      <Store className="w-6 h-6 text-white/40" />
                    </div>
                  </div>
                </div>

                <Button 
                  className="w-full max-w-sm h-12 rounded-full font-bold bg-brand-pink hover:bg-brand-pink/90 text-white mt-4 shadow-none"
                  disabled={!productData.name || !productData.price}
                  onClick={() => window.location.href = "/"}
                >
                  Launch Store <Check className="w-4 h-4 ml-2" />
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </AuthLayout>
  );
};

export default MerchantFlow;
