import React, { useEffect, useRef } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Conversation, Message } from "@/data/messages";
import MessageInput from "./MessageInput";
import { MoreHorizontal, Info } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ChatWindowProps {
  conversation: Conversation;
  messages: Message[];
  onSendMessage: (content: string) => void;
}

const ChatWindow = ({ conversation, messages, onSendMessage }: ChatWindowProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const otherParticipant = conversation.participants.find(p => p.id !== "jane") || conversation.participants[0];

  useEffect(() => {
    if (scrollRef.current) {
      const scrollContainer = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  }, [messages]);

  return (
    <div className="flex flex-col h-full bg-slate-50 flex-1 relative min-w-0">
      {/* Header */}
      <div className="p-4 lg:px-8 bg-white border-b border-slate-100 flex items-center justify-between sticky top-0 z-10 shrink-0">
        <div className="flex items-center gap-4 min-w-0">
          <Avatar className="w-10 h-10 border border-slate-100">
            <AvatarImage src={otherParticipant.avatar} className="object-cover" />
            <AvatarFallback className="bg-brand-pink/5 text-brand-pink font-black text-xs">
              {otherParticipant.name.substring(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <h3 className="text-sm font-black text-slate-900 truncate">{otherParticipant.name}</h3>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Online</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="text-slate-400 hover:text-brand-pink h-8 w-8">
            <Info className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="text-slate-400 hover:text-brand-pink h-8 w-8">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Message List */}
      <ScrollArea ref={scrollRef} className="flex-1 p-4 lg:p-8 overflow-y-auto">
        <div className="max-w-3xl mx-auto space-y-6">
          {messages.map((msg, idx) => {
            const isMe = msg.senderId === "jane";
            const showAvatar = idx === 0 || messages[idx - 1].senderId !== msg.senderId;

            return (
              <div 
                key={msg.id} 
                className={cn(
                  "flex items-end gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300",
                  isMe ? "flex-row-reverse" : "flex-row"
                )}
              >
                {!isMe && (
                  <div className="w-8 shrink-0">
                    {showAvatar && (
                      <Avatar className="w-8 h-8 border border-slate-100">
                        <AvatarImage src={otherParticipant.avatar} />
                        <AvatarFallback className="bg-slate-100 text-[8px] font-black">
                          {otherParticipant.name.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                )}
                
                <div className={cn(
                  "flex flex-col max-w-[80%] lg:max-w-[70%]",
                  isMe ? "items-end" : "items-start"
                )}>
                  <div className={cn(
                    "px-4 py-2.5 rounded-2xl text-sm font-medium leading-relaxed transition-all",
                    isMe 
                      ? "bg-brand-pink text-white rounded-br-none" 
                      : "bg-white text-slate-700 rounded-bl-none border border-slate-100/50"
                  )}>
                    {msg.content}
                  </div>
                  <span className="text-[9px] font-black uppercase tracking-widest text-slate-300 mt-1.5 px-1">
                    {format(msg.timestamp, "h:mm a")}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="max-w-3xl mx-auto w-full px-2 lg:px-8 pb-2 lg:pb-8 shrink-0">
        <div className="bg-white rounded-2xl lg:rounded-3xl overflow-hidden border border-slate-100/50">
          <MessageInput onSendMessage={onSendMessage} />
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
