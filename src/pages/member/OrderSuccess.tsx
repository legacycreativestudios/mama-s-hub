import { useNavigate } from "react-router-dom";
import { CheckCircle, ArrowRight, Package, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

const OrderSuccess = () => {
  const navigate = useNavigate();
  const orderNumber = "WD-" + Math.random().toString(36).substring(2, 9).toUpperCase();

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 font-sans">
      <div className="max-w-xl w-full text-center space-y-12 animate-in fade-in zoom-in duration-700">
        {/* Flat Checkmark Case */}
        <div className="w-24 h-24 bg-brand-pink/5 rounded-[2.5rem] flex items-center justify-center mx-auto relative z-10">
          <CheckCircle className="w-10 h-10 text-brand-pink" />
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-slate-950 leading-tight">
            Order confirmed.
          </h1>
          <p className="text-slate-500 text-sm lg:text-base max-w-sm mx-auto leading-relaxed">
            Your premium essentials are being prepared for shipment. You'll receive a confirmation email shortly.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
          <div className="p-6 border border-slate-100 rounded-[2rem] space-y-2 group hover:border-brand-pink/20 transition-colors">
            <span className="block text-[8px] font-black uppercase tracking-widest text-slate-300">Order Ref</span>
            <span className="block text-xs font-black text-slate-950">{orderNumber}</span>
          </div>
          <div className="p-6 bg-slate-50 border border-slate-50 rounded-[2rem] space-y-2">
            <span className="block text-[8px] font-black uppercase tracking-widest text-slate-300">Expected Delivery</span>
            <span className="block text-xs font-black text-slate-950">3-5 Days</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <Button 
            onClick={() => navigate("/dashboard")}
            className="h-14 px-8 bg-slate-950 text-white rounded-2xl font-black uppercase tracking-widest text-xs flex items-center gap-2 group"
          >
            <Home className="w-4 h-4" />
            Go to dashboard
          </Button>
          <Button 
            onClick={() => navigate("/shop")}
            variant="outline"
            className="h-14 px-8 border-slate-100 text-slate-950 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-slate-50 transition-all"
          >
            Continue shopping
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        <div className="pt-12 flex items-center justify-center gap-6 opacity-30">
          <div className="flex items-center gap-2">
            <Package className="w-4 h-4" />
            <span className="text-[8px] font-black uppercase tracking-widest">Premium Care</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-slate-300" />
          <span className="text-[8px] font-black uppercase tracking-widest text-slate-800">Sustainable Packaging</span>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
