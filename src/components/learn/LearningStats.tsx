import { Trophy, BookOpen, Sparkles, Clock } from "lucide-react";

interface StatItemProps {
  icon: any;
  label: string;
  value: string | number;
  color: string;
}

const StatItem = ({ icon: Icon, label, value, color }: StatItemProps) => (
  <div className="flex flex-col gap-1.5 p-4 bg-white border border-slate-100 rounded-xl">
    <div className={`w-7 h-7 rounded-lg bg-slate-50 flex items-center justify-center ${color} shrink-0`}>
      <Icon className="w-3.5 h-3.5" />
    </div>
    <div className="space-y-0">
      <p className="text-[10px] font-bold text-slate-400 leading-none mb-1">{label}</p>
      <h3 className="text-lg font-black text-slate-900 leading-none tracking-tighter">{value}</h3>
    </div>
  </div>
);

const LearningStats = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
      <StatItem 
        icon={BookOpen} 
        label="Started" 
        value="12" 
        color="text-blue-500" 
      />
      <StatItem 
        icon={Trophy} 
        label="Completed" 
        value="08" 
        color="text-brand-pink" 
      />
      <StatItem 
        icon={Clock} 
        label="Minutes" 
        value="420" 
        color="text-amber-500" 
      />
      <StatItem 
        icon={Sparkles} 
        label="Points" 
        value="2.4k" 
        color="text-purple-500" 
      />
    </div>
  );
};

export default LearningStats;
