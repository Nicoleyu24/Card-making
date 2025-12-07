import React from "react";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MessageModalProps {
  isOpen: boolean;
  onClose: () => void;
  message: string;
  author: string;
  font?: string;
}

const MessageModal = ({ isOpen, onClose, message, author, font = "font-sans" }: MessageModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white rounded-3xl p-8 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] animate-in zoom-in-95 duration-200">
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4 rounded-full hover:bg-black/5 border-2 border-transparent hover:border-black transition-all"
          onClick={onClose}
        >
          <X className="h-5 w-5" />
        </Button>
        
        <div className="text-center space-y-6">
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider">Message from</h3>
            <h2 className="text-3xl font-black text-gray-900">{author}</h2>
          </div>
          
          <div className="relative py-8">
            <span className="absolute top-0 left-0 text-6xl text-purple-200 font-serif leading-none">"</span>
            <p className={cn("text-xl font-medium text-gray-800 px-6 leading-relaxed", font)}>
              {message}
            </p>
            <span className="absolute bottom-0 right-0 text-6xl text-purple-200 font-serif leading-none">"</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessageModal;
