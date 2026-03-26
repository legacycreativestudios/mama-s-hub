import React from "react";
import CommentItem, { Comment } from "./CommentItem";

interface CommentListProps {
  comments: Comment[];
}

const CommentList = ({ comments }: CommentListProps) => {
  return (
    <div className="space-y-1">
      <div className="py-4 px-1">
        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">
          Discussion ({comments.length})
        </h3>
      </div>
      
      <div className="divide-y divide-slate-50">
        {comments.map((comment) => (
          <CommentItem key={comment.id} comment={comment} />
        ))}
      </div>
      
      {comments.length === 0 && (
        <div className="py-12 text-center space-y-2">
          <p className="text-sm font-medium text-slate-400">No comments yet.</p>
          <p className="text-xs text-slate-300">Be the first to share your thoughts!</p>
        </div>
      )}
    </div>
  );
};

export default CommentList;
