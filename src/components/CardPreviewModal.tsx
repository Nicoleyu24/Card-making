import React, { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import FlipCard from "./FlipCard";
import DrawingCanvas from "./DrawingCanvas";
import Sticker from "./Sticker";
import { cn } from "@/lib/utils";
import Silk from "./Silk";

interface CardPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  titleFont: string;
  titleSize: number;
  titleColor: string;
  titleAlign: "left" | "center" | "right";
  background: string;
  backBackground: string;
  stickers: any[];
  frontPaths: any[];
  backPaths: any[];
}

const CardPreviewModal = ({
  isOpen,
  onClose,
  title,
  titleFont,
  titleSize,
  titleColor,
  titleAlign,
  background,
  backBackground,
  stickers,
  frontPaths,
  backPaths,
}: CardPreviewModalProps) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedSticker, setSelectedSticker] = useState<{ name: string; message: string; font?: string } | null>(null);

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-none w-screen h-screen border-none shadow-none p-0 flex flex-col items-center justify-center overflow-hidden relative bg-black">
        <div className="absolute inset-0 w-full h-full -z-10">
            <Silk color="#fce7f3" />
        </div>

        <div className="relative flex flex-col items-center scale-[0.6] sm:scale-[0.7] md:scale-[0.85] lg:scale-100 transition-transform">
            <FlipCard
                isFlipped={isFlipped}
                onFlipChange={setIsFlipped}
                background={background}
                backBackground={backBackground}
                frontContent={
                  <>
                    <DrawingCanvas
                      width={600}
                      height={750}
                      color="#000000"
                      isDrawingMode={false}
                      paths={frontPaths}
                      onPathsChange={() => {}}
                      className="z-40"
                    />
                    <div className="relative z-10 flex flex-col items-center justify-center h-full text-center p-4 pointer-events-none">
                      <h1 
                        className={cn(
                          "drop-shadow-md leading-tight break-words w-full", 
                          !isFlipped ? "pointer-events-auto" : "pointer-events-none",
                          titleFont,
                          {
                            "text-left": titleAlign === "left",
                            "text-center": titleAlign === "center",
                            "text-right": titleAlign === "right",
                          }
                        )}
                        style={{ fontSize: `${titleSize}px`, color: titleColor }}
                      >
                        {title}
                      </h1>
                    </div>
                  </>
                }
                backContent={
                  <div className="relative w-full h-full">
                    <DrawingCanvas
                      width={600}
                      height={750}
                      color="#000000"
                      isDrawingMode={false}
                      paths={backPaths}
                      onPathsChange={() => {}}
                      className="z-40"
                    />
                    <div className="absolute top-0 left-0 w-full p-4 text-center text-gray-400 font-mono text-sm pointer-events-none z-10">
                        Messages from your senders
                    </div>
                    {stickers.map((sticker) => (
                      <Sticker
                        key={sticker.id}
                        {...sticker}
                        className="cursor-pointer active:cursor-pointer hover:scale-110"
                        onMouseDown={(e) => e.stopPropagation()} 
                        onClick={() => {
                            setSelectedSticker({ name: sticker.name, message: sticker.message, font: sticker.font });
                        }}
                      />
                    ))}
                  </div>
                }
            />
            
            <Button
                variant="secondary"
                className="mt-8 rounded-full bg-white/80 hover:bg-white backdrop-blur-sm text-gray-800 font-bold border border-white/50 shadow-lg transition-all hover:scale-105 px-8"
                onClick={() => setIsFlipped(!isFlipped)}
            >
                Rotate Card
            </Button>
        </div>
        
        {/* Message Popup for Preview */}
        {selectedSticker && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={() => setSelectedSticker(null)}>
                <div 
                    className="bg-white p-8 rounded-3xl max-w-md w-full mx-4 shadow-2xl animate-in zoom-in-95 duration-200 border-4 border-black"
                    onClick={(e) => e.stopPropagation()}
                >
                    <h3 className={cn("text-2xl font-bold mb-4 text-center", selectedSticker.font)}>{selectedSticker.name} says:</h3>
                    <p className="text-xl text-center text-gray-700 leading-relaxed font-medium">"{selectedSticker.message}"</p>
                    <div className="mt-6 flex justify-center">
                        <Button onClick={() => setSelectedSticker(null)} className="rounded-full px-8 bg-black text-white hover:bg-gray-800">Close</Button>
                    </div>
                </div>
            </div>
        )}

      </DialogContent>
    </Dialog>
  );
};

export default CardPreviewModal;