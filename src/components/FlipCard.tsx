import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { RotateCw } from "lucide-react";

interface FlipCardProps {
  frontContent?: React.ReactNode;
  backContent?: React.ReactNode;
  className?: string;
  background?: string;
  backBackground?: string;
  isFlipped?: boolean;
  onFlipChange?: (isFlipped: boolean) => void;
}

const FlipCard = ({
  frontContent,
  backContent,
  className,
  background = "bg-white",
  backBackground = "bg-white",
  isFlipped: externalIsFlipped,
  onFlipChange,
}: FlipCardProps) => {
  const [internalIsFlipped, setInternalIsFlipped] = useState(false);
  
  const isFlipped = externalIsFlipped ?? internalIsFlipped;
  
  const isRawUrl = (str: string) => str.startsWith('data:') || (str.startsWith('http') && !str.includes('bg-['));
  const getStyle = (bg: string) => isRawUrl(bg) ? { backgroundImage: `url('${bg}')` } : {};
  const getClass = (bg: string) => isRawUrl(bg) ? "bg-cover bg-center" : bg;

  const handleFlip = (value: boolean) => {
    if (onFlipChange) {
      onFlipChange(value);
    } else {
      setInternalIsFlipped(value);
    }
  };

  return (
    <div className={cn("relative w-[600px] h-[750px] perspective-1000", className)}>
      <div
        className={cn(
          "relative w-full h-full transition-transform duration-700 transform-style-3d",
          isFlipped ? "rotate-y-180" : ""
        )}
      >
        {/* Front Face */}
        <div
          className={cn(
            "absolute w-full h-full backface-hidden rounded-3xl overflow-hidden border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]",
            getClass(background)
          )}
          style={getStyle(background)}
        >
          <div className="p-6 h-full flex flex-col">
            {frontContent}
          </div>
        </div>

        {/* Back Face */}
        <div
          className={cn(
            "absolute w-full h-full backface-hidden rotate-y-180 rounded-3xl overflow-hidden border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]",
            getClass(backBackground)
          )}
          style={getStyle(backBackground)}
        >
          <div className="p-6 h-full flex flex-col">
            {backContent}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlipCard;
