import { Button } from "@/components/ui/button";
import { PlayCircle, ArrowRight, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

interface Course {
  id: string;
  title: string;
  instructor: string;
  thumbnail: string;
  progress: number;
  nextLesson: string;
}

interface ContinueLearningProps {
  course?: Course;
}

const ContinueLearning = ({ course }: ContinueLearningProps) => {
  if (!course) {
    return (
      <div className="bg-white rounded-2xl p-5 border border-border shadow-sm flex items-center gap-4">
        <div className="w-[60px] h-[60px] bg-pink-50 rounded-xl flex items-center justify-center shrink-0">
          <BookOpen className="w-8 h-8 text-brand-pink/40" />
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-bold text-foreground">Start your learning journey</h3>
          <p className="text-[11px] text-muted-foreground mb-2">Explore our curated courses for mothers.</p>
          <Button variant="outline" size="sm" className="h-[32px] px-3 border-brand-pink text-brand-pink hover:bg-pink-50 rounded-lg text-[11px]">
            Browse courses
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center px-1">
        <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Continue Learning</h2>
        <span className="text-[10px] font-black uppercase tracking-widest text-brand-pink border-b border-brand-pink/20 pb-0.5 cursor-pointer hover:border-brand-pink transition-all flex items-center gap-1 group">
          See all <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>

      <div className="p-3.5 sm:p-5 rounded-3xl border border-transparent flex flex-row gap-4 sm:gap-6 group active:scale-[0.99] transition-all duration-300 cursor-pointer hover:bg-white hover:border-slate-100/50">
        <div className="relative w-[100px] h-[70px] sm:w-[120px] sm:h-[80px] rounded-2xl overflow-hidden shrink-0 border border-slate-100">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/5 flex items-center justify-center group-hover:bg-black/10 transition-colors">
            <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-white/95 flex items-center justify-center scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 shadow-xl">
              <PlayCircle className="w-5 h-5 sm:w-8 sm:h-8 text-brand-pink" />
            </div>
          </div>
        </div>
 
        <div className="flex-1 flex flex-col sm:flex-row sm:items-center min-w-0">
          <div className="flex-1 min-w-0">
            <h3 className="text-sm sm:text-base font-black tracking-tight text-slate-900 group-hover:text-brand-pink transition-colors truncate">
              {course.title}
            </h3>
            <p className="text-[10px] sm:text-xs font-semibold text-slate-400 mt-0.5">{course.instructor}</p>
            
            <div className="mt-2.5 sm:mt-3 space-y-1.5">
              <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-brand-pink rounded-full transition-all duration-1000 ease-[cubic-bezier(0.34,1.56,0.64,1)] relative" 
                  style={{ width: `${course.progress}%` }} 
                />
              </div>
              <div className="flex justify-between items-center px-0.5">
                <span className="text-[9px] font-black uppercase tracking-[0.05em] text-brand-pink truncate max-w-[120px]">
                  Next: {course.nextLesson}
                </span>
                <span className="text-[10px] font-black text-slate-300 ml-2">{course.progress}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContinueLearning;
