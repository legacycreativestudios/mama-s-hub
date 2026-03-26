import { UserRole } from "@/components/community/UserBadge";

export interface Author {
  name: string;
  avatar?: string;
  role: UserRole;
}

export interface Comment {
  id: string;
  author: Author;
  content: string;
  timestamp: Date;
  likes: number;
}

export interface Post {
  id: string;
  author: Author;
  content: string;
  image?: string;
  timestamp: Date;
  likes: number;
  comments: number;
  shares: number;
  isLiked?: boolean;
  commentList: Comment[];
}

export const MOCK_COMMUNITY_DATA: Post[] = [
  {
    id: "1",
    author: {
      name: "Sarah Johnson",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
      role: "member"
    },
    content: "Just started my 3rd trimester! Any tips on managing back pain? It's starting to get really uncomfortable at night. 🤰✨",
    timestamp: new Date(Date.now() - 1000 * 60 * 45),
    likes: 24,
    comments: 3,
    shares: 2,
    commentList: [
      {
        id: "c1",
        author: { name: "Dr. Grace Okafor", role: "mentor", avatar: "" },
        content: "Try a pregnancy pillow if you haven't yet! Also, gentle prenatal yoga can work wonders for lower back tension.",
        timestamp: new Date(Date.now() - 1000 * 60 * 30),
        likes: 15
      },
      {
        id: "c2",
        author: { name: "Comfort Mama Shop", role: "merchant", avatar: "" },
        content: "We actually have some ergonomic support belts in stock that might help! Check out our shop profile.",
        timestamp: new Date(Date.now() - 1000 * 60 * 20),
        likes: 5
      },
      {
        id: "c3",
        author: { name: "Mariam Usman", role: "member", avatar: "" },
        content: "I'm in my 3rd trimester too! I find that a warm bath before bed helps a lot.",
        timestamp: new Date(Date.now() - 1000 * 60 * 10),
        likes: 8
      }
    ]
  },
  {
    id: "2",
    author: {
      name: "Dr. Grace Okafor",
      avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&q=80",
      role: "mentor"
    },
    content: "Weekly Reminder: Don't forget your folic acid and iron supplements. Nutrition is the foundation of a healthy pregnancy! 🍎🥦 #PrenatalHealth",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    likes: 156,
    comments: 2,
    shares: 45,
    commentList: [
      {
        id: "c4",
        author: { name: "Healthy Start Fdn", role: "sponsor", avatar: "" },
        content: "Thank you for this reminder, Doctor! We are currently distributing free supplement packs at selected centers this weekend.",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 1),
        likes: 32
      },
      {
        id: "c5",
        author: { name: "Aisha Bello", role: "member", avatar: "" },
        content: "Which iron brands do you recommend that are easy on the stomach?",
        timestamp: new Date(Date.now() - 1000 * 60 * 30),
        likes: 4
      }
    ]
  },
  {
    id: "3",
    author: {
      name: "Comfort Mama Shop",
      avatar: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=100&q=80",
      role: "merchant"
    },
    content: "New arrivals! We just stocked these ultra-soft bamboo swaddles. Perfect for sensitive newborn skin. 👶☁️",
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
    likes: 89,
    comments: 1,
    shares: 12,
    commentList: [
      {
        id: "c6",
        author: { name: "Sarah Johnson", role: "member", avatar: "" },
        content: "These look amazing! Do you have them in pastel blue?",
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4),
        likes: 2
      }
    ]
  }
];
