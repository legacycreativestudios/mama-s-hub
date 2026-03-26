import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ShopEmptyStateProps {
  onReset: () => void;
}

const ShopEmptyState = ({ onReset }: ShopEmptyStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center -mt-8 lg:-mt-12 pt-2 pb-20 lg:pb-32 text-center animate-in fade-in zoom-in-95 duration-500">
      <div className="w-16 h-16 lg:w-20 lg:h-20 bg-slate-50 rounded-3xl flex items-center justify-center mb-6">
        <ShoppingBag className="w-8 h-8 lg:w-10 lg:h-10 text-slate-300" />
      </div>
      
      <h3 className="text-lg lg:text-xl font-medium text-slate-900 mb-2">
        Coming Soon
      </h3>
      
      <p className="text-sm text-slate-500 max-w-[280px] lg:max-w-xs mx-auto mb-8 leading-relaxed">
        We're currently curating a high-quality selection of products for this category.
      </p>
      
      <Button 
        variant="ghost" 
        onClick={onReset}
        className="text-[10px] lg:text-[11px] font-black uppercase tracking-[0.2em] text-brand-pink hover:text-brand-pink/80 hover:bg-brand-pink/5"
      >
        View All Products
      </Button>
    </div>
  );
};

export default ShopEmptyState;
