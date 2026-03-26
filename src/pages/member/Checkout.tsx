import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, CreditCard, Truck, User, CheckCircle, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/context/CartContext";
import TopBar from "@/components/dashboard/TopBar";
import { SidebarProvider } from "@/components/ui/sidebar";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";

const Checkout = () => {
  const navigate = useNavigate();
  const { items, totalPrice, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    postalCode: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 3));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

  const handleCompletePurchase = () => {
    setIsProcessing(true);
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      clearCart();
      navigate("/order-success");
    }, 2000);
  };

  if (items.length === 0 && !isProcessing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white p-6">
        <div className="text-center space-y-6 max-w-sm">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto">
            <User className="w-6 h-6 text-slate-300" />
          </div>
          <h2 className="text-xl font-black uppercase tracking-widest text-slate-900">Your basket is empty</h2>
          <Button onClick={() => navigate("/shop")} className="w-full h-14 bg-slate-950 text-white rounded-2xl font-black uppercase tracking-widest text-xs">
            Return to shop
          </Button>
        </div>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen w-full flex bg-white font-sans">
        <DashboardSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <TopBar />
          
          <main className="flex-1 overflow-y-auto px-6 lg:px-12 py-8 lg:py-12">
            <div className="max-w-7xl mx-auto">
              {/* Header */}
              <div className="mb-12">
                <button 
                  onClick={() => step === 1 ? navigate("/shop") : prevStep()}
                  className="flex items-center gap-2 text-slate-400 hover:text-brand-pink transition-colors group mb-6"
                >
                  <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  <span className="text-[10px] font-black uppercase tracking-widest">
                    {step === 1 ? "Back to shop" : "Previous step"}
                  </span>
                </button>
                <h1 className="text-3xl lg:text-4xl font-bold tracking-tight text-slate-950">Checkout</h1>
              </div>

              <div className="lg:grid lg:grid-cols-12 lg:gap-16">
                {/* Left Column: Form Steps */}
                <div className="lg:col-span-7 space-y-12">
                  {/* Step Indicators */}
                  <div className="flex items-center gap-8 border-b border-slate-100 pb-6">
                    {[
                      { id: 1, label: "Info", icon: User },
                      { id: 2, label: "Shipping", icon: Truck },
                      { id: 3, label: "Payment", icon: CreditCard },
                    ].map((s) => (
                      <div key={s.id} className={`flex items-center gap-3 transition-colors ${step >= s.id ? 'text-slate-950' : 'text-slate-300'}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${step >= s.id ? 'border-slate-950 bg-slate-950 text-white' : 'border-slate-100 text-slate-300'}`}>
                          <s.icon className="w-4 h-4" />
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] hidden sm:inline">{s.label}</span>
                        {s.id < 3 && <div className="hidden sm:block w-8 h-[2px] bg-slate-100 ml-2" />}
                      </div>
                    ))}
                  </div>

                  <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    {step === 1 && (
                      <div className="space-y-8">
                        <section className="space-y-6">
                          <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400">Contact Information</h3>
                          <Input 
                            name="email" 
                            placeholder="Email Address" 
                            value={formData.email} 
                            onChange={handleInputChange}
                            className="h-14 rounded-xl border-slate-100 focus:border-brand-pink focus:ring-0 text-sm"
                          />
                        </section>
                        
                        <section className="space-y-6">
                          <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400">Shipping Address</h3>
                          <div className="grid grid-cols-2 gap-4">
                            <Input name="firstName" placeholder="First Name" className="h-14 rounded-xl border-slate-100 text-sm" />
                            <Input name="lastName" placeholder="Last Name" className="h-14 rounded-xl border-slate-100 text-sm" />
                          </div>
                          <Input name="address" placeholder="Residential Address" className="h-14 rounded-xl border-slate-100 text-sm" />
                          <div className="grid grid-cols-2 gap-4">
                            <Input name="city" placeholder="City" className="h-14 rounded-xl border-slate-100 text-sm" />
                            <Input name="postalCode" placeholder="Postal Code" className="h-14 rounded-xl border-slate-100 text-sm" />
                          </div>
                        </section>

                        <Button onClick={nextStep} className="w-full h-16 bg-slate-950 text-white rounded-2xl font-black uppercase tracking-[0.25em] text-xs">
                          Continue to shipping
                          <ChevronRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    )}

                    {step === 2 && (
                      <div className="space-y-8">
                        <section className="space-y-6">
                          <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400">Shipping Method</h3>
                          <div className="space-y-3">
                            <div className="p-6 border-2 border-slate-950 rounded-2xl flex justify-between items-center">
                              <div className="space-y-1">
                                <span className="block text-sm font-bold text-slate-950">Standard Delivery</span>
                                <span className="block text-xs text-slate-400">3-5 business days</span>
                              </div>
                              <span className="text-sm font-black">FREE</span>
                            </div>
                            <div className="p-6 border border-slate-100 rounded-2xl flex justify-between items-center opacity-50">
                              <div className="space-y-1">
                                <span className="block text-sm font-bold text-slate-950">Express Delivery</span>
                                <span className="block text-xs text-slate-400">Next business day</span>
                              </div>
                              <span className="text-sm font-black">₦5,000</span>
                            </div>
                          </div>
                        </section>

                        <Button onClick={nextStep} className="w-full h-16 bg-slate-950 text-white rounded-2xl font-black uppercase tracking-[0.25em] text-xs">
                          Continue to payment
                          <ChevronRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    )}

                    {step === 3 && (
                      <div className="space-y-8">
                        <section className="space-y-6">
                          <div className="flex justify-between items-center">
                            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400">Payment Details</h3>
                            <div className="flex gap-2">
                               <div className="w-8 h-5 bg-slate-50 rounded border border-slate-100" />
                               <div className="w-8 h-5 bg-slate-50 rounded border border-slate-100" />
                               <div className="w-8 h-5 bg-slate-50 rounded border border-slate-100" />
                            </div>
                          </div>
                          
                          <div className="space-y-4">
                            <Input placeholder="Card Number" className="h-14 rounded-xl border-slate-100 text-sm" />
                            <div className="grid grid-cols-2 gap-4">
                              <Input placeholder="MM / YY" className="h-14 rounded-xl border-slate-100 text-sm" />
                              <Input placeholder="CVV" className="h-14 rounded-xl border-slate-100 text-sm" />
                            </div>
                          </div>

                          <div className="p-4 bg-slate-50 rounded-xl flex gap-3 items-start">
                            <ShieldCheck className="w-4 h-4 text-slate-400 mt-0.5" />
                            <p className="text-[10px] text-slate-400 leading-relaxed uppercase tracking-widest font-bold">
                              Transactions are secured with 256-bit SSL encryption. We do not store your full card details.
                            </p>
                          </div>
                        </section>

                        <Button 
                          onClick={handleCompletePurchase} 
                          disabled={isProcessing}
                          className="w-full h-16 bg-brand-pink text-white rounded-2xl font-black uppercase tracking-[0.25em] text-xs hover:bg-brand-pink/90 transition-all relative overflow-hidden"
                        >
                          {isProcessing ? (
                            <div className="flex items-center gap-3">
                              <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                              <span>Processing...</span>
                            </div>
                          ) : (
                            <span>Pay ₦{totalPrice.toLocaleString()}</span>
                          )}
                        </Button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column: Order Summary */}
                <div className="lg:col-span-5 mt-16 lg:mt-0">
                  <div className="bg-[#FAFAFA] rounded-[2.5rem] p-8 lg:p-10 space-y-8 border border-slate-50 sticky top-12">
                    <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-900 border-b border-slate-100 pb-6">Order Summary</h3>
                    
                    <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                      {items.map((item) => (
                        <div key={item.product.id} className="flex gap-4 items-center">
                          <div className="w-16 h-16 rounded-xl bg-white border border-slate-100 overflow-hidden flex-shrink-0">
                            <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-[11px] font-black uppercase tracking-tight text-slate-900 truncate">{item.product.name}</h4>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Qty: {item.quantity}</p>
                          </div>
                          <span className="text-xs font-black text-slate-900">₦{(item.product.price * item.quantity).toLocaleString()}</span>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-4 pt-6 border-t border-slate-100">
                      <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                        <span>Subtotal</span>
                        <span className="text-slate-950">₦{totalPrice.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                        <span>Shipping</span>
                        <span className="text-slate-950">FREE</span>
                      </div>
                      <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                        <span className="text-xs font-black uppercase tracking-[0.2em] text-slate-950">Total</span>
                        <span className="text-2xl font-light text-slate-950">
                          <span className="text-slate-200 mr-1">₦</span>{totalPrice.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <div className="p-4 bg-white/50 border border-slate-100 rounded-2xl">
                       <div className="flex items-center gap-3">
                         <div className="w-2 h-2 rounded-full bg-brand-pink animate-pulse" />
                         <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Premium Packaging Included</span>
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Checkout;
