import React, { useState, useRef, useEffect } from "react";
import FlipCard from "./FlipCard";
import BackgroundPicker from "./BackgroundPicker";
import Sticker from "./Sticker";
import FontPicker from "./FontPicker";
import MessageModal from "./MessageModal";
import AddStickerModal from "./AddStickerModal";
import CardPreviewModal from "./CardPreviewModal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { HexColorPicker } from "react-colorful";
import { Plus, Share2, AlignLeft, AlignCenter, AlignRight, Trash2, Pen, Undo, Users, Send, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { Switch } from "@/components/ui/switch";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useToast } from "@/components/ui/use-toast";
import DrawingCanvas from "./DrawingCanvas";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

function Home() {
  const { toast } = useToast();
  const [title, setTitle] = useState("25th Birthday");
  const [titleFont, setTitleFont] = useState("font-fancy");
  const [titleSize, setTitleSize] = useState(60);
  const [titleColor, setTitleColor] = useState("#FFFFFF");
  const [titleAlign, setTitleAlign] = useState<"left" | "center" | "right">("center");
  const [background, setBackground] = useState("bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-400");
  const [backBackground, setBackBackground] = useState("bg-white");
  const [isFlipped, setIsFlipped] = useState(false);
  
  // Drawing State
  const [penColor, setPenColor] = useState("#000000");
  const [isDrawingMode, setIsDrawingMode] = useState(false);
  const [frontPaths, setFrontPaths] = useState<any[]>([]);
  const [backPaths, setBackPaths] = useState<any[]>([]);
  
  const [stickers, setStickers] = useState([
    { id: 1, name: "Alex", message: "Happy Birthday! Have a blast!", x: 50, y: 100, rotation: -5, color: "bg-lime-300", font: "font-sans" },
    { id: 2, name: "Sam", message: "Wish I could be there!", x: 200, y: 150, rotation: 10, color: "bg-pink-300", font: "font-serif" },
  ]);

  const [selectedSticker, setSelectedSticker] = useState<{ name: string; message: string; font?: string } | null>(null);
  const [isAddingSticker, setIsAddingSticker] = useState(false);

  const [draggingSticker, setDraggingSticker] = useState<{
    id: number;
    startX: number;
    startY: number;
    initialX: number;
    initialY: number;
  } | null>(null);

  const [stickerToDelete, setStickerToDelete] = useState<number | null>(null);
  const [isOverTrash, setIsOverTrash] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const isDraggingRef = useRef(false);
  const dragStartPosRef = useRef({ x: 0, y: 0 });
  const cardBackRef = useRef<HTMLDivElement>(null);

  const handleAddStickerClick = () => {
    setIsAddingSticker(true);
  };

  const handleSaveSticker = (name: string, message: string, color: string, font: string) => {
    const newSticker = {
      id: Date.now(),
      name,
      message,
      x: Math.random() * 200 + 50,
      y: Math.random() * 300 + 50,
      rotation: Math.random() * 30 - 15,
      color,
      font,
    };
    setStickers([...stickers, newSticker]);
  };

  const handleStickerDragStart = (e: React.MouseEvent | React.TouchEvent, id: number, x: number, y: number) => {
    isDraggingRef.current = false;
    
    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = (e as React.MouseEvent).clientX;
      clientY = (e as React.MouseEvent).clientY;
    }

    dragStartPosRef.current = { x: clientX, y: clientY };
    setDraggingSticker({
      id,
      startX: clientX,
      startY: clientY,
      initialX: x,
      initialY: y,
    });
  };

  useEffect(() => {
    if (!draggingSticker) return;

    const handleMove = (clientX: number, clientY: number) => {
      const dist = Math.hypot(clientX - dragStartPosRef.current.x, clientY - dragStartPosRef.current.y);
      if (dist > 5) {
        isDraggingRef.current = true;
      }

      const deltaX = clientX - draggingSticker.startX;
      const deltaY = clientY - draggingSticker.startY;

      if (cardBackRef.current) {
        const rect = cardBackRef.current.getBoundingClientRect();
        
        // Trash zone: bottom 100px, centered 100px width
        const trashZoneHeight = 120;
        const trashZoneWidth = 120;
        const centerX = rect.left + rect.width / 2;
        const bottomY = rect.bottom;
        
        const isInTrashZone = 
          clientY > bottomY - trashZoneHeight && 
          clientY < bottomY &&
          clientX > centerX - trashZoneWidth / 2 && 
          clientX < centerX + trashZoneWidth / 2;
          
        setIsOverTrash(isInTrashZone);
      }

      // Calculate new position
      let newX = draggingSticker.initialX + deltaX;
      let newY = draggingSticker.initialY + deltaY;

      // Boundary checks to keep sticker inside the card
      if (cardBackRef.current) {
        const rect = cardBackRef.current.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          const maxX = rect.width - 20; // Keep at least 20px visible
          const maxY = rect.height - 20;
          newX = Math.max(0, Math.min(newX, maxX));
          newY = Math.max(0, Math.min(newY, maxY));
        }
      }

      setStickers(prev => prev.map(s => 
        s.id === draggingSticker.id 
          ? { ...s, x: newX, y: newY }
          : s
      ));
    };

    const handleMouseMove = (e: MouseEvent) => {
      e.preventDefault();
      handleMove(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      handleMove(e.touches[0].clientX, e.touches[0].clientY);
    };

    const handleEnd = (clientX: number, clientY: number) => {
      let shouldDelete = false;
      if (cardBackRef.current) {
        const rect = cardBackRef.current.getBoundingClientRect();
        
        const trashZoneHeight = 120;
        const trashZoneWidth = 120;
        const centerX = rect.left + rect.width / 2;
        const bottomY = rect.bottom;
        
        shouldDelete = 
          clientY > bottomY - trashZoneHeight && 
          clientY < bottomY &&
          clientX > centerX - trashZoneWidth / 2 && 
          clientX < centerX + trashZoneWidth / 2;
      }

      if (shouldDelete) {
        setStickerToDelete(draggingSticker.id);
      }
      setDraggingSticker(null);
      setIsOverTrash(false);
    };

    const handleMouseUp = (e: MouseEvent) => {
      handleEnd(e.clientX, e.clientY);
    };

    const handleTouchEnd = (e: TouchEvent) => {
      // For touch end, we use the last known position or changed touches
      const touch = e.changedTouches[0];
      handleEnd(touch.clientX, touch.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: false });
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', handleTouchEnd);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [draggingSticker]);

  const handleConfirmDelete = () => {
    if (stickerToDelete) {
      setStickers(stickers.filter(s => s.id !== stickerToDelete));
      setStickerToDelete(null);
    }
  };

  const handleUndo = () => {
    if (isFlipped) {
      setBackPaths(prev => prev.slice(0, -1));
    } else {
      setFrontPaths(prev => prev.slice(0, -1));
    }
  };

  const canUndo = isDrawingMode && (isFlipped ? backPaths.length > 0 : frontPaths.length > 0);

  const handleShareCollaborators = () => {
    navigator.clipboard.writeText("https://ba875c34-759a-4496-866d-352ce2ed2d18.canvases.tempo.build");
    toast({
      description: "Edit link is copied",
      duration: 5000,
    });
  };

  const handleSendCard = () => {
    navigator.clipboard.writeText("https://ba875c34-759a-4496-866d-352ce2ed2d18.canvases.tempo.build");
    toast({
      description: "the prototype link is copied. You can present the card to the receiver",
      duration: 10000,
    });
  };

  return (
    <div 
      className="min-h-screen w-full bg-gradient-to-br from-rose-100 via-purple-100 to-cyan-100 flex flex-col items-center justify-center p-8 font-sans"
    >
      {/* Header */}
      <header className="w-full max-w-6xl flex justify-between items-center mb-12">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-400 rounded-full flex items-center justify-center text-white font-bold text-xl">V</div>
          <h1 className="text-3xl font-black tracking-tighter uppercase">VibeCard</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button 
            className="bg-white text-black hover:bg-gray-100 rounded-full w-10 h-10 p-0 font-bold shadow-lg hover:translate-y-1 hover:shadow-md transition-all flex items-center justify-center border border-gray-200"
            onClick={() => setIsPreviewOpen(true)}
          >
            <Play className="h-4 w-4 fill-black ml-0.5" />
          </Button>
          <Popover>
            <PopoverTrigger asChild>
              <Button className="bg-black text-white hover:bg-gray-800 rounded-full px-6 font-bold shadow-lg hover:translate-y-1 hover:shadow-md transition-all">
                <Share2 className="mr-2 h-4 w-4" /> Share
              </Button>
            </PopoverTrigger>
          <PopoverContent className="w-72 p-2" align="end">
            <div className="flex flex-col gap-2">
              <Button variant="ghost" className="justify-start w-full font-medium" onClick={handleShareCollaborators}>
                <Users className="mr-2 h-4 w-4" /> Share with collaborators
              </Button>
              <Button className="justify-start w-full font-bold bg-black text-white hover:bg-gray-800" onClick={handleSendCard}>
                <Send className="mr-2 h-4 w-4" /> Send the card
              </Button>
            </div>
          </PopoverContent>
        </Popover>
        </div>
      </header>

      <div className="flex flex-col lg:flex-row gap-6 items-start justify-center w-full max-w-6xl">
        {/* Controls - Left Side */}
        <div className="w-full lg:w-auto lg:min-w-[340px] flex flex-col gap-6">
          <div className="bg-white/50 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-white/60">
            <h3 className="text-xl font-black mb-2 uppercase">How it works</h3>
            <ul className="list-disc list-inside font-medium space-y-2 text-gray-700">
              <li>Customize the card</li>
              <li>Share with others</li>
              <li>Watch it fill up!</li>
              <li>Send it to the lucky one ❤️</li>
            </ul>
          </div>

          {!isFlipped ? (
            <>
              <div className="bg-white/50 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-white/60">
                <h3 className="text-xs font-bold mb-3 text-gray-500 uppercase tracking-wider">Card Title</h3>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="border-gray-200 bg-white/50 rounded-xl font-bold text-lg focus-visible:ring-black mb-6"
                />
                
                <div className="mb-6 space-y-3">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Font Size</label>
                    <span className="text-xs font-bold text-gray-500">{titleSize}px</span>
                  </div>
                  <Slider
                    value={[titleSize]}
                    onValueChange={(value) => setTitleSize(value[0])}
                    min={5}
                    max={100}
                    step={1}
                    className="py-2"
                  />
                </div>

                <div className="mb-6">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 block">Alignment</label>
                  <div className="flex bg-white/50 rounded-xl p-1 border border-gray-200">
                    <button
                      onClick={() => setTitleAlign("left")}
                      className={cn(
                        "flex-1 p-2 rounded-lg transition-all flex justify-center",
                        titleAlign === "left" ? "bg-white shadow-sm text-black" : "text-gray-400 hover:text-gray-600"
                      )}
                    >
                      <AlignLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setTitleAlign("center")}
                      className={cn(
                        "flex-1 p-2 rounded-lg transition-all flex justify-center",
                        titleAlign === "center" ? "bg-white shadow-sm text-black" : "text-gray-400 hover:text-gray-600"
                      )}
                    >
                      <AlignCenter className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setTitleAlign("right")}
                      className={cn(
                        "flex-1 p-2 rounded-lg transition-all flex justify-center",
                        titleAlign === "right" ? "bg-white shadow-sm text-black" : "text-gray-400 hover:text-gray-600"
                      )}
                    >
                      <AlignRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <FontPicker currentFont={titleFont} onSelect={setTitleFont} />

                <div className="mt-6">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 block">Title Color</label>
                  <div className="flex flex-col gap-3">
                    <HexColorPicker color={titleColor} onChange={setTitleColor} style={{ width: '100%', height: '150px' }} />
                    <div className="flex items-center gap-2 bg-white/50 rounded-lg p-2 border border-gray-200">
                      <div className="w-6 h-6 rounded-full border border-gray-300 shadow-sm" style={{ backgroundColor: titleColor }} />
                      <span className="text-xs font-mono text-gray-500">HEX</span>
                      <input 
                        type="text" 
                        value={titleColor} 
                        onChange={(e) => setTitleColor(e.target.value)}
                        className="flex-1 bg-transparent text-sm font-mono font-bold uppercase focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white/50 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-white/60">
                 <h3 className="text-xs font-bold mb-3 text-gray-500 uppercase tracking-wider">Front Background</h3>
                 <BackgroundPicker onSelect={setBackground} currentBackground={background} />
              </div>
            </>
          ) : (
            <div className="bg-white/50 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-white/60">
               <h3 className="text-xs font-bold mb-3 text-gray-500 uppercase tracking-wider">Back Background</h3>
               <BackgroundPicker onSelect={setBackBackground} currentBackground={backBackground} />
            </div>
          )}

          <div className="bg-white/50 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-white/60">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Pen className="w-4 h-4 text-gray-500" />
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Pen Tool</h3>
              </div>
              <Switch checked={isDrawingMode} onCheckedChange={setIsDrawingMode} />
            </div>
            
            {isDrawingMode && (
              <div className="animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="flex flex-col gap-3">
                  <HexColorPicker color={penColor} onChange={setPenColor} style={{ width: '100%', height: '150px' }} />
                  <div className="flex items-center gap-2 bg-white/50 rounded-lg p-2 border border-gray-200">
                    <div className="w-6 h-6 rounded-full border border-gray-300 shadow-sm" style={{ backgroundColor: penColor }} />
                    <span className="text-xs font-mono text-gray-500">HEX</span>
                    <input 
                      type="text" 
                      value={penColor} 
                      onChange={(e) => setPenColor(e.target.value)}
                      className="flex-1 bg-transparent text-sm font-mono font-bold uppercase focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Main Card Area - Center */}
        <div className="flex-1 flex flex-col justify-center items-center min-h-[600px] mt-[-40px]">
          
          {/* Undo Button */}
          <div className="h-12 mb-4 flex items-end w-full justify-center">
            {canUndo && (
              <Button 
                onClick={handleUndo}
                variant="outline" 
                className="rounded-full bg-white/80 backdrop-blur-sm border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-1 hover:shadow-none transition-all font-bold animate-in fade-in slide-in-from-bottom-2"
              >
                <Undo className="w-4 h-4 mr-2" />
                Undo
              </Button>
            )}
          </div>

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
                  color={penColor}
                  isDrawingMode={isDrawingMode && !isFlipped}
                  paths={frontPaths}
                  onPathsChange={setFrontPaths}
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
              <div 
                ref={cardBackRef}
                className="relative w-full h-full"
              >
                <DrawingCanvas
                  width={600}
                  height={750}
                  color={penColor}
                  isDrawingMode={isDrawingMode && isFlipped}
                  paths={backPaths}
                  onPathsChange={setBackPaths}
                  className="z-40"
                />
                <div className="absolute top-0 left-0 w-full p-4 text-center text-gray-400 font-mono text-sm pointer-events-none z-10">
                  Messages from your senders
                </div>
                {stickers.map((sticker) => (
                  <Sticker
                    key={sticker.id}
                    {...sticker}
                    onMouseDown={(e) => handleStickerDragStart(e, sticker.id, sticker.x, sticker.y)}
                    onTouchStart={(e) => handleStickerDragStart(e, sticker.id, sticker.x, sticker.y)}
                    onClick={() => {
                      if (!isDraggingRef.current) {
                        setSelectedSticker({ name: sticker.name, message: sticker.message, font: sticker.font });
                      }
                    }}
                  />
                ))}
                
                {draggingSticker && (
                  <div 
                    className={cn(
                      "absolute bottom-10 left-1/2 -translate-x-1/2 transition-all duration-200 z-20 p-4 rounded-full flex flex-col items-center justify-center",
                      isOverTrash ? "bg-red-100 scale-125 shadow-xl border-2 border-red-200" : "bg-white/80 border border-gray-200"
                    )}
                  >
                    <Trash2 className={cn("w-8 h-8", isOverTrash ? "text-red-500" : "text-gray-400")} />
                    {isOverTrash && <span className="text-[10px] font-bold text-red-500 uppercase mt-1">Drop to delete</span>}
                  </div>
                )}

                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddStickerClick();
                  }}
                  className="absolute bottom-4 left-4 rounded-full w-12 h-12 bg-black text-white hover:bg-gray-800 shadow-lg hover:scale-105 transition-all z-10"
                >
                  <Plus className="h-6 w-6" />
                </Button>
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
      </div>

      {/* Modals */}
      <MessageModal
        isOpen={!!selectedSticker}
        onClose={() => setSelectedSticker(null)}
        message={selectedSticker?.message || ""}
        author={selectedSticker?.name || ""}
        font={selectedSticker?.font}
      />

      <AddStickerModal
        isOpen={isAddingSticker}
        onClose={() => setIsAddingSticker(false)}
        onAdd={handleSaveSticker}
      />

      <AlertDialog open={!!stickerToDelete} onOpenChange={(open) => !open && setStickerToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure to delete?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete this signature from the card.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmDelete} className="bg-red-500 hover:bg-red-600">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <CardPreviewModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        title={title}
        titleFont={titleFont}
        titleSize={titleSize}
        titleColor={titleColor}
        titleAlign={titleAlign}
        background={background}
        backBackground={backBackground}
        stickers={stickers}
        frontPaths={frontPaths}
        backPaths={backPaths}
      />
    </div>
  );
}

export default Home;
