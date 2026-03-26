import React, { useState, useRef, useEffect } from "react";
import { Image, Send, MapPin } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface CreatePostProps {
  onPostCreated: (content: string) => void;
}

const CreatePost = ({ onPostCreated }: CreatePostProps) => {
  const [content, setContent] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleSubmit = () => {
    if (content.trim()) {
      onPostCreated(content);
      setContent("");
      setIsExpanded(false);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        if (!content.trim()) {
          setIsExpanded(false);
        }
      }
    };

    const handleScroll = () => {
      if (isExpanded && !content.trim()) {
        setIsExpanded(false);
      }
    };

    if (isExpanded) {
      document.addEventListener("mousedown", handleClickOutside);
      window.addEventListener("scroll", handleScroll, { passive: true });
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isExpanded, content]);

  return (
    <div 
      ref={containerRef}
      className={cn(
        "bg-white rounded-3xl border border-slate-100 transition-all duration-500",
        isExpanded ? "p-6 border-brand-pink/20 shadow-sm" : "p-4 hover:border-brand-pink/20"
      )}
    >
      <div className="flex gap-3 sm:gap-4">
        <Avatar className="w-8 h-8 sm:w-10 sm:h-10 border-2 border-white ring-1 ring-slate-100 shrink-0">
          <AvatarImage src="" />
          <AvatarFallback className="bg-brand-pink/5 text-brand-pink font-bold text-[10px] sm:text-xs">
            JD
          </AvatarFallback>
        </Avatar>
        
        <div className="flex-1 min-w-0 space-y-4">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onFocus={() => setIsExpanded(true)}
            placeholder="Share something with the community..."
            className={cn(
              "w-full bg-transparent border-none focus:ring-0 outline-none text-slate-600 placeholder:text-slate-400 text-sm resize-none transition-all duration-300",
              isExpanded ? "min-h-[120px]" : "min-h-[40px] pt-1.5"
            )}
          />

          {isExpanded && (
            <div className="flex items-center justify-between pt-4 border-t border-slate-50 animate-in fade-in slide-in-from-top-2 duration-300">
              <div className="flex items-center gap-1">
                <button className="p-2 rounded-xl hover:bg-pink-50 text-slate-400 hover:text-brand-pink transition-all">
                  <Image className="w-5 h-5" />
                </button>
                <button className="p-2 rounded-xl hover:bg-pink-50 text-slate-400 hover:text-brand-pink transition-all">
                  <MapPin className="w-5 h-5" />
                </button>
              </div>
              
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setIsExpanded(false)}
                  className="px-3 py-2 text-xs font-bold text-slate-400 hover:text-slate-600 transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSubmit}
                  disabled={!content.trim()}
                  className="flex items-center gap-2 px-5 py-2.5 bg-brand-pink hover:bg-brand-pink/90 text-white rounded-xl text-xs font-bold shadow-lg shadow-link-pink/30 transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
                >
                  <Send className="w-3.5 h-3.5" />
                  Post Update
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
