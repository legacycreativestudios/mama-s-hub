import React, { useState } from "react";
import { MessageSquare, Heart, Share2, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import UserBadge, { UserRole } from "./UserBadge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatDistanceToNow } from "date-fns";
import { Link } from "react-router-dom";

interface PostItemProps {
  id: string;
  author: {
    name: string;
    avatar?: string;
    role: UserRole;
  };
  content: string;
  image?: string;
  timestamp: Date;
  likes: number;
  comments: number;
  shares: number;
  isLiked?: boolean;
  isDetail?: boolean;
}

const PostItem = ({ 
  id,
  author, 
  content, 
  image, 
  timestamp, 
  likes: initialLikes, 
  comments, 
  shares,
  isLiked: initialIsLiked = false,
  isDetail = false
}: PostItemProps) => {
  const [isLiked, setIsLiked] = useState(initialIsLiked);
  const [likes, setLikes] = useState(initialLikes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(prev => isLiked ? prev - 1 : prev + 1);
  };

  return (
    <div className="py-3 border-b border-slate-100 group animate-in fade-in slide-in-from-bottom-4 duration-500 last:border-0">
      {/* Header */}
      <div className="pb-2 pt-1 flex items-center justify-between">
        <Link 
          to={`/profile/${author.name.split(" ")[0].toLowerCase()}`}
          className="flex items-center gap-3 hover:opacity-80 transition-opacity"
        >
          <Avatar className="w-10 h-10 border-2 border-white ring-1 ring-slate-100">
            <AvatarImage src={author.avatar} />
            <AvatarFallback className="bg-brand-pink/5 text-brand-pink font-bold text-xs">
              {author.name.substring(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-slate-900 group-hover:text-brand-pink transition-colors">
                {author.name}
              </span>
              <UserBadge role={author.role} />
            </div>
            <span className="text-[10px] font-medium text-slate-400">
              {formatDistanceToNow(timestamp, { addSuffix: true })}
            </span>
          </div>
        </Link>
        <button className="text-slate-300 hover:text-slate-600 transition-colors p-2 rounded-full hover:bg-slate-50">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      {/* Content */}
      {isDetail ? (
        <div className="pb-3 space-y-3">
          <p className="text-sm leading-relaxed text-slate-600 whitespace-pre-wrap">
            {content}
          </p>
          
          {image && (
            <div className="relative rounded-2xl overflow-hidden border border-slate-100 aspect-video lg:aspect-auto">
              <img 
                src={image} 
                alt="Post content" 
                className="w-full h-full object-cover" 
              />
            </div>
          )}
        </div>
      ) : (
        <Link to={`/post/${id}`} className="block pb-3 space-y-3 hover:bg-slate-50/50 transition-colors">
          <p className="text-sm leading-relaxed text-slate-600 whitespace-pre-wrap">
            {content}
          </p>
          
          {image && (
            <div className="relative rounded-2xl overflow-hidden border border-slate-100 aspect-video lg:aspect-auto">
              <img 
                src={image} 
                alt="Post content" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              />
            </div>
          )}
        </Link>
      )}

      {/* Footer / Interactions */}
      <div className="py-2 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <button 
            onClick={handleLike}
            className={cn(
              "flex items-center gap-2 text-xs font-bold transition-all duration-300",
              isLiked ? "text-brand-pink" : "text-slate-400 hover:text-brand-pink"
            )}
          >
            <Heart className={cn("w-4 h-4 transition-transform duration-300", isLiked && "fill-brand-pink scale-125")} />
            <span>{likes}</span>
          </button>
          
          <Link 
            to={`/post/${id}`}
            className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-brand-pink transition-all duration-300"
          >
            <MessageSquare className="w-4 h-4" />
            <span>{comments}</span>
          </Link>
          
          <button className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-brand-pink transition-all duration-300">
            <Share2 className="w-4 h-4" />
            <span>{shares}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostItem;
