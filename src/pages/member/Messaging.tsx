import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import TopBar from "@/components/dashboard/TopBar";
import BottomTabBar from "@/components/dashboard/BottomTabBar";
import ConversationList from "@/components/messaging/ConversationList";
import ChatWindow from "@/components/messaging/ChatWindow";
import { MOCK_CONVERSATIONS, MOCK_MESSAGES, Conversation, Message } from "@/data/messages";
import { MOCK_COMMUNITY_DATA } from "@/data/communityData";

const Messaging = () => {
  const [searchParams] = useSearchParams();
  const userIdParam = searchParams.get("user");
  
  const [conversations, setConversations] = useState<Conversation[]>(MOCK_CONVERSATIONS);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Record<string, Message[]>>(MOCK_MESSAGES);

  // Handle "Start Conversation" from forum/profile
  useEffect(() => {
    if (userIdParam) {
      // Find interaction-ready user in community data
      const userToMessage = MOCK_COMMUNITY_DATA.find(p => 
        p.author.name.toLowerCase().includes(userIdParam.toLowerCase())
      )?.author;

      if (userToMessage) {
        // Check if conversation already exists
        const existingConv = conversations.find(conv => 
          conv.participants.some(p => p.id.toLowerCase().includes(userIdParam.toLowerCase()))
        );

        if (existingConv) {
          setActiveConversationId(existingConv.id);
        } else {
          // Create new mock conversation
          const newConv: Conversation = {
            id: `temp-${Date.now()}`,
            participants: [
              { id: "jane", name: "Jane Doe", role: "member" },
              { id: userToMessage.name.toLowerCase().replace(" ", "-"), name: userToMessage.name, role: userToMessage.role, avatar: userToMessage.avatar }
            ],
            lastMessage: "Start a new conversation!",
            lastMessageTime: new Date(),
            unreadCount: 0
          };
          setConversations([newConv, ...conversations]);
          setMessages({ ...messages, [newConv.id]: [] });
          setActiveConversationId(newConv.id);
        }
      }
    }
  }, [userIdParam]);

  const activeConversation = conversations.find(c => c.id === activeConversationId);
  const activeMessages = activeConversationId ? messages[activeConversationId] || [] : [];

  const handleSendMessage = (content: string) => {
    if (!activeConversationId) return;

    const newMessage: Message = {
      id: `m-${Date.now()}`,
      senderId: "jane",
      content,
      timestamp: new Date()
    };

    setMessages({
      ...messages,
      [activeConversationId]: [...(messages[activeConversationId] || []), newMessage]
    });

    // Update conversation last message info
    setConversations(conversations.map(conv => 
      conv.id === activeConversationId 
        ? { ...conv, lastMessage: content, lastMessageTime: new Date(), unreadCount: 0 }
        : conv
    ));
  };

  return (
    <SidebarProvider>
      <div className="h-screen w-full flex bg-white overflow-hidden">
        <DashboardSidebar />
        
        <div className="flex-1 flex flex-col min-w-0 h-full relative">
          <TopBar />
          
          <div className="flex-1 flex overflow-hidden">
            {/* Desktop: Sidebar + Chat */}
            <div className="hidden lg:flex flex-1 overflow-hidden">
              <ConversationList 
                conversations={conversations}
                activeConversationId={activeConversationId}
                onConversationSelect={setActiveConversationId}
              />
              
              {activeConversation ? (
                <ChatWindow 
                  conversation={activeConversation}
                  messages={activeMessages}
                  onSendMessage={handleSendMessage}
                />
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center bg-slate-50 text-center p-8">
                  <div className="w-16 h-16 rounded-3xl bg-brand-pink/5 flex items-center justify-center mb-4">
                    <span className="text-2xl opacity-50">💬</span>
                  </div>
                  <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">Select a conversation to start chatting</h3>
                </div>
              )}
            </div>

            {/* Mobile: Toggle between List and Chat */}
            <div className="lg:hidden flex-1 flex flex-col overflow-hidden pb-16">
              {!activeConversationId || (activeConversationId && !activeConversation) ? (
                <ConversationList 
                  conversations={conversations}
                  activeConversationId={activeConversationId}
                  onConversationSelect={setActiveConversationId}
                />
              ) : (
                <div className="flex-1 flex flex-col overflow-hidden">
                  <div className="p-2 bg-white border-b border-slate-100 flex items-center">
                    <button 
                      onClick={() => setActiveConversationId(null)}
                      className="text-[10px] font-black uppercase tracking-widest text-brand-pink p-2"
                    >
                      ← Back
                    </button>
                    <div className="mx-auto text-[10px] font-black uppercase tracking-widest text-slate-400">
                      Chatting with {activeConversation.participants.find(p => p.id !== "jane")?.name}
                    </div>
                  </div>
                  <ChatWindow 
                    conversation={activeConversation}
                    messages={activeMessages}
                    onSendMessage={handleSendMessage}
                  />
                </div>
              )}
            </div>
          </div>
          
          <BottomTabBar />
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Messaging;
