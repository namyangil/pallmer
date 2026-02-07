"use client";

import React, { useState, useEffect } from "react";
import Canvas from "@/components/Canvas";
import DetailOverlay from "@/components/DetailOverlay";
import { Move } from "lucide-react";

export default function Home() {
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <main className="relative w-full h-screen overflow-hidden bg-[#f8f8f8]">
      {/* Custom Cursor */}
      <div
        className={`custom-cursor ${isHovering ? "active" : ""}`}
        style={{ left: cursorPos.x, top: cursorPos.y }}
      />

      {/* Hero UI */}
      <div className="absolute top-12 left-12 z-10 pointer-events-none">
        <h1 className="text-4xl font-bold tracking-tighter text-gray-900 mb-2">
          STATIONERY
        </h1>
        <p className="text-sm tracking-[0.2em] uppercase text-gray-400 font-medium">
          Minimalist Essentials
        </p>
      </div>

      <div className="absolute bottom-12 left-12 z-10 flex flex-col gap-2 text-gray-400">
        <div className="flex items-center gap-4">
          <div className="p-2 border border-gray-200 rounded-full">
            <Move size={16} />
          </div>
          <span className="text-xs font-medium uppercase tracking-widest">
            Drag items or the canvas
          </span>
        </div>
      </div>

      {/* Main Canvas */}
      <Canvas onSelectItem={(item) => setSelectedItem(item)} />

      {/* Detail View */}
      {selectedItem && (
        <DetailOverlay
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
        />
      )}
    </main>
  );
}
