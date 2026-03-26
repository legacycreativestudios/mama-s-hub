import React, { useState, useMemo } from "react";
import PostItem from "./PostItem";
import CommunityFilters from "./CommunityFilters";
import { UserRole } from "./UserBadge";
import { MOCK_COMMUNITY_DATA } from "@/data/communityData";

interface CommunityFeedProps {
  activeFilter: UserRole | "all";
  onFilterChange: (filter: UserRole | "all") => void;
}

const CommunityFeed = ({ activeFilter, onFilterChange }: CommunityFeedProps) => {
  const [posts, setPosts] = useState(MOCK_COMMUNITY_DATA);

  const filteredPosts = useMemo(() => {
    if (activeFilter === "all") return posts;
    return posts.filter(post => post.author.role === activeFilter);
  }, [posts, activeFilter]);

  return (
    <div className="space-y-0">
      <div className="space-y-0">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <PostItem key={post.id} {...post} />
          ))
        ) : (
          <div className="bg-white rounded-3xl border border-dashed border-slate-200 p-12 text-center space-y-3">
            <p className="text-slate-400 font-medium">No posts found for this community segment.</p>
            <button 
              onClick={() => onFilterChange("all")}
              className="text-xs font-bold text-brand-pink hover:underline"
            >
              Show all posts
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommunityFeed;
