import React, { useRef } from "react";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload } from "lucide-react";

interface BackgroundPickerProps {
  onSelect: (background: string) => void;
  currentBackground?: string;
}

const gradients = [
  "bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-400",
  "bg-gradient-to-tr from-yellow-200 via-green-200 to-green-500",
  "bg-gradient-to-bl from-blue-200 via-cyan-200 to-blue-500",
  "bg-gradient-to-r from-rose-400 to-orange-300",
  "bg-gradient-to-tl from-fuchsia-300 via-violet-400 to-purple-500",
  "bg-gradient-to-b from-gray-900 to-gray-600 bg-gradient-to-r",
  "bg-[url('https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=300&q=80')] bg-cover bg-center",
  "bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&q=80')] bg-cover bg-center",
  "bg-[url('https://images.unsplash.com/photo-1557683316-973673baf926?w=300&q=80')] bg-cover bg-center",
];

const solidColors = [
  "bg-pink-400",
  "bg-lime-400",
  "bg-blue-400",
  "bg-yellow-400",
  "bg-purple-400",
  "bg-orange-400",
  "bg-red-400",
  "bg-teal-400",
];

const images = [
  "bg-[url('https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?w=300&q=80')] bg-cover bg-center",
  "bg-[url('https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=300&q=80')] bg-cover bg-center",
  "bg-[url('https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=300&q=80')] bg-cover bg-center",
  "bg-[url('https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=300&q=80')] bg-cover bg-center",
  "bg-[url('https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=300&q=80')] bg-cover bg-center",
  "bg-[url('https://images.unsplash.com/photo-1519834785169-98be25ec3f84?w=300&q=80')] bg-cover bg-center",
];

const BackgroundPicker = ({ onSelect, currentBackground }: BackgroundPickerProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        // Pass the raw data URL for the parent component to handle
        onSelect(result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="w-full">
      <h3 className="text-xs font-bold mb-3 text-gray-500 uppercase tracking-wider">Background</h3>
      
      <Tabs defaultValue="gradients" className="w-full">
        <TabsList className="w-full grid grid-cols-4 mb-4 bg-gray-100/50 p-1 h-auto rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          <TabsTrigger value="gradients" className="text-xs rounded-lg data-[state=active]:bg-black data-[state=active]:text-white">Gradients</TabsTrigger>
          <TabsTrigger value="colors" className="text-xs rounded-lg data-[state=active]:bg-black data-[state=active]:text-white">Colors</TabsTrigger>
          <TabsTrigger value="images" className="text-xs rounded-lg data-[state=active]:bg-black data-[state=active]:text-white">Images</TabsTrigger>
          <TabsTrigger value="upload" className="text-xs rounded-lg data-[state=active]:bg-black data-[state=active]:text-white">Upload</TabsTrigger>
        </TabsList>
        
        <TabsContent value="gradients">
          <div className="grid grid-cols-4 gap-3">
            {gradients.map((bg, index) => (
              <button
                key={index}
                className={cn(
                  "w-10 h-10 rounded-full border-2 border-transparent hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2",
                  bg,
                  currentBackground === bg && "border-black ring-2 ring-black ring-offset-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                )}
                onClick={() => onSelect(bg)}
              />
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="colors">
          <div className="grid grid-cols-4 gap-3">
            {solidColors.map((bg, index) => (
              <button
                key={index}
                className={cn(
                  "w-10 h-10 rounded-full border-2 border-transparent hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2",
                  bg,
                  currentBackground === bg && "border-black ring-2 ring-black ring-offset-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                )}
                onClick={() => onSelect(bg)}
              />
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="images">
          <div className="grid grid-cols-4 gap-2">
            {images.map((bg, index) => (
              <button
                key={index}
                className={cn(
                  "w-10 h-10 rounded-full border-2 border-transparent hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2",
                  bg,
                  currentBackground === bg && "border-black ring-2 ring-black ring-offset-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                )}
                onClick={() => onSelect(bg)}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="upload">
          <div className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-xl hover:border-black transition-colors cursor-pointer bg-gray-50" onClick={() => fileInputRef.current?.click()}>
            <Upload className="w-8 h-8 text-gray-400 mb-2" />
            <span className="text-xs font-bold text-gray-500">Click to upload</span>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/png"
              onChange={handleFileUpload}
            />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default BackgroundPicker;
