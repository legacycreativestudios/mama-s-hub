import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatDistanceToNow } from "date-fns";
import { Heart, Reply } from "lucide-react";
import { cn } from "@/lib/utils";
import UserBadge from "./UserBadge";
import { Link } from "react-router-dom";
import { Author } from "@/data/communityData";

export interface Comment {
  id: string;
  author: Author;
  content: string;
  timestamp: Date;
  likes: number;
}

interface CommentItemProps {
  comment: Comment;
}

const CommentItem = ({ comment }: CommentItemProps) => {
  const [isLiked, setIsLiked] = React.useState(false);
  const [likes, setLikes] = React.useState(comment.likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(prev => isLiked ? prev - 1 : prev + 1);
  };

  return (
    <div className="flex gap-3 py-4 border-b border-slate-50 last:border-0 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <Avatar className="w-8 h-8 shrink-0">
        <AvatarImage src={comment.author.avatar} />
        <AvatarFallback className="bg-brand-pink/5 text-brand-pink font-bold text-[10px]">
          {comment.author.name.substring(0, 2).toUpperCase()}
        </AvatarFallback>
      </Avatar>
      
      <div className="flex-1 min-w-0 space-y-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link 
              to={`/profile/${comment.author.name.split(" ")[0].toLowerCase()}`}
              className="text-xs font-bold text-slate-900 hover:text-brand-pink transition-colors"
            >
              {comment.author.name}
            </Link>
            <UserBadge role={comment.author.role} />
            <span className="text-[10px] text-slate-400">
              {formatDistanceToNow(comment.timestamp, { addSuffix: true })}
            </span>
          </div>
        </div>
        
        <p className="text-sm text-slate-600 leading-relaxed">
          {comment.content}
        </p>
        
        <div className="flex items-center gap-4 pt-1">
          <button 
            onClick={handleLike}
            className={cn(
              "flex items-center gap-1.5 text-[10px] font-bold transition-colors",
              isLiked ? "text-brand-pink" : "text-slate-400 hover:text-brand-pink"
            )}
          >
            <Heart className={cn("w-3 h-3", isLiked && "fill-brand-pink")} />
            <span>{likes}</span>
          </button>
          
          <button className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 hover:text-brand-pink transition-colors">
            <Reply className="w-3 h-3" />
            <span>Reply</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommentItem;
