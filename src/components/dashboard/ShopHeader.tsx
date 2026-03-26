import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const ShopHeader = () => {
  return (
    <div className="space-y-6 lg:space-y-8">
      <div className="space-y-2 lg:space-y-4">
        <h1 className="text-3xl lg:text-5xl font-black tracking-tight text-slate-900">
          The <span className="text-brand-pink underline decoration-brand-pink/20 decoration-4 underline-offset-8">Woddi</span> Shop
        </h1>
        <p className="text-sm lg:text-base text-slate-500 font-medium max-w-xl leading-relaxed">
          Curated essentials for your maternal journey. Premium products from verified merchants, 
          hand-selected for quality and safety.
        </p>
      </div>

      <div className="relative max-w-md lg:hidden">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <Input 
          type="text" 
          placeholder="Search products..." 
          className="pl-10 h-10 bg-white border-slate-200 focus:border-brand-pink/20 rounded-xl text-xs font-medium"
        />
      </div>
    </div>
  );
};

export default ShopHeader;
