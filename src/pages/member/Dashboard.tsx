import TopBar from "@/components/dashboard/TopBar";
import BottomTabBar from "@/components/dashboard/BottomTabBar";
import WelcomeCard from "@/components/dashboard/WelcomeCard";
import DashboardSlider from "@/components/dashboard/DashboardSlider";
import ContinueLearning from "@/components/dashboard/ContinueLearning";
import QuickActions from "@/components/dashboard/QuickActions";
import CommunityFeed from "@/components/dashboard/CommunityFeed";
import StatusBanner from "@/components/dashboard/StatusBanner";
import { useState } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";

const Dashboard = () => {
  const [isOffline, setIsOffline] = useState(false); // Toggle for demo
  const [hasError, setHasError] = useState(false);   // Toggle for demo

  const activeCourse = {
    id: "1",
    title: "Prenatal Nutrition 101",
    instructor: "Dr. Grace Okafor",
    thumbnail: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=400&q=80",
    progress: 45,
    nextLesson: "Lesson 4: Essential Vitamins",
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen w-full flex bg-[#FAFAFA]">
        <DashboardSidebar />

        <div className="flex-1 flex flex-col min-w-0">
          <TopBar />

          <main className="flex-1 pb-[80px] lg:pb-12 h-full overflow-y-auto px-6 lg:px-8 text-neutral-900">
            <div className="max-w-4xl mx-auto py-6 lg:py-8 space-y-6 lg:space-y-12 animate-in fade-in slide-in-from-bottom-2 duration-700 ease-out">
              {isOffline && <StatusBanner type="offline" />}
              {hasError && <StatusBanner type="error" onRefresh={() => setHasError(false)} />}
 
              <WelcomeCard
                firstName="Sarah"
              />
 
              <DashboardSlider />
 
              <div className="space-y-6">
                <div className="px-1">
                  <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Quick Actions</h2>
                </div>
                <QuickActions />
              </div>

              <ContinueLearning course={activeCourse} />

              <CommunityFeed />
            </div>
          </main>

          <BottomTabBar />
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Dashboard;
