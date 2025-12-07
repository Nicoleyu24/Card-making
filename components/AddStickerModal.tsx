import React, { useState } from "react";
import { X } from "lucide-react";
import { HexColorPicker } from "react-colorful";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import FontPicker from "./FontPicker";

interface AddStickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (name: string, message: string, color: string, font: string) => void;
}

const AddStickerModal = ({ isOpen, onClose, onAdd }: AddStickerModalProps) => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [selectedColor, setSelectedColor] = useState("#a3e635"); // Default lime-300 hex
  const [selectedFont, setSelectedFont] = useState("font-sans");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError("Please fill in both fields");
      return;
    }
    onAdd(name, message, selectedColor, selectedFont);
    setName("");
    setMessage("");
    setSelectedColor("#a3e635");
    setSelectedFont("font-sans");
    setError("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white/90 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-white/50 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4 rounded-full hover:bg-black/5"
          onClick={onClose}
        >
          <X className="h-5 w-5" />
        </Button>
        
        <div className="mb-6">
          <h2 className="text-2xl font-black text-gray-900 uppercase tracking-tight">Sign the card</h2>
          <p className="text-gray-500 text-sm font-medium">Leave a message for the recipient</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-gray-500">Your Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="bg-white/50 border-gray-200 rounded-xl focus-visible:ring-black"
              autoFocus
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-gray-500">Message</Label>
            <Textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write something nice..."
              className="bg-white/50 border-gray-200 rounded-xl focus-visible:ring-black min-h-[100px] resize-none"
            />
          </div>

          <div className="space-y-2">
            <FontPicker currentFont={selectedFont} onSelect={setSelectedFont} />
          </div>

          {/* Message Preview */}
          {message && (
            <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
              <Label className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2 block">Preview</Label>
              <p className={cn("text-lg text-gray-800 break-words", selectedFont)}>
                {message}
              </p>
            </div>
          )}

          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-wider text-gray-500">Sticker Color</Label>
            <div className="flex flex-col gap-3">
              <HexColorPicker color={selectedColor} onChange={setSelectedColor} style={{ width: '100%', height: '120px' }} />
              <div className="flex items-center gap-2 bg-white/50 rounded-lg p-2 border border-gray-200">
                <div className="w-6 h-6 rounded-full border border-gray-300 shadow-sm" style={{ backgroundColor: selectedColor }} />
                <span className="text-xs font-mono text-gray-500">HEX</span>
                <input 
                  type="text" 
                  value={selectedColor} 
                  onChange={(e) => setSelectedColor(e.target.value)}
                  className="flex-1 bg-transparent text-sm font-mono font-bold uppercase focus:outline-none"
                />
              </div>
            </div>
          </div>

          {error && (
            <p className="text-red-500 text-sm font-medium">{error}</p>
          )}

          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 rounded-full border-2 border-gray-200 hover:bg-gray-50 hover:border-gray-300 font-bold"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 rounded-full bg-black text-white hover:bg-gray-800 font-bold shadow-lg hover:shadow-md transition-all"
            >
              Add Signature
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStickerModal;
