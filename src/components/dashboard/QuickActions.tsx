import { useState } from "react";
import { Search, Calendar, ShoppingBag, HelpCircle, MessageSquare } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface ActionTile {
  id: string;
  icon: any;
  label: string;
  subLabel?: string;
  badge?: string | number;
  route: string;
}

const QuickActions = () => {
  const navigate = useNavigate();
  const [actions] = useState<ActionTile[]>([
    { id: "mentor", icon: Search, label: "Find Mentor", route: "/mentors" },
    { id: "event", icon: Calendar, label: "Join Event", route: "/events" },
    { id: "shop", icon: ShoppingBag, label: "Shop Now", route: "/shop" },
    { id: "messages", icon: MessageSquare, label: "Messages", route: "/messages" },
    { id: "ask", icon: HelpCircle, label: "Ask Question", route: "/forum/new" },
  ]);

  return (
    <div className="grid grid-cols-4 gap-2 lg:gap-4">
      {actions.map((action) => (
        <button
          key={action.id}
          onClick={() => navigate(action.route)}
          className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 p-2.5 sm:p-5 rounded-xl border border-brand-pink/10 bg-brand-pink/[0.03] text-slate-900 transition-all active:scale-[0.98] hover:bg-brand-pink/[0.08] hover:border-brand-pink/20 group"
        >
          <div className="text-brand-pink group-hover:scale-110 transition-transform duration-300">
            <action.icon className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
          </div>
          
          <div className="flex flex-col items-center sm:items-start min-w-0 text-center sm:text-left">
            <span className="text-[10px] sm:text-[13px] font-bold text-slate-900 group-hover:text-brand-pink transition-colors truncate w-full">
              {action.label}
            </span>
          </div>
        </button>
      ))}
    </div>
  );
};

export default QuickActions;
