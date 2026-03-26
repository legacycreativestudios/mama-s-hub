import { Home, BookOpen, Users, ShoppingBag, MessageSquare, User } from "lucide-react";
import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";

const BottomTabBar = () => {
  const tabs = [
    { icon: Home, label: "Home", href: "/dashboard" },
    { icon: BookOpen, label: "Learn", href: "/learn" },
    { icon: Users, label: "Community", href: "/community" },
    { icon: ShoppingBag, label: "Shop", href: "/shop" },
    { icon: MessageSquare, label: "Messages", href: "/messages", badge: true },
    { icon: User, label: "Profile", href: "/profile/sarah" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-[64px] bg-white border-t border-border/30 z-50 flex lg:hidden items-center justify-around px-2">
      {tabs.map((tab) => (
        <NavLink
          key={tab.label}
          to={tab.href}
          className={({ isActive }) =>
            cn(
              "flex flex-col items-center justify-center gap-1 min-w-[60px] h-full transition-all duration-300 relative",
              isActive ? "text-brand-pink" : "text-slate-400 hover:text-brand-pink/70"
            )
          }
        >
          {({ isActive }) => (
            <>
              {isActive && (
                <div className="absolute top-0 w-8 h-[3px] bg-brand-pink rounded-b-full animate-in fade-in slide-in-from-top-1 duration-300" />
              )}
              <div className="relative">
                <tab.icon className={cn(
                  "w-5 h-5 transition-transform duration-300",
                  isActive ? "scale-110" : "hover:scale-110"
                )} />
                {tab.badge && (
                  <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-brand-pink text-[8px] font-black text-white rounded-full flex items-center justify-center border-2 border-white ring-1 ring-brand-pink/10">
                    3
                  </span>
                )}
              </div>
              <span className={cn(
                "text-[9px] font-black uppercase tracking-[0.15em] transition-colors",
                isActive ? "text-brand-pink" : "text-slate-400"
              )}>
                {tab.label}
              </span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
};

export default BottomTabBar;
