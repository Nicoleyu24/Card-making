import React from "react";
import { cn } from "@/lib/utils";

interface StickerProps {
  name: string;
  x: number;
  y: number;
  rotation?: number;
  color?: string;
  font?: string;
  className?: string;
  onClick?: () => void;
  onMouseDown?: (e: React.MouseEvent) => void;
  onTouchStart?: (e: React.TouchEvent) => void;
}

const Sticker = ({ name, x, y, rotation = 0, color = "bg-yellow-300", font = "font-sans", className, onClick, onMouseDown, onTouchStart }: StickerProps) => {
  const isHexColor = color.startsWith("#");
  
  return (
    <div
      className={cn(
        "absolute z-50 cursor-grab active:cursor-grabbing px-4 py-2 rounded-full border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:scale-110 transition-transform select-none font-bold text-sm text-gray-800 font-literary touch-none pointer-events-auto",
        !isHexColor && color,
        className
      )}
      style={{
        left: x,
        top: y,
        transform: `rotate(${rotation}deg)`,
        backgroundColor: isHexColor ? color : undefined,
      }}
      onMouseDown={(e) => {
        e.stopPropagation();
        onMouseDown?.(e);
      }}
      onTouchStart={(e) => {
        e.stopPropagation();
        onTouchStart?.(e);
      }}
      onClick={(e) => {
        e.stopPropagation();
        onClick?.();
      }}
    >
      {name}
    </div>
  );
};

export default Sticker;
