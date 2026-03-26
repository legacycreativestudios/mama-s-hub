import { useState, useRef, useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, PlayCircle, CheckCircle2, FileText, Download, Clock, X, ChevronRight, Search, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import TopBar from "@/components/dashboard/TopBar";
import { SidebarProvider } from "@/components/ui/sidebar";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import BottomTabBar from "@/components/dashboard/BottomTabBar";
import { motion, AnimatePresence } from "framer-motion";
import { courses } from "@/data/courses";

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'curriculum' | 'resources'>('curriculum');
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);

  const course = useMemo(() => 
    courses.find(c => c.id === id) || courses[0]
  , [id]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY || mainRef.current?.scrollTop || 0;
      setShowStickyBar(scrollPos > 450);
    };
    
    window.addEventListener('scroll', handleScroll);
    const mainEl = mainRef.current;
    if (mainEl) {
      mainEl.addEventListener('scroll', handleScroll);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (mainEl) {
        mainEl.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  return (
    <SidebarProvider>
      <div className="h-screen w-full flex bg-[#FAFAFA] overflow-hidden">
        <DashboardSidebar />

        <div className="flex-1 flex flex-col min-w-0 relative pb-16 lg:pb-0">
          {/* Unified Header */}
          <header className="shrink-0 z-[60] bg-white border-b border-slate-100">
            <div className="px-6 lg:px-12 py-4">
              <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
                <div className="flex items-center gap-4 min-w-0">
                  <button 
                    onClick={() => navigate("/learn")}
                    className="flex items-center gap-2 px-3 py-2 hover:bg-slate-50 rounded-lg transition-all group"
                  >
                    <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:text-slate-900 transition-transform group-hover:-translate-x-0.5" />
                    <span className="text-[11px] font-bold text-slate-500 group-hover:text-slate-900">Back to Library</span>
                  </button>
                  <div className="h-4 w-px bg-slate-100 mx-1 hidden sm:block" />
                  <div className="min-w-0">
                    <h1 className="text-sm lg:text-base font-black text-slate-900 tracking-tight truncate leading-tight">
                      {course.title}
                    </h1>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="hidden lg:block text-xs font-black text-brand-pink uppercase tracking-widest">Woddi Hub</span>
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-slate-50 rounded-lg transition-colors">
                      <Search className="w-4 h-4 text-slate-400" />
                    </button>
                    <button className="p-2 hover:bg-slate-50 rounded-lg transition-colors lg:hidden">
                      <Menu className="w-5 h-5 text-slate-400" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <main 
            ref={mainRef}
            className="flex-1 pb-[160px] lg:pb-32 overflow-y-auto bg-white custom-scrollbar scroll-smooth"
          >
            {/* Immersive Header Section */}
            <div className="relative min-h-[350px] flex items-center lg:min-h-[450px] overflow-hidden border-b border-slate-100">
              <div
                className="absolute inset-0 z-0"
                style={{
                  backgroundImage: "url('" + course.thumbnail + "')",
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <div className="absolute inset-0 bg-[#1C1D1F]/90 backdrop-blur-[1px]" />
              </div>

              <div className="relative z-10 w-full max-w-7xl mx-auto px-4 lg:px-8 py-10 lg:py-14">
                <div className="max-w-5xl animate-in fade-in slide-in-from-left-4 duration-1000">
                  <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                    <div className="space-y-4 max-w-3xl">
                      <button
                        onClick={() => navigate("/learn")}
                        className="flex items-center gap-2 text-white/50 hover:text-white transition-colors group"
                      >
                        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                        <span className="text-[11px] font-bold">Back to Library</span>
                      </button>

                      <div className="space-y-4">
                        <div className="flex items-center gap-2 text-[9px] font-bold text-brand-pink tracking-[0.2em] uppercase">
                          <span>{course.category}</span>
                        </div>

                        <h1 className="text-3xl lg:text-5xl font-black text-white leading-tight tracking-tight">
                          {course.title}
                        </h1>

                        <p className="text-sm text-white/60 max-w-2xl font-medium leading-relaxed italic">
                          "{course.subtitle}"
                        </p>

                        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-2">
                          {[
                            { icon: <Clock className="w-3.5 h-3.5" />, text: course.duration },
                            { icon: <FileText className="w-3.5 h-3.5" />, text: `${course.resources?.length || 0} Resources` },
                            { icon: <Download className="w-3.5 h-3.5" />, text: "Lifetime Access" },
                            { icon: <CheckCircle2 className="w-3.5 h-3.5" />, text: "Certificate" }
                          ].map((item, i) => (
                            <div key={i} className="flex items-center gap-2 text-[9px] font-black text-white/40 uppercase tracking-widest leading-none">
                              <span className="text-brand-pink/50">{item.icon}</span>
                              {item.text}
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 pt-4 border-t border-white/5">
                          <span className="text-[9px] font-black text-white/20 uppercase tracking-[0.2em] mr-1">Must-Haves:</span>
                          {course.requirements?.map((req, i) => (
                            <span key={i} className="px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.05] text-[9px] font-bold text-white/60 tracking-wider">
                              {req}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-6 text-[10px] font-bold tracking-wider text-white/60 pt-2">
                          <div className="flex items-center gap-1.5">
                            <span className="text-amber-400 font-black text-xs">{course.rating || 4.5}</span>
                            <div className="flex text-amber-400 text-[10px]">{"★★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}</div>
                            <span className="underline ml-1 cursor-pointer hover:text-white transition-colors">({course.reviewCount || 100})</span>
                          </div>
                          <span>{course.students || "1,000"} students</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col w-full lg:min-w-[340px] lg:w-auto lg:bg-white/[0.03] lg:backdrop-blur-2xl lg:p-7 p-0 lg:rounded-2xl lg:border border-white/10 lg:shadow-2xl relative overflow-hidden animate-in fade-in zoom-in duration-700">
                      <div className="hidden lg:block absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                      <div className="flex flex-col gap-6 lg:gap-0">
                        <div className="flex items-baseline gap-3">
                          <span className="text-4xl lg:text-4xl font-black text-white tracking-tight">{course.price || "₦25,000"}</span>
                          <span className="text-sm text-white/20 line-through font-bold">{course.originalPrice || "₦45,000"}</span>
                        </div>

                        <div className="flex items-center gap-3 lg:pb-8">
                          <span className="px-2 py-0.5 bg-brand-pink/10 border border-brand-pink/20 text-brand-pink text-[9px] font-black rounded uppercase tracking-widest leading-none">
                            {course.discount || "45% off"}
                          </span>
                        </div>

                        <div className="flex flex-row lg:flex-col gap-3 pt-6 lg:pt-0">
                          <button 
                            onClick={() => navigate(`/learn/${course.id}/lesson/${course.curriculum[0].lessons[0].id}`)}
                            className="flex-[1.4] relative group/btn overflow-hidden py-3.5 lg:py-4 rounded-xl bg-gradient-to-br from-brand-pink to-[#FF4D8D] text-white font-black text-[9px] lg:text-[11px] tracking-[0.1em] lg:tracking-[0.2em] uppercase hover:shadow-xl hover:shadow-brand-pink/30 transition-all duration-300 transform lg:hover:-translate-y-1 active:translate-y-0"
                          >
                            <span className="relative z-10">Enroll Now</span>
                            <div className="absolute inset-x-0 top-0 h-full w-full bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
                          </button>

                          <button className="flex-1 py-3.5 lg:py-4 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 font-black text-[9px] lg:text-[11px] tracking-[0.1em] lg:tracking-[0.2em] uppercase transition-all duration-300 hover:border-white/20">
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white">
              <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-20">
                <div className="max-w-4xl mx-auto space-y-20 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                  <div className="space-y-6">
                    <h3 className="text-xl font-black text-slate-900 tracking-tight uppercase tracking-widest text-[11px] text-slate-400">Description</h3>
                    <div className="group">
                      <div className={cn(
                        "text-sm text-slate-500 leading-relaxed font-medium transition-all duration-500 overflow-hidden relative",
                        !isDescriptionExpanded ? "max-h-[120px]" : "max-h-[1000px]"
                      )}>
                        <p className="max-w-4xl whitespace-pre-line">
                          {course.description}
                        </p>
                        {!isDescriptionExpanded && (
                          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white to-transparent pointer-events-none" />
                        )}
                      </div>
                      <button 
                        onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
                        className="mt-4 text-[11px] font-black text-brand-pink flex items-center gap-2 hover:gap-3 transition-all group/more uppercase tracking-widest"
                      >
                        {isDescriptionExpanded ? "Show less" : "Read full description"}
                        <ChevronRight className={cn("w-3.5 h-3.5 transition-transform", isDescriptionExpanded ? "-rotate-90" : "rotate-0")} />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-10">
                    <h3 className="text-2xl font-black text-slate-900 tracking-tight">What you'll learn</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-6">
                      {course.whatYouWillLearn?.map((item, i) => (
                        <div key={i} className="flex items-start gap-4">
                          <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" />
                          <p className="text-sm font-medium leading-relaxed text-slate-600">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-10">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-slate-100">
                      <div className="flex items-center gap-12">
                        {['curriculum', 'resources'].map((tab) => (
                          <button
                            key={tab}
                            onClick={() => setActiveTab(tab as any)}
                            className={cn(
                              "pb-6 text-2xl font-black tracking-tight transition-all relative",
                              activeTab === tab ? "text-slate-900" : "text-slate-300 hover:text-slate-500"
                            )}
                          >
                            {tab === 'curriculum' ? 'Course content' : 'Resources'}
                            {activeTab === tab && (
                              <motion.div
                                layoutId="activeTab"
                                className="absolute bottom-0 left-0 right-0 h-1 bg-brand-pink rounded-full"
                              />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="min-h-[400px]">
                      {activeTab === 'curriculum' ? (
                        <div className="space-y-4">
                          {course.curriculum.map((section, sidx) => (
                            <div key={sidx} className="border border-slate-100 rounded-xl overflow-hidden group">
                              <div className="p-6 bg-slate-50/50 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                  <PlayCircle className="w-5 h-5 text-slate-400" />
                                  <h4 className="text-base font-bold text-slate-900">{section.title}</h4>
                                </div>
                              </div>
                              <div className="divide-y divide-slate-50">
                                {section.lessons.map((lesson) => (
                                  <div 
                                    key={lesson.id} 
                                    onClick={() => navigate(`/learn/${course.id}/lesson/${lesson.id}`)}
                                    className="p-5 flex items-center justify-between group/item hover:bg-slate-50 transition-colors cursor-pointer"
                                  >
                                    <div className="flex items-center gap-4">
                                      {lesson.type === 'video' ? (
                                        <PlayCircle className="w-4 h-4 text-slate-300 group-hover/item:text-brand-pink" />
                                      ) : (
                                        <FileText className="w-4 h-4 text-slate-300 group-hover/item:text-brand-pink" />
                                      )}
                                      <span className="text-sm font-medium text-slate-500 group-hover/item:text-brand-pink">{lesson.title}</span>
                                    </div>
                                    <span className="text-[9px] font-bold text-slate-300 uppercase tracking-widest">{lesson.duration}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {course.resources?.map(resource => (
                            <button key={resource.id} className="p-6 rounded-xl bg-slate-50 hover:bg-white transition-all border border-slate-100 flex items-center gap-5 text-left">
                              <div className="w-12 h-12 rounded-lg bg-white shadow-sm flex items-center justify-center shrink-0">
                                <FileText className="w-6 h-6 text-brand-pink" />
                              </div>
                              <div className="flex-1">
                                <p className="text-sm font-black text-slate-900 leading-tight mb-1">{resource.title}</p>
                                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{resource.size}</p>
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </main>

          <AnimatePresence>
            {showStickyBar && (
              <motion.div 
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 100, opacity: 0 }}
                className={cn(
                  "fixed left-0 right-0 z-40 bg-white/80 backdrop-blur-2xl border-t border-slate-100 p-4 shadow-[0_-8px_30px_rgb(0,0,0,0.04)]",
                  "bottom-[64px] lg:bottom-0",
                  "lg:left-[280px]"
                )}
              >
                <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-4 lg:px-8">
                  <div className="hidden lg:flex items-center gap-4">
                    <img src={course.thumbnail} className="w-12 h-12 rounded-lg object-cover" />
                    <div>
                      <p className="text-sm font-black text-slate-900">{course.title}</p>
                      <p className="text-[10px] font-bold text-brand-pink uppercase tracking-widest">{course.price}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 w-full lg:w-auto">
                    <button 
                      onClick={() => navigate(`/learn/${id}/lesson/${course.curriculum[0].lessons[0].id}`)}
                      className="flex-1 lg:w-48 py-4 rounded-xl bg-brand-pink text-white font-black text-[11px] tracking-widest uppercase"
                    >
                      Enroll Now
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <BottomTabBar />
        </div>
      </div>
    </SidebarProvider>
  );
};

export default CourseDetail;
