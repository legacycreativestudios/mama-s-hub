import React from "react";
import { 
  Home, 
  BookOpen, 
  Users, 
  ShoppingBag, 
  MessageSquare, 
  User,
  Settings,
  LogOut,
  Bell,
  Search
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const DashboardSidebar = () => {
  const navItems = [
    { icon: Home, label: "Home", href: "/dashboard" },
    { icon: BookOpen, label: "Learn", href: "/learn" },
    { icon: Users, label: "Community", href: "/community" },
    { icon: ShoppingBag, label: "Shop", href: "/shop" },
    { icon: MessageSquare, label: "Messages", href: "/messages", badge: "3" },
  ];

  return (
    <Sidebar className="border-r border-border bg-white hidden lg:flex">
      <SidebarHeader className="h-24 px-8 flex flex-col justify-center border-b border-border/40 bg-white/80 sticky top-0 z-10">
        <Link to="/" className="text-4xl font-black tracking-[-0.05em] text-brand-pink leading-none hover:opacity-80 transition-opacity">
          Woddi
        </Link>
        <div className="flex items-center gap-2 mt-2">
          <div className="w-1.5 h-1.5 rounded-full bg-brand-pink/30" />
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Hub</span>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-6 py-10">
        <SidebarMenu className="gap-3">
          {navItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton asChild>
                <NavLink
                  to={item.href}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-3 py-2.5 transition-all duration-300 group relative",
                      isActive 
                        ? "text-brand-pink font-bold" 
                        : "text-slate-400 hover:text-brand-pink"
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <div className="absolute left-[-24px] top-1/2 -translate-y-1/2 w-[3px] h-6 bg-brand-pink rounded-r-full animate-in slide-in-from-left-2 duration-300" />
                      )}
                      <item.icon className={cn(
                        "w-5 h-5 transition-transform duration-300",
                        isActive ? "scale-110" : "group-hover:scale-110"
                      )} />
                      <span className="text-sm font-medium tracking-wide">{item.label}</span>
                      {item.badge && (
                        <span className="ml-auto w-5 h-5 bg-brand-pink text-[10px] text-white rounded-full flex items-center justify-center font-bold">
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                </NavLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>

        <SidebarSeparator className="my-8 opacity-30" />

        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <NavLink
                to="/settings"
                className="flex items-center gap-3 px-3 py-2 text-slate-400 hover:text-brand-pink transition-all duration-200"
              >
                <Settings className="w-5 h-5" />
                <span className="text-sm tracking-wide">Settings</span>
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <button
                className="w-full flex items-center gap-3 px-3 py-2 text-slate-400 hover:text-destructive transition-all duration-200"
              >
                <LogOut className="w-5 h-5" />
                <span className="text-sm font-medium tracking-wide">Log Out</span>
              </button>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="p-6 mt-auto border-t border-border/30">
        <div className="flex items-center gap-4 group cursor-pointer transition-opacity hover:opacity-80">
          <Avatar className="w-11 h-11 border-2 border-white ring-1 ring-border/50">
            <AvatarImage src="" />
            <AvatarFallback className="bg-brand-pink/5 text-brand-pink font-bold text-lg">
              <User className="w-6 h-6" />
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-bold text-brand-dark truncate tracking-tight">Jane Doe</span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
};

export default DashboardSidebar;
