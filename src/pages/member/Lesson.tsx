import { useState, useMemo, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ChevronRight,
  PlayCircle,
  CheckCircle2,
  FileText,
  Download,
  MessageSquare,
  ChevronLeft,
  X,
  Menu,
  BookOpen,
  Sparkles,
  Trophy,
  Share2,
  Home
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SidebarProvider } from "@/components/ui/sidebar";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import BottomTabBar from "@/components/dashboard/BottomTabBar";
import { motion, AnimatePresence } from "framer-motion";
import { courses } from "@/data/courses";

const Lesson = () => {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<string>('Lesson');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showCongrats, setShowCongrats] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  // Find current course and lesson dynamically
  const course = useMemo(() =>
    courses.find(c => c.id === courseId) || courses[0]
    , [courseId]);

  const currentLesson = useMemo(() => {
    let found = null;
    course.curriculum.forEach(module => {
      const lesson = module.lessons.find(l => l.id === lessonId);
      if (lesson) found = { ...lesson, moduleTitle: module.title };
    });
    return (found || course.curriculum[0].lessons[0]) as any;
  }, [course, lessonId]);

  // Handle dynamic tabs and default state
  const tabs = useMemo(() => {
    const baseTabs = ['Lesson', 'Curriculum', 'Resources', 'Discussion'];
    return baseTabs;
  }, []);

  // Set default tab when lesson changes
  useEffect(() => {
    setActiveTab('Lesson');
  }, [currentLesson.id]);

  // Flattened lessons for navigation
  const allLessons = useMemo(() =>
    course.curriculum.flatMap(m => m.lessons)
    , [course]);

  const currentIdx = allLessons.findIndex(l => l.id === currentLesson.id);
  const nextLesson = allLessons[currentIdx + 1];
  const prevLesson = allLessons[currentIdx - 1];
  const handleNext = () => {
    if (nextLesson) {
      navigate(`/learn/${courseId}/lesson/${nextLesson.id}`);
    } else {
      setShowCongrats(true);
      setShowConfetti(true);
      setIsSidebarOpen(false);
      // Auto-hide confetti after 8 seconds for more impact
      setTimeout(() => setShowConfetti(false), 8000);
    }
  };

  const handlePrevious = () => {
    if (prevLesson) navigate(`/learn/${courseId}/lesson/${prevLesson.id}`);
  };

  const CurriculumContent = () => (
    <div className="space-y-10 py-2 animate-in fade-in duration-700">
      {course.curriculum.map((module, midx) => (
        <div key={midx} className="space-y-6">
          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-3 px-2">
            <span className="shrink-0">{String(midx + 1).padStart(2, '0')}</span>
            <span className="h-px bg-slate-100 flex-1" />
            <span className="shrink-0">{module.title}</span>
          </h4>
          <div className="space-y-2">
            {module.lessons.map((lesson, lidx) => (
              <button
                key={lidx}
                onClick={() => navigate(`/learn/${courseId}/lesson/${lesson.id}`)}
                className={cn(
                  "w-full flex items-start gap-4 p-3.5 rounded-xl transition-all text-left",
                  lesson.id === currentLesson.id ? "bg-slate-50 border border-slate-100" : "hover:bg-slate-50/50"
                )}
              >
                <div className="shrink-0 mt-0.5">
                  {lesson.completed ? (
                    <CheckCircle2 className="w-4 h-4 text-success" />
                  ) : lesson.type === 'video' ? (
                    <PlayCircle className={cn(
                      "w-4 h-4",
                      lesson.id === currentLesson.id ? "text-brand-pink" : "text-slate-300"
                    )} />
                  ) : (
                    <FileText className={cn(
                      "w-4 h-4",
                      lesson.id === currentLesson.id ? "text-brand-pink" : "text-slate-300"
                    )} />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={cn(
                    "text-xs font-black leading-tight mb-1 line-clamp-2",
                    lesson.id === currentLesson.id ? "text-slate-900" : "text-slate-500"
                  )}>
                    {lesson.title}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-[8px] font-bold text-slate-400 tracking-widest uppercase">{lesson.duration}</span>
                    <span className="text-[8px] font-black text-slate-300 uppercase tracking-widest">•</span>
                    <span className="text-[8px] font-black text-slate-300 uppercase tracking-widest">{lesson.type}</span>
                    {lesson.id === currentLesson.id && (
                      <span className="px-1 py-0.5 bg-brand-pink/10 text-brand-pink text-[7px] font-black rounded tracking-widest uppercase ml-auto">Active</span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  const VideoPlayer = ({ isMobile = false }) => (
    <div className={cn(
      "bg-[#0A0B0C] relative group cursor-pointer w-full max-w-5xl mx-auto overflow-hidden shadow-2xl shadow-black/20",
      isMobile ? "h-[240px] lg:hidden" : "h-[380px] hidden lg:block"
    )}>
      <div className="absolute inset-0 flex items-center justify-center">
        <PlayCircle className="w-16 h-16 text-white/20 group-hover:text-brand-pink/80 group-hover:scale-110 transition-all duration-500 ease-out" />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-4 lg:p-8 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="h-1 w-full bg-white/20 rounded-full overflow-hidden">
          <div className="h-full bg-brand-pink w-[35%]" />
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-pink animate-pulse" />
              <span className="text-[10px] font-black text-white uppercase tracking-widest leading-none">06:45 / {currentLesson.duration || "18:20"}</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-white/60 hover:text-white transition-colors">
              <MessageSquare className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <SidebarProvider>
      <div className="h-screen w-full flex bg-white font-sans selection:bg-brand-pink/10 selection:text-brand-pink overflow-hidden">
        <DashboardSidebar />

        <div className="flex-1 flex flex-col min-w-0 relative overflow-hidden pb-16 lg:pb-0">
          <main className="flex-1 flex overflow-hidden relative min-h-0">
            {/* Main Learning Column */}
            <div className="flex-1 flex flex-col min-w-0 bg-white relative border-r border-slate-50 overflow-hidden">

              {/* Zone 1: Sticky Top Section */}
              <div className="shrink-0 z-[60] bg-white border-b border-slate-100">
                {/* Unified Header */}
                <div className="px-6 lg:px-12 py-4">
                  <div className="max-w-5xl mx-auto flex items-center justify-between gap-6">
                    <div className="flex items-center gap-4 min-w-0">
                      <button
                        onClick={() => navigate(`/learn/${courseId}`)}
                        className="flex items-center gap-2 px-3 py-2 hover:bg-slate-50 rounded-lg transition-all group"
                      >
                        <ArrowLeft className="w-4 h-4 text-slate-400 group-hover:text-slate-900 transition-transform group-hover:-translate-x-0.5" />
                        <span className="text-[11px] font-bold text-slate-500 group-hover:text-slate-900">Back to Course</span>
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
                      <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 hover:border-brand-pink/40 hover:bg-brand-pink/5 transition-all group"
                      >
                        <Menu className="w-4 h-4 text-slate-400 group-hover:text-brand-pink" />
                        <span className="text-[10px] font-black text-slate-600 group-hover:text-brand-pink uppercase tracking-widest">Outline</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Mobile Sticky Media */}
                <div className="lg:hidden">
                  {currentLesson.type === 'video' ? (
                    <VideoPlayer isMobile={true} />
                  ) : (
                    <div className="h-[200px] bg-slate-50 border-b border-slate-100 flex flex-col items-center justify-center p-8 text-center space-y-4">
                      <div className="w-12 h-12 rounded-2xl bg-white shadow-sm flex items-center justify-center">
                        <BookOpen className="w-6 h-6 text-brand-pink" />
                      </div>
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] leading-none">Reading Lesson</span>
                      <h3 className="text-sm font-black text-slate-900 leading-tight">{currentLesson.title}</h3>
                    </div>
                  )}
                </div>

                {/* Tab Navigation */}
                <div className="bg-white border-t border-slate-100">
                  <div className="max-w-5xl mx-auto px-6 lg:px-12">
                    <div className="flex items-center gap-8 lg:gap-12 overflow-x-auto no-scrollbar">
                      {tabs.map((tab) => (
                        <button
                          key={tab}
                          onClick={() => setActiveTab(tab)}
                          className={cn(
                            "py-4 lg:py-5 text-[10px] lg:text-xs font-black tracking-widest uppercase relative transition-colors whitespace-nowrap",
                            activeTab === tab ? "text-slate-900" : "text-slate-300 hover:text-slate-500"
                          )}
                        >
                          {tab}
                          {activeTab === tab && (
                            <motion.div
                              layoutId="activeLessonTab"
                              className="absolute bottom-0 left-0 right-0 h-1 bg-brand-pink rounded-full"
                            />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Zone 2: Scrollable Middle Content */}
              <div className="flex-1 overflow-y-auto custom-scrollbar scroll-smooth min-h-0 bg-white">

                {/* Desktop Non-Sticky Media */}
                <div className="hidden lg:block">
                  {currentLesson.type === 'video' ? (
                    <div className="lg:pt-0">
                      <VideoPlayer isMobile={false} />
                    </div>
                  ) : (
                    <div className="max-w-5xl mx-auto px-12 py-16 bg-slate-50/30 border-b border-slate-50 flex items-center justify-between gap-12">
                      <div className="space-y-6 max-w-2xl">
                        <div className="inline-flex items-center gap-3 px-3 py-1 rounded-full bg-white border border-slate-100 shadow-sm">
                          <BookOpen className="w-3 h-3 text-brand-pink" />
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Tutorial Guide</span>
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                          {currentLesson.title}
                        </h2>
                        <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                          <span>{currentLesson.duration} reading time</span>
                          <span>•</span>
                          <span>{(currentLesson as any).moduleTitle}</span>
                        </div>
                      </div>
                      <div className="hidden xl:flex w-40 h-40 rounded-3xl bg-white border-2 border-slate-100 items-center justify-center shrink-0">
                        <div className="w-20 h-20 rounded-2xl bg-brand-pink/5 flex items-center justify-center">
                          <FileText className="w-10 h-10 text-brand-pink/30" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="max-w-5xl mx-auto px-6 lg:px-12 py-8 lg:py-12 pb-24">
                  <div className="min-h-[300px] animate-in fade-in duration-500">
                    {activeTab === 'Lesson' && (
                      <div className="space-y-12 max-w-3xl">
                        {/* Progress Bar (Always show at top of Lesson tab) */}
                        <div className="space-y-4">
                          <div className="flex items-center justify-between gap-4">
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Lesson progress</span>
                            <span className="text-[10px] font-black text-brand-pink tracking-widest">{course.progress}% complete</span>
                          </div>
                          <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${course.progress}%` }}
                              transition={{ duration: 1, ease: "easeOut" }}
                              className="h-full bg-brand-pink"
                            />
                          </div>
                        </div>

                        {/* Article Content (if reading material exists) */}
                        {(currentLesson.type === 'reading' || currentLesson.content) && (
                          <div className="prose prose-slate max-w-none">
                            <div className="p-6 lg:p-10 bg-slate-50 border border-slate-100 rounded-2xl mb-12">
                              <p className="text-base lg:text-lg text-slate-600 leading-relaxed font-medium italic">
                                {currentLesson.description}
                              </p>
                            </div>
                            <div className="space-y-8 text-slate-800 text-lg leading-relaxed font-serif">
                              {currentLesson.content?.split('\n\n').map((para: string, i: number) => {
                                if (para.startsWith('### ')) {
                                  return (
                                    <h3 key={i} className="text-xl lg:text-2xl font-black text-slate-900 border-l-4 border-brand-pink/20 pl-6 mt-12 mb-6 font-sans lowercase tracking-tight">
                                      {para.replace('### ', '')}
                                    </h3>
                                  );
                                }
                                const parts = para.split(/(\*\*.*?\*\*)/g);
                                return (
                                  <p key={i} className="animate-in fade-in slide-in-from-bottom-1 duration-700">
                                    {parts.map((p, j) => {
                                      if (p.startsWith('**') && p.endsWith('**')) {
                                        return <strong key={j} className="text-slate-900 font-black font-sans text-base lg:text-lg uppercase tracking-wider">{p.slice(2, -2)}</strong>;
                                      }
                                      return p;
                                    })}
                                  </p>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {/* Video Metadata / Overview (if it's a video lesson) */}
                        {currentLesson.type === 'video' && (
                          <div className="space-y-8 pt-8 border-t border-slate-50">
                            <div>
                              <h2 className="text-2xl lg:text-3xl font-black text-slate-900 tracking-tight mb-4 lowercase">
                                {currentLesson.title}
                              </h2>
                              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-100 mb-6">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Module</span>
                                <span className="text-[10px] font-bold text-slate-600">{(currentLesson as any).moduleTitle}</span>
                              </div>
                              <p className="text-base text-slate-500 leading-relaxed font-medium">
                                {currentLesson.description}
                              </p>
                            </div>
                          </div>
                        )}
                        {/* Learning goals (Part of Lesson tab) */}
                        <div className="pt-8 border-t border-slate-50 space-y-6">
                          <h4 className="text-[11px] font-black text-slate-900 tracking-widest leading-none uppercase">Learning goals</h4>
                          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {[
                              "Master core concepts and foundational knowledge",
                              "Identify key evidence-based strategies",
                              "Develop personalized action plan",
                              "Understand practical applications in real-world scenarios"
                            ].map((obj, i) => (
                              <li key={i} className="flex items-start gap-4">
                                <span className="w-1.5 h-1.5 rounded-full bg-brand-pink/30 mt-1.5 shrink-0" />
                                <span className="text-xs font-bold text-slate-600 leading-tight">{obj}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    {activeTab === 'Curriculum' && (
                      <div className="max-w-3xl">
                        <CurriculumContent />
                      </div>
                    )}

                    {activeTab === 'Discussion' && (
                      <div className="flex flex-col items-center justify-center min-h-[400px] text-center space-y-6 mx-auto animate-in fade-in duration-700">
                        <div className="w-16 h-16 rounded-3xl bg-slate-50 flex items-center justify-center border border-slate-100 italic font-black text-brand-pink text-2xl">?</div>
                        <div className="space-y-4">
                          <h3 className="text-xl font-black text-slate-900 tracking-tight text-center">Lesson discussion</h3>
                          <p className="text-sm text-slate-500 leading-relaxed font-medium text-center max-w-sm">Join the community and ask questions about "{currentLesson.title}". Our mentors are here to help.</p>
                        </div>
                        <button className="w-full max-w-xs py-4 rounded-xl bg-slate-900 text-white text-[10px] font-black tracking-widest hover:bg-brand-pink transition-all uppercase tracking-[0.2em]">Start a discussion</button>
                      </div>
                    )}

                    {activeTab === 'Resources' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl animate-in fade-in duration-700">
                        {currentLesson.resources?.map((res, i) => (
                          <div key={i} className="flex items-center justify-between p-6 bg-slate-50 border border-slate-100 hover:border-brand-pink/20 transition-all group">
                            <div className="flex items-center gap-4">
                              <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shrink-0">
                                <FileText className="w-5 h-5 text-brand-pink" />
                              </div>
                              <div>
                                <h5 className="text-sm font-black text-slate-900 leading-tight mb-1 group-hover:text-brand-pink transition-colors">{res.title}</h5>
                                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{res.size}</p>
                              </div>
                            </div>
                            <button className="p-2 hover:bg-white rounded-lg transition-colors"><Download className="w-4 h-4 text-slate-400 hover:text-slate-900" /></button>
                          </div>
                        )) || (
                            <div className="col-span-full py-20 text-center space-y-4">
                              <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mx-auto">
                                <FileText className="w-6 h-6 text-slate-300" />
                              </div>
                              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">No resources for this lesson</p>
                            </div>
                          )}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Zone 3: Fixed Bottom Navigation */}
              <div className="shrink-0 bg-white border-t border-slate-100 p-4 lg:px-12 flex items-center justify-between gap-4 relative z-[70] lg:pb-6">
                <button
                  onClick={handlePrevious}
                  disabled={!prevLesson}
                  className={cn(
                    "flex items-center gap-2 lg:gap-3 px-4 lg:px-6 py-3.5 lg:py-4 rounded-xl border border-slate-100 text-slate-400 transition-all group",
                    !prevLesson ? "opacity-30 cursor-not-allowed" : "hover:text-slate-900 hover:bg-slate-50"
                  )}
                >
                  <ChevronLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                  <span className="text-[9px] font-black tracking-widest uppercase">Previous</span>
                </button>
                <button
                  onClick={handleNext}
                  className={cn(
                    "flex-1 lg:flex-none flex items-center justify-center gap-2 lg:gap-3 px-6 lg:px-10 py-3.5 lg:py-4 rounded-xl transition-all group border",
                    "bg-slate-900 text-white hover:bg-brand-pink border-slate-900 hover:border-brand-pink"
                  )}
                >
                  <span className="text-[9px] font-black tracking-widest uppercase">
                    {nextLesson ? "Next lesson" : "Finish course"}
                  </span>
                  {nextLesson ? (
                    <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  ) : (
                    <Trophy className="w-3.5 h-3.5 text-brand-pink group-hover:text-white transition-colors" />
                  )}
                </button>
              </div>
            </div>

            {/* Course Completion Celebration */}
            <AlertDialog open={showCongrats} onOpenChange={setShowCongrats}>
              <AlertDialogContent className="max-w-[calc(100vw-32px)] sm:max-w-3xl p-0 overflow-visible border-none bg-transparent shadow-none">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0, y: 30 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  className="bg-white rounded-[2.5rem] overflow-hidden shadow-[0_32px_128px_-16px_rgba(0,0,0,0.15)] relative flex flex-col md:flex-row min-h-[400px] border border-slate-100"
                >
                  {/* Close Button */}
                  <button 
                    onClick={() => setShowCongrats(false)}
                    className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-50 transition-colors z-[120] group"
                  >
                    <X className="w-5 h-5 text-slate-300 group-hover:text-slate-900" />
                  </button>

                  {/* Visual Zone (Left) - Now Light/White */}
                  <div className="w-full md:w-2/5 bg-slate-50/50 flex flex-col items-center justify-center p-8 relative overflow-hidden shrink-0 border-r border-slate-50">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,46,144,0.05)_0%,transparent_100%)]" />
                    
                    <motion.div
                      initial={{ scale: 0.5, rotate: -20, opacity: 0 }}
                      animate={{ scale: 1, rotate: 0, opacity: 1 }}
                      transition={{ type: "spring", damping: 15, stiffness: 100, delay: 0.2 }}
                      className="relative z-10"
                    >
                      <div className="w-32 h-32 rounded-[2.5rem] bg-white flex items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.08)] relative border border-slate-50">
                        <Trophy className="w-16 h-16 text-brand-pink" />
                        <motion.div
                          animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                          transition={{ duration: 4, repeat: Infinity }}
                          className="absolute -top-3 -right-3"
                        >
                          <Sparkles className="w-8 h-8 text-yellow-400" />
                        </motion.div>
                      </div>
                    </motion.div>

                    <div className="mt-8 text-center relative z-10">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-100 shadow-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-pink animate-pulse" />
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">Course Mastery</span>
                      </div>
                    </div>
                  </div>

                  {/* Content Zone (Right) */}
                  <div className="flex-1 p-8 lg:p-14 flex flex-col justify-center relative bg-white">
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <span className="text-[10px] font-black text-brand-pink uppercase tracking-[0.3em] block italic">Achievement unlocked</span>
                        <AlertDialogTitle className="text-4xl lg:text-5xl font-black text-slate-900 tracking-tighter leading-[0.9] lowercase italic py-1">
                          congratulations!
                        </AlertDialogTitle>
                      </div>

                      <div className="max-w-md">
                        <AlertDialogDescription className="text-base lg:text-lg text-slate-500 font-medium leading-relaxed">
                          You've successfully mastered <span className="text-slate-900 font-black">"{course.title}"</span>. This marks a significant milestone in your learning journey with Woddi.
                        </AlertDialogDescription>
                      </div>

                      <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <button
                          onClick={() => navigate('/learn')}
                          className="flex items-center justify-center gap-3 px-8 py-5 rounded-[1.25rem] bg-slate-900 text-white text-[11px] font-black uppercase tracking-[0.2rem] hover:bg-brand-pink transition-all shadow-lg hover:shadow-brand-pink/25 hover:-translate-y-1"
                        >
                          <Home className="w-4 h-4" />
                          Dashboard
                        </button>
                        <button
                          className="flex items-center justify-center gap-3 px-8 py-5 rounded-[1.25rem] border-2 border-slate-100 bg-white text-slate-900 text-[11px] font-black uppercase tracking-[0.2rem] hover:border-brand-pink/20 hover:text-brand-pink transition-all group"
                        >
                          <Share2 className="w-4 h-4 transition-transform group-hover:scale-110" />
                          Share
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AlertDialogContent>
            </AlertDialog>

            {/* Confetti Effect */}
            <AnimatePresence>
              {showConfetti && (
                <div className="fixed inset-0 z-[130] pointer-events-none overflow-hidden">
                  {[...Array(120)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{
                        top: '100%',
                        left: `${40 + Math.random() * 20}%`, // Burst from center bottom
                        rotate: 0,
                        scale: Math.random() * 0.4 + 0.4,
                        opacity: 1
                      }}
                      animate={{
                        top: '-20%',
                        left: `${Math.random() * 100}%`, // Spread out wide
                        rotate: 720 * (Math.random() > 0.5 ? 1 : -1),
                        opacity: [1, 1, 0]
                      }}
                      transition={{
                        duration: Math.random() * 2.5 + 1.5,
                        ease: [0.23, 1, 0.32, 1], // Strong burst feel
                        delay: Math.random() * 2
                      }}
                      className={cn(
                        "absolute w-2 h-4 rounded-full",
                        ["bg-brand-pink", "bg-yellow-400", "bg-blue-400", "bg-purple-400", "bg-slate-900"][Math.floor(Math.random() * 5)]
                      )}
                    />
                  ))}
                </div>
              )}
            </AnimatePresence>

            {/* Zone 4: Desktop Sidebar */}
            <AnimatePresence>
              {isSidebarOpen && (
                <motion.aside
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 400, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ type: "spring", damping: 25, stiffness: 200 }}
                  className="hidden lg:flex flex-col bg-white border-l border-slate-100 shadow-[-20px_0_50px_rgba(0,0,0,0.02)] h-full relative z-[80] overflow-hidden"
                >
                  <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between shrink-0">
                    <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest">Course content</h3>
                    <button
                      onClick={() => setIsSidebarOpen(false)}
                      className="p-2 hover:bg-slate-50 rounded-lg transition-colors group"
                      title="Close curriculum"
                    >
                      <X className="w-4 h-4 text-slate-400 group-hover:text-slate-900" />
                    </button>
                  </div>
                  <div className="flex-1 overflow-y-auto custom-scrollbar p-8">
                    <CurriculumContent />
                  </div>
                </motion.aside>
              )}
            </AnimatePresence>
          </main>

          <BottomTabBar />
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Lesson;
