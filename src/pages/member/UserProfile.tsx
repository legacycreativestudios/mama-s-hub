import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import TopBar from "@/components/dashboard/TopBar";
import BottomTabBar from "@/components/dashboard/BottomTabBar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import UserBadge, { UserRole } from "@/components/community/UserBadge";
import { Button } from "@/components/ui/button";
import { UserPlus, MessageCircle, ArrowLeft } from "lucide-react";
import PostItem from "@/components/community/PostItem";
import { MOCK_COMMUNITY_DATA, Author } from "@/data/communityData";

const UserProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Find the author based on the ID (simplified mapping for demo)
  const author = MOCK_COMMUNITY_DATA.find(p => 
    p.author.name.toLowerCase().includes(id || "")
  )?.author || MOCK_COMMUNITY_DATA[0].author;

  // Filter posts by this author
  const userPosts = MOCK_COMMUNITY_DATA.filter(p => p.author.name === author.name);

  // Mock profile details
  const user = {
    ...author,
    bio: author.role === "mentor" 
      ? "Helping mothers navigate their health journey with science-backed nutrition and care." 
      : author.role === "merchant"
      ? "Premium maternal and newborn essentials for the modern mother."
      : "New mother exploring the journey of parenthood. Learning and sharing every day.",
    stats: {
      posts: userPosts.length,
      connections: 45,
      following: 28,
    },
    posts: userPosts
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen w-full flex bg-[#FAFAFA]">
        <DashboardSidebar />

        <div className="flex-1 flex flex-col min-w-0">
          <TopBar />

          <main className="flex-1 pb-[100px] lg:pb-12 h-full overflow-y-auto">
            {/* Header / Banner */}
            <div className="h-48 bg-gradient-to-r from-brand-pink/20 to-brand-purple/20 relative">
              <button 
                onClick={() => navigate(-1)}
                className="absolute top-6 left-6 p-2 rounded-full bg-white/50 hover:bg-white backdrop-blur-md transition-all z-10"
              >
                <ArrowLeft className="w-5 h-5 text-slate-700" />
              </button>
            </div>

            <div className="max-w-4xl mx-auto px-6 lg:px-8 -mt-24 relative z-10 pb-12">
              <div className="space-y-12">
                {/* Profile Info */}
                <div className="flex flex-col md:flex-row items-start justify-between gap-6 md:gap-8 pb-10 border-b border-slate-100">
                  <div className="flex flex-col md:flex-row items-start gap-6 md:gap-10 w-full">
                    <Avatar className="w-32 h-32 md:w-44 md:h-44 border-4 border-white ring-1 ring-slate-100 shrink-0 shadow-sm">
                      <AvatarImage src={user.avatar} className="object-cover" />
                      <AvatarFallback className="bg-brand-pink/5 text-brand-pink font-black text-2xl md:text-4xl">
                        {user.name.substring(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1 space-y-6 pt-4 md:pt-28 text-left w-full">
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <h1 className="text-2xl md:text-4xl font-black text-slate-900 tracking-tight">{user.name}</h1>
                          <UserBadge role={user.role} />
                        </div>
                        <p className="text-sm md:text-base text-slate-500 font-medium max-w-xl leading-relaxed">{user.bio}</p>
                      </div>
                      
                      {/* Stats & Actions Row */}
                      <div className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-12">
                        <div className="flex items-center justify-start gap-4 md:gap-8">
                          <div className="text-left group">
                            <p className="text-lg md:text-xl font-black text-slate-900">{user.stats.posts}</p>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Posts</p>
                          </div>
                          <div className="text-left group border-l border-slate-100 pl-4 md:pl-8">
                            <p className="text-lg md:text-xl font-black text-slate-900">{user.stats.connections}</p>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Connections</p>
                          </div>
                          <div className="text-left group border-l border-slate-100 pl-4 md:pl-8">
                            <p className="text-lg md:text-xl font-black text-slate-900">{user.stats.following}</p>
                            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Following</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-start gap-3 w-full lg:w-auto">
                          <Button className="flex-1 lg:flex-none rounded-2xl bg-brand-pink hover:bg-brand-pink/90 text-white font-black gap-2 px-4 md:px-6 py-2.5 transition-transform active:scale-95 shadow-none text-xs md:text-sm">
                            <UserPlus className="w-4 h-4" />
                            Connect
                          </Button>
                          <Button 
                            variant="outline" 
                            onClick={() => navigate(`/messages?user=${id}`)}
                            className="flex-1 lg:flex-none rounded-2xl border-slate-200 font-black gap-2 text-slate-600 hover:text-brand-pink hover:border-brand-pink hover:bg-pink-50 transition-all px-4 md:px-6 py-2.5 shadow-none text-xs md:text-sm"
                          >
                            <MessageCircle className="w-4 h-4" />
                            Message
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Activity Feed */}
                <div className="max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-700">
                  <div className="flex items-center justify-between border-b border-slate-50 pb-4">
                    <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Recent Activity</h2>
                  </div>
                  <div className="space-y-0 -mt-8">
                    {user.posts.map(post => (
                      <PostItem key={post.id} {...post} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </main>

          <BottomTabBar />
        </div>
      </div>
    </SidebarProvider>
  );
};

export default UserProfile;
