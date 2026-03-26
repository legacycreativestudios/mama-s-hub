import { ArrowRight, Play } from "lucide-react";

interface ContinueLearningBannerProps {
  course: {
    title: string;
    instructor: string;
    progress: number;
    thumbnail: string;
  };
}

const ContinueLearningBanner = ({ course }: ContinueLearningBannerProps) => {
  return (
    <div className="group relative bg-slate-900 rounded-2xl overflow-hidden cursor-pointer animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out border border-slate-800">
      <div className="flex flex-row items-stretch h-32 sm:h-36">
        {/* Compact Thumbnail */}
        <div className="w-24 sm:w-40 relative overflow-hidden shrink-0 border-r border-white/5">
          <img 
            src={course.thumbnail} 
            alt={course.title}
            className="absolute inset-0 w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-brand-pink/10 mix-blend-overlay" />
        </div>

        {/* Content Section */}
        <div className="flex-1 flex flex-col justify-center p-6 sm:p-8 relative min-w-0">
          <div className="flex items-center justify-between gap-4 mb-2">
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-pink animate-pulse" />
                <p className="text-[10px] font-bold text-white/40">Active Masterclass</p>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight truncate leading-tight transition-transform group-hover:translate-x-1 duration-500">
                {course.title}
              </h2>
            </div>

            <div className="hidden sm:flex items-center gap-3 shrink-0">
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-bold text-white/20">Progress</span>
                <span className="text-sm font-black text-white tracking-tight">{course.progress}%</span>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mt-2">
            <div 
              className="h-full bg-brand-pink transition-all duration-1000 ease-[cubic-bezier(0.34,1.56,0.64,1)]" 
              style={{ width: `${course.progress}%` }} 
            />
          </div>
          
          <div className="flex items-center justify-between mt-4">
            <p className="text-[10px] font-bold text-white/30 truncate">{course.instructor}</p>
            <div className="flex items-center gap-2 text-[10px] font-bold text-white group-hover:text-brand-pink transition-colors">
              Resume now <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContinueLearningBanner;
