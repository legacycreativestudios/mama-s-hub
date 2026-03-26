import { UserRole } from "@/components/community/UserBadge";

export interface Message {
  id: string;
  senderId: string;
  content: string;
  timestamp: Date;
}

export interface Conversation {
  id: string;
  participants: {
    id: string;
    name: string;
    avatar?: string;
    role: UserRole;
  }[];
  lastMessage: string;
  lastMessageTime: Date;
  unreadCount: number;
}

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: "1",
    participants: [
      { id: "jane", name: "Jane Doe", role: "member" },
      { id: "sarah", name: "Sarah Johnson", role: "mentor", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop" }
    ],
    lastMessage: "The nutrition plan looks great, let's discuss the next steps.",
    lastMessageTime: new Date(Date.now() - 1000 * 60 * 30),
    unreadCount: 2
  },
  {
    id: "2",
    participants: [
      { id: "jane", name: "Jane Doe", role: "member" },
      { id: "mama-store", name: "Mama's Essentials", role: "merchant", avatar: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=400&fit=crop" }
    ],
    lastMessage: "Your order #1234 has been shipped and will arrive tomorrow.",
    lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 2),
    unreadCount: 0
  },
  {
    id: "3",
    participants: [
      { id: "jane", name: "Jane Doe", role: "member" },
      { id: "dr-ellen", name: "Dr. Ellen Smith", role: "mentor", avatar: "https://images.unsplash.com/photo-1559839734-2b71f1536783?w=400&h=400&fit=crop" }
    ],
    lastMessage: "Don't forget to stay hydrated during your third trimester.",
    lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 24),
    unreadCount: 0
  }
];

export const MOCK_MESSAGES: Record<string, Message[]> = {
  "1": [
    { id: "m1", senderId: "sarah", content: "Hi Jane! How are you feeling today?", timestamp: new Date(Date.now() - 1000 * 60 * 60) },
    { id: "m2", senderId: "jane", content: "I'm doing well, Sarah. Just following the meal prep we talked about.", timestamp: new Date(Date.now() - 1000 * 60 * 45) },
    { id: "m3", senderId: "sarah", content: "That's great to hear! The nutrition plan looks great, let's discuss the next steps.", timestamp: new Date(Date.now() - 1000 * 60 * 30) }
  ],
  "2": [
    { id: "m4", senderId: "mama-store", content: "Thank you for your purchase!", timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5) },
    { id: "m5", senderId: "mama-store", content: "Your order #1234 has been shipped and will arrive tomorrow.", timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2) }
  ],
  "3": [
    { id: "m6", senderId: "dr-ellen", content: "Hi Jane, just checking in on your progress.", timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48) },
    { id: "m7", senderId: "jane", content: "Thanks Doctor. I've been feeling some mild back pain lately.", timestamp: new Date(Date.now() - 1000 * 60 * 60 * 30) },
    { id: "m8", senderId: "dr-ellen", content: "Don't forget to stay hydrated during your third trimester. It can help with muscle cramps too.", timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24) }
  ]
};
