import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";
import { Conversation } from "@/data/messages";
import UserBadge from "../community/UserBadge";

interface ConversationItemProps {
  conversation: Conversation;
  isActive: boolean;
  onClick: () => void;
}

const ConversationItem = ({ conversation, isActive, onClick }: ConversationItemProps) => {
  const otherParticipant = conversation.participants.find(p => p.id !== "jane") || conversation.participants[0];

  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full flex items-start gap-4 p-4 transition-all duration-300 border-b border-slate-50 last:border-0 hover:bg-slate-50",
        isActive ? "bg-white border-l-4 border-l-brand-pink" : "bg-transparent border-l-4 border-l-transparent"
      )}
    >
      <Avatar className="w-12 h-12 border border-slate-100 shrink-0">
        <AvatarImage src={otherParticipant.avatar} className="object-cover" />
        <AvatarFallback className="bg-brand-pink/5 text-brand-pink font-black text-sm">
          {otherParticipant.name.substring(0, 2).toUpperCase()}
        </AvatarFallback>
      </Avatar>
      
      <div className="flex-1 min-w-0 text-left">
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-2">
            <span className={cn(
              "text-sm font-bold truncate",
              isActive ? "text-brand-pink" : "text-slate-900"
            )}>
              {otherParticipant.name}
            </span>
            <UserBadge role={otherParticipant.role} className="scale-75 origin-left" />
          </div>
          <span className="text-[10px] font-medium text-slate-400">
            {formatDistanceToNow(conversation.lastMessageTime, { addSuffix: false })}
          </span>
        </div>
        
        <div className="flex items-center justify-between gap-2">
          <p className={cn(
            "text-xs truncate",
            conversation.unreadCount > 0 ? "text-slate-900 font-bold" : "text-slate-500"
          )}>
            {conversation.lastMessage}
          </p>
          {conversation.unreadCount > 0 && (
            <span className="min-w-[18px] h-[18px] flex items-center justify-center bg-brand-pink text-white text-[10px] font-black rounded-full px-1">
              {conversation.unreadCount}
            </span>
          )}
        </div>
      </div>
    </button>
  );
};

export default ConversationItem;
