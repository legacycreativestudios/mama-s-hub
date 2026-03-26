import { PlayCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";

interface CourseCardProps {
  course: {
    id: string;
    title: string;
    instructor: string;
    thumbnail: string;
    progress: number;
    category: string;
    duration?: string;
    description?: string;
    lessons?: number;
  };
}

const CourseCard = ({ course }: CourseCardProps) => {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate(`/learn/${course.id}`)}
      className="group cursor-pointer space-y-3 animate-in fade-in zoom-in-95 duration-700"
    >
      <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-slate-100/50 bg-slate-50 transition-all duration-500 group-hover:border-brand-pink/20">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        
        {/* Play Overlay */}
        <div className="absolute inset-0 bg-black/5 flex items-center justify-center group-hover:bg-black/20 transition-colors">
          <div className="w-10 h-10 rounded-full bg-white/95 flex items-center justify-center scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300">
            <PlayCircle className="w-5 h-5 text-brand-pink" />
          </div>
        </div>

        {/* Progress Integration */}
        {course.progress > 0 && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-100 opacity-60 group-hover:opacity-100 transition-opacity">
            <div 
              className="h-full bg-brand-pink" 
              style={{ width: `${course.progress}%` }} 
            />
          </div>
        )}
      </div>

      <div className="space-y-1 pt-0.5">
        <div className="flex items-center gap-2 text-[9px] font-bold tracking-wider text-slate-400">
          <span>{course.category}</span>
          {course.duration && (
            <>
              <div className="w-1 h-1 rounded-full bg-slate-200" />
              <span>{course.duration}</span>
            </>
          )}
        </div>
        <div className="space-y-1">
          <h3 className="text-base sm:text-lg font-black tracking-tight text-slate-900 group-hover:text-brand-pink transition-colors leading-tight line-clamp-2">
            {course.title}
          </h3>
          {course.description && (
            <p className="text-[11px] leading-relaxed text-slate-500 line-clamp-2 font-medium">
              {course.description}
            </p>
          )}
        </div>
        <p className="text-[9px] font-bold text-slate-300 tracking-wider pt-1">
          {course.instructor}
        </p>
      </div>
    </div>
  );
};

export default CourseCard;
