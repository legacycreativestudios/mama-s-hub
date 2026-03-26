import React from "react";
import { ChevronLeft, MessageCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Tooltip, 
  TooltipContent, 
  TooltipProvider, 
  TooltipTrigger 
} from "@/components/ui/tooltip";

interface AuthLayoutProps {
  children: React.ReactNode;
}

const AuthLayout = ({ children }: AuthLayoutProps) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col font-body relative overflow-x-hidden">
      {/* Background Decorative Gradients - Very subtle for 'de-carded' feel */}
      <div className="fixed inset-0 pointer-events-none opacity-20 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand-pink/30 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-brand-purple/30 rounded-full blur-[120px]" />
      </div>

      {/* Persistent Header with Back Navigation */}
      <header className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-border/40 px-6 py-4 flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-brand-pink transition-colors group"
        >
          <div className="w-8 h-8 rounded-full bg-muted/50 flex items-center justify-center group-hover:bg-brand-pink/10 transition-colors">
            <ChevronLeft className="w-4 h-4" />
          </div>
          <span>Back</span>
        </button>

        <a href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-brand-pink rounded-lg flex items-center justify-center text-white font-bold text-xs">W</div>
          <span className="text-xl font-bold text-brand-dark tracking-tighter">Woddi</span>
        </a>

        {/* Empty div for balance */}
        <div className="w-16 hidden lg:block" />
      </header>

      {/* Main Content Area - Centered */}
      <main className="flex-1 flex flex-col items-center justify-center w-full max-w-7xl mx-auto p-6 lg:p-12 relative z-10">
        <div className="w-full max-w-6xl animate-in fade-in slide-in-from-bottom-4 duration-700">
          {children}
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="w-full py-8 px-6 text-center text-[10px] text-muted-foreground/50 font-medium tracking-widest uppercase">
        &copy; {new Date().getFullYear()} Woddi &bull; Building the Future of African Women
      </footer>

      {/* Persistent WhatsApp Support Widget */}
      <div className="fixed bottom-6 right-6 z-[60]">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <motion.a
                href="https://wa.me/2340000000000"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg shadow-green-500/20 hover:bg-[#22c35e] transition-colors group relative"
              >
                <motion.div
                  animate={{ 
                    scale: [1, 1.1, 1],
                  }}
                  transition={{ 
                    repeat: Infinity, 
                    duration: 3,
                    ease: "easeInOut" 
                  }}
                >
                  <MessageCircle className="w-6 h-6 fill-white/20" />
                </motion.div>
                
                {/* Subtle outer pulse */}
                <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping opacity-20" />
              </motion.a>
            </TooltipTrigger>
            <TooltipContent side="left" className="bg-brand-dark text-white border-brand-dark px-4 py-2 rounded-xl mb-2 mr-2">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#25D366]">Live Support</span>
                <span className="font-bold">Need help signing up?</span>
                <span className="text-[10px] opacity-70">Average reply time: 2 mins</span>
              </div>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </div>
  );
};

export default AuthLayout;
