import React, { useRef, useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface Point {
  x: number;
  y: number;
}

interface Path {
  points: Point[];
  color: string;
  width: number;
}

interface DrawingCanvasProps {
  width: number;
  height: number;
  color: string;
  brushSize?: number;
  isDrawingMode: boolean;
  paths: Path[];
  onPathsChange: (paths: Path[]) => void;
  className?: string;
}

const DrawingCanvas = ({
  width,
  height,
  color,
  brushSize = 5,
  isDrawingMode,
  paths,
  onPathsChange,
  className,
}: DrawingCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const currentPathRef = useRef<Point[]>([]);

  // Draw all paths
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Set line style
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Draw saved paths
    paths.forEach((path) => {
      if (path.points.length < 2) return;

      ctx.beginPath();
      ctx.strokeStyle = path.color;
      ctx.lineWidth = path.width;

      ctx.moveTo(path.points[0].x, path.points[0].y);
      for (let i = 1; i < path.points.length; i++) {
        ctx.lineTo(path.points[i].x, path.points[i].y);
      }
      ctx.stroke();
    });
  }, [paths, width, height]);

  const getCoordinates = (e: React.MouseEvent | React.TouchEvent): Point | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;

    const rect = canvas.getBoundingClientRect();
    let clientX, clientY;

    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = (e as React.MouseEvent).clientX;
      clientY = (e as React.MouseEvent).clientY;
    }

    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawingMode) return;
    e.preventDefault(); // Prevent scrolling on touch

    const point = getCoordinates(e);
    if (!point) return;

    setIsDrawing(true);
    currentPathRef.current = [point];
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || !isDrawingMode) return;
    e.preventDefault();

    const point = getCoordinates(e);
    if (!point) return;

    currentPathRef.current.push(point);

    // Draw current path in real-time
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (ctx && currentPathRef.current.length >= 2) {
      const points = currentPathRef.current;
      const lastPoint = points[points.length - 2];
      const newPoint = points[points.length - 1];

      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = brushSize;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.moveTo(lastPoint.x, lastPoint.y);
      ctx.lineTo(newPoint.x, newPoint.y);
      ctx.stroke();
    }
  };

  const stopDrawing = () => {
    if (!isDrawing) return;

    setIsDrawing(false);

    if (currentPathRef.current.length > 0) {
      const newPath: Path = {
        points: currentPathRef.current,
        color,
        width: brushSize,
      };
      onPathsChange([...paths, newPath]);
    }
    currentPathRef.current = [];
  };

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      className={cn(
        "absolute top-0 left-0 w-full h-full touch-none",
        isDrawingMode ? "cursor-crosshair pointer-events-auto" : "pointer-events-none",
        className
      )}
      onMouseDown={startDrawing}
      onMouseMove={draw}
      onMouseUp={stopDrawing}
      onMouseLeave={stopDrawing}
      onTouchStart={startDrawing}
      onTouchMove={draw}
      onTouchEnd={stopDrawing}
    />
  );
};

export default DrawingCanvas;
