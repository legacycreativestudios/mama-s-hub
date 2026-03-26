import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

interface KPICardProps {
  value: string | number;
  label: string;
  trend?: string;
  loading?: boolean;
  hasBadge?: boolean;
  progress?: number; // for Goals card
  onClick?: () => void;
}

const KPICard = ({
  value,
  label,
  trend,
  loading,
  hasBadge,
  progress,
  onClick,
}: KPICardProps) => {
  if (loading) {
    return <Skeleton className="h-20 w-full rounded-xl bg-slate-100/50" />;
  }

  return (
    <div 
      onClick={onClick}
      className="w-full py-2 flex flex-col gap-1 cursor-pointer transition-all duration-300 group"
    >
      <div className="flex items-center gap-2">
        <span className="text-3xl md:text-4xl font-black tracking-tighter text-slate-900 group-hover:text-brand-pink transition-colors leading-none">
          {value}
        </span>
        {hasBadge && (
          <span className="w-2 h-2 bg-brand-pink rounded-full grow-0 shrink-0" />
        )}
        {progress !== undefined && (
          <div className="w-7 h-7 relative group-hover:scale-110 transition-transform duration-300 ml-1">
            <svg className="w-full h-full -rotate-90">
              <circle
                cx="14"
                cy="14"
                r="12"
                fill="transparent"
                stroke="currentColor"
                strokeWidth="2.5"
                className="text-slate-100"
              />
              <circle
                cx="14"
                cy="14"
                r="12"
                fill="transparent"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeDasharray={2 * Math.PI * 12}
                strokeDashoffset={2 * Math.PI * 12 * (1 - progress / 100)}
                className="text-brand-pink/20 group-hover:text-brand-pink transition-all duration-500"
                strokeLinecap="round"
              />
            </svg>
          </div>
        )}
      </div>
      
      <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 group-hover:text-brand-pink/60 transition-colors truncate">
        {label}
      </p>
    </div>
  );
};

export default KPICard;
