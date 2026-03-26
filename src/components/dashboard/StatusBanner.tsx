import { WifiOff, AlertCircle, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatusBannerProps {
  type: "offline" | "error";
  onRefresh?: () => void;
}

const StatusBanner = ({ type, onRefresh }: StatusBannerProps) => {
  if (type === "offline") {
    return (
      <div className="bg-amber-500 text-white px-4 py-2 flex items-center justify-between text-[11px] font-bold animate-in slide-in-from-top duration-300">
        <div className="flex items-center gap-2">
          <WifiOff className="w-4 h-4" />
          <span>Offline Mode: Showing cached data</span>
        </div>
        <span className="opacity-80">Last synced 12:45 PM</span>
      </div>
    );
  }

  return (
    <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-3 flex items-center justify-between mx-4 my-2">
      <div className="flex items-center gap-2 text-destructive">
        <AlertCircle className="w-4 h-4" />
        <span className="text-[11px] font-bold">Failed to load live data</span>
      </div>
      <button 
        onClick={onRefresh}
        className="flex items-center gap-1 text-[10px] font-bold text-destructive hover:underline"
      >
        <RefreshCw className="w-3 h-3" />
        Refresh
      </button>
    </div>
  );
};

export default StatusBanner;
