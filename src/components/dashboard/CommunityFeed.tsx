import { MessageSquare, Heart, Bookmark, ShoppingCart, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatDistanceToNow, isAfter, subDays, format } from "date-fns";

interface FeedItem {
  id: string;
  source: string;
  text: string;
  timestamp: Date;
  type: "mentor" | "reply" | "post" | "deal";
}

const CommunityFeed = () => {
  const [items, setItems] = useState<FeedItem[]>([]);
  const [isFirstLogin, setIsFirstLogin] = useState(false);

  useEffect(() => {
    // Simulated data following priority: Mentor > Reply > Post > Deal
    const mockItems: FeedItem[] = [
      {
        id: "1",
        source: "Mentor Sarah",
        text: "Just checking in on your morning routine!",
        timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 mins ago
        type: "mentor",
      },
      {
        id: "2",
        source: "Community",
        text: "Jane replied to your post about prenatal yoga.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5), // 5 hours ago
        type: "reply",
      },
      {
        id: "3",
        source: "Marketplace",
        text: "Flash sale: 20% off all organic baby clothes!",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 25), // 25 hours ago (Yesterday)
        type: "deal",
      },
    ];

    // Filter out items older than 7 days
    const activeItems = mockItems.filter(item => isAfter(item.timestamp, subDays(new Date(), 7)));
    setItems(activeItems.slice(0, 3)); // Hard limit of 3
  }, []);

  const getIcon = (type: FeedItem["type"]) => {
    switch (type) {
      case "mentor": return <MessageSquare className="w-4 h-4" />;
      case "reply": return <Heart className="w-4 h-4" />;
      case "post": return <Bookmark className="w-4 h-4" />;
      case "deal": return <ShoppingCart className="w-4 h-4" />;
    }
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const isOver24h = (now.getTime() - date.getTime()) > (1000 * 60 * 60 * 24);

    if (isOver24h) {
      // If it's more than 24h but less than 48h, we could say "Yesterday"
      const isYesterday = (now.getTime() - date.getTime()) < (1000 * 60 * 60 * 48);
      return isYesterday ? "Yesterday" : format(date, "MMM d");
    }
    return formatDistanceToNow(date, { addSuffix: true });
  };

  if (isFirstLogin) {
    return (
      <div className="space-y-3">
        <h2 className="text-sm font-bold tracking-tight text-foreground uppercase">Community Feed</h2>
        <div className="p-4 rounded-2xl border border-transparent space-y-3 hover:bg-pink-50/50 transition-all">
          <p className="text-[11px] text-muted-foreground">Post in the community to connect with other mothers.</p>
          <p className="text-[11px] text-muted-foreground">Complete your first lesson to unlock your streak!</p>
          <p className="text-[11px] text-muted-foreground">Explore savings groups in your area.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center px-1">
        <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Community Feed</h2>
      </div>

      <div className="space-y-2">
        {items.map((item) => (
          <div 
            key={item.id} 
            className="p-4 rounded-2xl border border-transparent flex items-center gap-4 transition-all duration-300 cursor-pointer hover:bg-white hover:border-slate-100 group"
          >
            <div className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all duration-300",
              item.type === "mentor" 
                ? "bg-purple-50 text-brand-purple group-hover:bg-brand-purple group-hover:text-white" 
                : "bg-pink-50 text-brand-pink group-hover:bg-brand-pink group-hover:text-white"
            )}>
              {getIcon(item.type)}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-[10px] font-black uppercase tracking-[0.15em] text-slate-500 group-hover:text-brand-pink transition-colors">
                  {item.source}
                </span>
                <span className="w-1 h-1 rounded-full bg-slate-200" />
                <span className="text-[9px] font-bold text-slate-300">{formatTimestamp(item.timestamp)}</span>
              </div>
              <p className="text-sm font-medium text-slate-500 group-hover:text-slate-900 transition-colors line-clamp-1">
                {item.text}
              </p>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full py-4 text-[10px] font-black uppercase tracking-[0.2em] text-brand-pink flex items-center justify-center gap-2 hover:gap-3 transition-all p-3 rounded-2xl border border-dashed border-slate-200 hover:border-brand-pink hover:bg-pink-50/30">
        See all updates <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};

import { useState, useEffect } from "react";
export default CommunityFeed;
