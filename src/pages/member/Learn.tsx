import { useState, useMemo } from "react";
import { Search, Menu, LayoutGrid, List } from "lucide-react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import BottomTabBar from "@/components/dashboard/BottomTabBar";
import CategoryFilters from "@/components/learn/CategoryFilters";
import CourseCard from "../../components/learn/CourseCard";
import LearningStats from "@/components/learn/LearningStats";
import InProgressSection from "@/components/learn/InProgressSection";
import { courses } from "@/data/courses";
import { cn } from "@/lib/utils";

const Learn = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewType, setViewType] = useState<'grid' | 'list'>('grid');

  const categories = ["All", "Prenatal", "Newborn", "Postnatal", "Nutrition", "Wellness"];

  // Logic for different sections
  const ongoingCourses = useMemo(() => 
    courses.filter(c => c.progress > 0 && c.progress < 100)
  , []);

  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      const matchesCategory = activeCategory === "All" || course.category === activeCategory;
      const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <SidebarProvider>
      <div className="h-screen w-full flex bg-white overflow-hidden font-sans selection:bg-brand-pink/10 selection:text-brand-pink">
        <DashboardSidebar />

        <div className="flex-1 flex flex-col min-w-0 bg-white pb-16 lg:pb-0 relative overflow-hidden">
          {/* Unified Header */}
          <header className="shrink-0 z-[60] bg-white border-b border-slate-50">
            <div className="px-6 lg:px-12 py-5">
              <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-brand-pink/5 flex items-center justify-center shrink-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-pink animate-pulse" />
                  </div>
                  <h1 className="text-sm lg:text-base font-black text-slate-900 tracking-[0.2em] truncate leading-tight uppercase italic">
                    Knowledge Hub
                  </h1>
                </div>

                <div className="flex items-center gap-6">
                  <div className="hidden lg:flex items-center gap-3 px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl">
                    <Search className="w-3.5 h-3.5 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="Search courses..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="bg-transparent border-none text-[11px] font-bold text-slate-900 focus:ring-0 focus:outline-none placeholder:text-slate-300 w-40"
                    />
                  </div>
                  <button className="p-2 hover:bg-slate-50 rounded-lg transition-colors lg:hidden">
                    <Menu className="w-5 h-5 text-slate-400" />
                  </button>
                  <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200" />
                </div>
              </div>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto custom-scrollbar bg-white scroll-smooth pb-24">
            <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 lg:py-10 space-y-12 lg:space-y-20">
              
              {/* Personal Dashboard Section */}
              {activeCategory === "All" && searchQuery === "" && (
                <div className="space-y-12 lg:space-y-16">
                  {/* Stats Row */}
                  <div className="space-y-6">
                    <div className="space-y-0.5">
                      <p className="text-[11px] font-bold text-slate-900">Real-time metrics</p>
                    </div>
                    <LearningStats />
                  </div>

                  {/* Active Courses List */}
                  {ongoingCourses.length > 0 && (
                    <InProgressSection courses={ongoingCourses} />
                  )}
                </div>
              )}

              {/* Discovery Engine (Library) */}
              <div className="space-y-10 pt-6 border-t border-slate-50">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <div className="space-y-0.5">
                    <p className="text-[11px] font-bold text-slate-900">Masterclass collection</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <CategoryFilters 
                      categories={categories} 
                      activeCategory={activeCategory} 
                      onSelect={setActiveCategory} 
                    />
                    <div className="h-6 w-px bg-slate-100 hidden sm:block" />
                    <div className="flex items-center p-1 bg-slate-50 border border-slate-100 rounded-lg">
                      <button 
                        onClick={() => setViewType('grid')}
                        className={cn("p-1 rounded-md transition-all", viewType === 'grid' ? "bg-white border-slate-200 text-slate-900" : "text-slate-400 hover:text-slate-600")}
                      >
                        <LayoutGrid className="w-3 h-3" />
                      </button>
                      <button 
                        onClick={() => setViewType('list')}
                        className={cn("p-1 rounded-md transition-all", viewType === 'list' ? "bg-white border-slate-200 text-slate-900" : "text-slate-400 hover:text-slate-600")}
                      >
                        <List className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Grid Results */}
                {filteredCourses.length > 0 ? (
                  <div className={cn(
                    "grid gap-x-6 gap-y-10 lg:gap-x-8 lg:gap-y-14",
                    viewType === 'grid' ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4" : "grid-cols-1"
                  )}>
                    {filteredCourses.map((course) => (
                      <CourseCard key={course.id} course={course as any} />
                    ))}
                  </div>
                ) : (
                  <div className="py-24 text-center space-y-4 bg-slate-50/50 rounded-[2rem] border border-dashed border-slate-100">
                    <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center mx-auto mb-4">
                      <Search className="w-5 h-5 text-slate-200" />
                    </div>
                    <p className="text-[10px] font-black tracking-[0.2em] text-slate-300 uppercase italic">No matches for "{searchQuery}"</p>
                  </div>
                )}
              </div>
            </div>
          </main>

          <BottomTabBar />
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Learn;
