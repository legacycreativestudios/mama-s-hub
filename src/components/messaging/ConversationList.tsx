import React, { useState } from "react";
import { Search, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import ConversationItem from "./ConversationItem";
import { Conversation } from "@/data/messages";

interface ConversationListProps {
  conversations: Conversation[];
  activeConversationId: string | null;
  onConversationSelect: (id: string) => void;
}

const ConversationList = ({ conversations, activeConversationId, onConversationSelect }: ConversationListProps) => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredConversations = conversations.filter(conv => {
    const otherParticipant = conv.participants.find(p => p.id !== "jane") || conv.participants[0];
    return otherParticipant.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
           conv.lastMessage.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="flex flex-col h-full bg-white border-r border-slate-100 w-full lg:w-80 shrink-0">
      <div className="p-4 border-b border-slate-100 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Messages</h2>
          <Button variant="ghost" size="icon" className="text-slate-400 hover:text-brand-pink h-8 w-8">
            <Plus className="w-5 h-5" />
          </Button>
        </div>
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-brand-pink transition-colors" />
          <Input 
            placeholder="Search conversations..." 
            className="pl-9 h-10 bg-slate-50 border-transparent focus:bg-white focus:border-brand-pink/20 rounded-xl text-xs font-medium transition-all"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto scrollbar-none">
        {filteredConversations.length > 0 ? (
          filteredConversations.map((conv) => (
            <ConversationItem 
              key={conv.id} 
              conversation={conv} 
              isActive={activeConversationId === conv.id}
              onClick={() => onConversationSelect(conv.id)}
            />
          ))
        ) : (
          <div className="flex flex-col items-center justify-center h-full p-8 text-center opacity-40">
            <p className="text-sm font-bold text-slate-400">No conversations found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ConversationList;
