import { ArrowRight, Play } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface InProgressSectionProps {
  courses: any[];
}

const InProgressSection = ({ courses }: InProgressSectionProps) => {
  const navigate = useNavigate();
  if (courses.length === 0) return null;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-6 duration-1000 ease-out">
      <div className="flex items-center justify-between px-2">
        <div className="space-y-0.5">
          <p className="text-[11px] font-bold text-slate-900 border-b-2 border-brand-pink/20 pb-0.5 inline-block">Active courses</p>
        </div>
      </div>

      <div className="space-y-3">
        {courses.map((course) => (
          <div 
            key={course.id} 
            onClick={() => navigate(`/learn/${course.id}/lesson/1`)}
            className="group flex items-center gap-4 p-3 bg-slate-50 border border-slate-100 rounded-xl hover:bg-white hover:border-slate-200 transition-all cursor-pointer"
          >
            {/* Minimal Thumbnail */}
            <div className="w-16 h-12 rounded-lg overflow-hidden shrink-0 bg-slate-200 border border-slate-100">
              <img 
                src={course.thumbnail} 
                alt={course.title}
                className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
              />
            </div>

            {/* Info & Progress */}
            <div className="flex-1 min-w-0 space-y-1.5">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-sm font-black text-slate-900 tracking-tight truncate leading-none">
                  {course.title}
                </h3>
                <span className="text-[10px] font-bold text-slate-400 shrink-0">{course.progress}%</span>
              </div>
              
              <div className="h-1 w-full bg-slate-200/50 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-brand-pink transition-all duration-1000 ease-out" 
                  style={{ width: `${course.progress}%` }} 
                />
              </div>
            </div>

            {/* Resume Call to Action */}
            <div className="px-3 shrink-0">
              <div className="w-8 h-8 rounded-full bg-white border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-brand-pink group-hover:border-brand-pink/20 transition-all">
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InProgressSection;
