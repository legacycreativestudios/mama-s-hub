import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import TopBar from "@/components/dashboard/TopBar";
import BottomTabBar from "@/components/dashboard/BottomTabBar";
import PostItem from "@/components/community/PostItem";
import CommentList from "@/components/community/CommentList";
import { SidebarProvider } from "@/components/ui/sidebar";
import { ChevronLeft, Send, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

import { MOCK_COMMUNITY_DATA } from "@/data/communityData";

const PostDetail = () => {
  const { postId } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState<any>(null);
  const [commentContent, setCommentContent] = useState("");

  useEffect(() => {
    if (postId) {
      const foundPost = MOCK_COMMUNITY_DATA.find(p => p.id === postId);
      setPost(foundPost || null);
    }
  }, [postId]);

  if (!post) return null;

  return (
    <SidebarProvider>
      <div className="min-h-screen w-full flex bg-[#FAFAFA]">
        <DashboardSidebar />

        <div className="flex-1 flex flex-col min-w-0">
          <TopBar />

          <main className="flex-1 pb-[100px] lg:pb-12 h-full overflow-y-auto relative scroll-smooth">
            <div className="max-w-2xl mx-auto px-6 lg:px-0">
              {/* Back Button */}
              <div className="py-6 animate-in fade-in slide-in-from-left-4 duration-500">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => navigate(-1)}
                  className="group -ml-2 text-slate-500 hover:text-brand-pink hover:bg-pink-50 font-bold"
                >
                  <ChevronLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" />
                  Back to Community
                </Button>
              </div>

              {/* Main Post */}
              <div className="animate-in fade-in duration-700">
                <PostItem {...post} isDetail={true} />
              </div>

              {/* Discussion Section */}
              <div className="mt-8 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <CommentList comments={post.commentList} />
              </div>
            </div>

            {/* Sticky Interaction Bar (Bottom) */}
            <div className="sticky bottom-0 lg:bottom-0 left-0 right-0 p-4 bg-white/80 backdrop-blur-md border-t border-slate-100 z-40">
              <div className="max-w-2xl mx-auto flex items-center gap-3">
                <Avatar className="w-8 h-8 shrink-0">
                  <AvatarFallback className="bg-brand-pink/5 text-brand-pink font-bold text-[10px]">JD</AvatarFallback>
                </Avatar>
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={commentContent}
                    onChange={(e) => setCommentContent(e.target.value)}
                    placeholder="Write a comment..."
                    className="w-full pl-4 pr-12 py-2.5 bg-slate-50 border-transparent focus:bg-white focus:border-brand-pink/20 rounded-2xl text-sm transition-all outline-none"
                  />
                  <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                    <button className="p-1.5 text-slate-400 hover:text-brand-pink transition-colors">
                      <ImageIcon className="w-4 h-4" />
                    </button>
                    <button 
                      disabled={!commentContent.trim()}
                      className="p-1.5 text-brand-pink disabled:opacity-30 transition-opacity"
                    >
                      <Send className="w-4 h-4" />
                    </button>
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

export default PostDetail;
