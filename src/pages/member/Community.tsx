import React, { useState, useEffect, useRef } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import TopBar from "@/components/dashboard/TopBar";
import BottomTabBar from "@/components/dashboard/BottomTabBar";
import CreatePost from "@/components/community/CreatePost";
import CommunityFeed from "@/components/community/CommunityFeed";
import CommunityFilters from "@/components/community/CommunityFilters";
import { UserRole } from "@/components/community/UserBadge";
import { SidebarProvider } from "@/components/ui/sidebar";
import { SquarePen } from "lucide-react";
import { cn } from "@/lib/utils";

const Community = () => {
  const [showFloatingButton, setShowFloatingButton] = useState(false);
  const [activeFilter, setActiveFilter] = useState<UserRole | "all">("all");
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const createPostRef = useRef<HTMLDivElement>(null);

  const handlePostCreated = (content: string) => {
    console.log("Post created:", content);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (createPostRef.current && scrollContainerRef.current) {
        const rect = createPostRef.current.getBoundingClientRect();
        // If the bottom of the CreatePost component is above the top of the viewport
        setShowFloatingButton(rect.bottom < 100);
      }
    };

    const scrollContainer = scrollContainerRef.current;
    if (scrollContainer) {
      scrollContainer.addEventListener("scroll", handleScroll);
    }
    return () => {
      if (scrollContainer) {
        scrollContainer.removeEventListener("scroll", handleScroll);
      }
    };
  }, []);

  const scrollToTop = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <SidebarProvider>
      <div className="h-screen w-full flex bg-[#FAFAFA] overflow-hidden">
        <DashboardSidebar />
 
        <div className="flex-1 flex flex-col min-w-0 h-full">
          <TopBar />
 
          <main 
            ref={scrollContainerRef}
            className="flex-1 overflow-y-auto relative scroll-smooth bg-[#FAFAFA]"
          >
            <div className="max-w-2xl mx-auto px-6 lg:px-8 pt-8 space-y-6 pb-6">
              {/* Page Header */}
              <div className="space-y-1 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <h1 className="text-2xl font-black text-slate-900 tracking-tight">Community</h1>
                <p className="text-sm text-slate-500 font-medium leading-relaxed">
                  Connect with other mothers, mentors, and experts in our community.
                </p>
              </div>

              {/* Composition Area */}
              <div ref={createPostRef} className="animate-in fade-in duration-500">
                <CreatePost onPostCreated={handlePostCreated} />
              </div>
            </div>

            {/* Sticky Filter Bar */}
            <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 py-3 shadow-sm shadow-slate-200/20">
              <div className="max-w-2xl mx-auto px-6 lg:px-8">
                <CommunityFilters 
                  activeFilter={activeFilter} 
                  onFilterChange={setActiveFilter} 
                />
              </div>
            </div>

            <div className="max-w-2xl mx-auto px-6 lg:px-8 pb-12 pt-6">
              {/* Feed Area */}
              <div className="fade-in duration-500">
                <CommunityFeed 
                  activeFilter={activeFilter}
                  onFilterChange={setActiveFilter}
                />
              </div>
            </div>

            {/* Floating Action Button */}
            <button
              onClick={scrollToTop}
              className={cn(
                "fixed bottom-24 right-6 lg:bottom-12 lg:right-12 w-14 h-14 bg-brand-pink text-white rounded-full shadow-2xl shadow-link-pink/40 flex items-center justify-center transition-all duration-500 z-50 hover:scale-110 active:scale-95",
                showFloatingButton ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0 pointer-events-none"
              )}
            >
              <SquarePen className="w-6 h-6" />
            </button>
          </main>

          <BottomTabBar />
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Community;
