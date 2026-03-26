import React, { useState, useRef } from "react";
import { Send, Image, Smile, Paperclip } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface MessageInputProps {
  onSendMessage: (content: string) => void;
}

const MessageInput = ({ onSendMessage }: MessageInputProps) => {
  const [message, setMessage] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    if (message.trim()) {
      onSendMessage(message);
      setMessage("");
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const adjustHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
    }
  };

  return (
    <div className="p-2 lg:p-4 bg-white border-t border-slate-100 flex items-end gap-1.5 lg:gap-3 group transition-all">
      <div className="flex items-center gap-0.5 lg:gap-1 mb-1 shadow-none">
        <Button variant="ghost" size="icon" className="text-slate-400 hover:text-brand-pink h-9 w-9 lg:h-10 lg:w-10">
          <Paperclip className="w-4 h-4 lg:w-5 lg:h-5" />
        </Button>
      </div>
      
      <div className="flex-1 relative flex items-center">
        <Textarea 
          ref={textareaRef}
          rows={1}
          placeholder="Type a message..."
          className="w-full pl-3 lg:pl-4 pr-10 lg:pr-12 py-2.5 lg:py-3 bg-slate-50 border-transparent focus:bg-white focus:border-brand-pink/20 rounded-2xl text-xs lg:text-sm font-medium transition-all resize-none shadow-none ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 min-h-[40px] lg:min-h-[48px]"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            adjustHeight();
          }}
          onKeyDown={handleKeyDown}
        />
        <Button variant="ghost" size="icon" className="absolute right-1 text-slate-300 hover:text-brand-pink h-8 w-8 transition-colors">
          <Smile className="w-4 h-4" />
        </Button>
      </div>

      <Button 
        onClick={handleSend}
        disabled={!message.trim()}
        className="bg-brand-pink hover:bg-brand-pink/90 text-white rounded-2xl h-[40px] lg:h-[48px] px-3 lg:px-6 transition-all duration-300 active:scale-95 shadow-none disabled:opacity-50 disabled:bg-slate-200 disabled:text-slate-400 shrink-0"
      >
        <Send className="w-4 h-4 lg:mr-2" />
        <span className="hidden lg:inline text-[10px] lg:text-xs font-black uppercase tracking-widest">Send</span>
      </Button>
    </div>
  );
};

export default MessageInput;
