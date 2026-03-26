import { ShoppingBag, X, Plus, Minus, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";

const CartDrawer = () => {
  const { items, removeItem, updateQuantity, totalPrice, isCartOpen, setIsCartOpen } = useCart();

  const navigate = useNavigate();

  const handleCheckout = () => {
    setIsCartOpen(false);
    navigate("/checkout");
  };

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent className="w-full sm:max-w-md p-0 flex flex-col border-l border-slate-100">
        <SheetHeader className="px-6 py-8 border-b border-slate-50">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-slate-900" />
            <SheetTitle className="text-sm font-black uppercase tracking-[0.2em]">Your Basket</SheetTitle>
          </div>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto">
          {items.length > 0 ? (
            <div className="divide-y divide-slate-50 px-6">
              {items.map((item) => (
                <div key={item.product.id} className="py-6 flex gap-4 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="w-20 h-20 rounded-2xl bg-slate-50 overflow-hidden flex-shrink-0">
                    <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-slate-950 truncate uppercase tracking-tight">{item.product.name}</h4>
                      <p className="text-xs font-medium text-slate-400">₦{item.product.price.toLocaleString()}</p>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 bg-slate-50 rounded-xl p-1 border border-slate-100">
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="w-7 h-7 rounded-lg hover:bg-white hover:shadow-sm"
                          onClick={() => updateQuantity(item.product.id, -1)}
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span className="w-6 text-center text-xs font-black">{item.quantity}</span>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="w-7 h-7 rounded-lg hover:bg-white hover:shadow-sm"
                          onClick={() => updateQuantity(item.product.id, 1)}
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                      
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-full"
                        onClick={() => removeItem(item.product.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4">
              <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center text-slate-200">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h4 className="text-sm font-black uppercase tracking-widest text-slate-900">Your basket is empty</h4>
                <p className="text-xs text-slate-400 max-w-[200px] leading-relaxed">Start adding premium essentials for you and your baby.</p>
              </div>
              <Button 
                onClick={() => setIsCartOpen(false)}
                className="text-[10px] font-black uppercase tracking-widest text-brand-pink hover:text-brand-pink/80"
                variant="link"
              >
                Go back to shop
              </Button>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-8 border-t border-slate-100 space-y-6 bg-white animate-in slide-in-from-bottom-8 duration-700">
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs text-slate-400 font-bold uppercase tracking-widest">
                <span>Subtotal</span>
                <span className="text-slate-950">₦{totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-xs text-slate-400 font-bold uppercase tracking-widest">
                <span>Shipping</span>
                <span className="text-slate-950">Calculated at checkout</span>
              </div>
              <div className="pt-4 border-t border-slate-50 flex justify-between items-center">
                <span className="text-sm font-black uppercase tracking-widest text-slate-900">Estimated Total</span>
                <span className="text-xl font-medium text-slate-950">₦{totalPrice.toLocaleString()}</span>
              </div>
            </div>
            
            <Button 
              onClick={handleCheckout}
              className="w-full h-16 bg-slate-950 hover:bg-slate-800 text-white font-black text-[11px] uppercase tracking-[0.25em] rounded-2xl transition-all"
            >
              Complete Purchase
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default CartDrawer;
