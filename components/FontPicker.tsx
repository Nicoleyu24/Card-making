import React from "react";
import { cn } from "@/lib/utils";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

export const fontOptions = [
  { name: "Classic", value: "font-sans", family: "Inter, sans-serif" },
  { name: "Eclectic", value: "font-serif", family: "'Playfair Display', serif" },
  { name: "Fancy", value: "font-fancy", family: "'Great Vibes', cursive" },
  { name: "Literary", value: "font-literary", family: "'Lora', serif" },
  { name: "Digital", value: "font-digital", family: "'Press Start 2P', cursive" },
  { name: "Elegant", value: "font-elegant", family: "'Montserrat', sans-serif" },
  { name: "Charlotte", value: "font-charlotte", family: "'Sacramento', cursive" },
  { name: "Montserrat", value: "font-montserrat", family: "'Montserrat', sans-serif" },
  { name: "Poppins", value: "font-poppins", family: "'Poppins', sans-serif" },
];

interface FontPickerProps {
  currentFont: string;
  onSelect: (font: string) => void;
}

const FontPicker = ({ currentFont, onSelect }: FontPickerProps) => {
  return (
    <div className="w-full">
      <h3 className="text-xs font-bold mb-3 text-gray-500 uppercase tracking-wider">Typography</h3>
      <ScrollArea className="w-full whitespace-nowrap pb-2">
        <div className="flex space-x-2">
          {fontOptions.map((font) => (
            <button
              type="button"
              key={font.name}
              onClick={() => onSelect(font.value)}
              className={cn(
                "px-4 py-2 rounded-full text-sm transition-all border",
                currentFont === font.value
                  ? "bg-black text-white border-black shadow-md"
                  : "bg-gray-100 text-gray-800 border-transparent hover:bg-gray-200"
              )}
              style={{ fontFamily: font.family }}
            >
              {font.name}
            </button>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  );
};

export default FontPicker;
