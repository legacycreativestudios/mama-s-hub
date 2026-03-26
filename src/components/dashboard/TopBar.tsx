import { Menu, Bell, User, Search, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/context/CartContext";
import CartDrawer from "./CartDrawer";

const TopBar = () => {
  const { totalItems, setIsCartOpen } = useCart();

  return (
    <header className="sticky top-0 left-0 right-0 flex-shrink-0 h-20 bg-white/80 backdrop-blur-md border-b border-border/30 z-50 flex items-center justify-between px-6 lg:px-10 font-sans">
      <div className="flex items-center gap-4 lg:hidden">
        <Button variant="ghost" size="icon" className="text-slate-400 hover:text-brand-pink transition-colors">
          <Menu className="w-6 h-6" />
        </Button>
        <Link to="/" className="text-2xl font-black text-brand-pink tracking-tight hover:opacity-80 transition-opacity">
          Woddi
        </Link>
      </div>
      
      <div className="hidden lg:flex flex-1 max-w-md relative group">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand-pink transition-colors" />
        <Input 
          type="text" 
          placeholder="Search for products, courses, mentors, or events..." 
          className="w-full pl-10 h-10 bg-slate-50 border-transparent focus:bg-white focus:border-brand-pink/20 rounded-xl text-xs font-medium transition-all"
        />
      </div>

      <div className="flex items-center gap-4 lg:gap-8">
        <div className="flex items-center gap-2 lg:gap-4">
          <Button 
            onClick={() => setIsCartOpen(true)}
            variant="ghost" 
            size="icon" 
            className="relative text-slate-400 hover:text-brand-pink transition-colors"
          >
            <ShoppingBag className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-slate-950 text-[10px] font-black text-white ring-2 ring-white animate-in zoom-in duration-300">
                {totalItems}
              </span>
            )}
          </Button>

          <Button variant="ghost" size="icon" className="relative text-slate-400 hover:text-brand-pink transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-brand-pink rounded-full border-2 border-white" />
          </Button>
        </div>
        
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="hidden lg:flex flex-col items-end">
            <span className="text-xs font-black text-slate-800 tracking-tight">Jane Doe</span>
          </div>
          <Avatar className="w-10 h-10 border-2 border-slate-50 ring-1 ring-border/30 group-hover:ring-brand-pink/20 transition-all">
            <AvatarImage src="" />
            <AvatarFallback className="bg-brand-pink/5 text-brand-pink font-black text-sm">
              <User className="w-5 h-5" />
            </AvatarFallback>
          </Avatar>
        </div>
      </div>
      
      <CartDrawer />
    </header>
  );
};

export default TopBar;
