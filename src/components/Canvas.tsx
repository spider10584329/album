'use client';

import { useRef, useState } from 'react';
import { useEditorStore } from '@/store/editorStore';
import FrameComponent from './FrameComponent';
import { Grid, ZoomIn, ZoomOut } from 'lucide-react';

export default function Canvas() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const {
    frames,
    background,
    gridEnabled,
    zoom,
    setZoom,
    toggleGrid,
    clearSelection,
    selectedFrameIds,
  } = useEditorStore();

  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });

  const handleCanvasClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      clearSelection();
    }
  };

  const handleZoomIn = () => {
    setZoom(Math.min(zoom + 0.1, 2));
  };

  const handleZoomOut = () => {
    setZoom(Math.max(zoom - 0.1, 0.5));
  };

  return (
    <div className="flex-1 flex flex-col bg-gray-100">
      {/* Toolbar */}
      <div className="bg-white border-b border-gray-200 px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={toggleGrid}
            className={`p-2 rounded ${
              gridEnabled ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700'
            } hover:opacity-80`}
            title="グリッド表示切替"
          >
            <Grid className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleZoomOut}
            className="p-2 rounded bg-gray-100 hover:bg-gray-200"
            title="縮小"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-sm font-medium min-w-[60px] text-center">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={handleZoomIn}
            className="p-2 rounded bg-gray-100 hover:bg-gray-200"
            title="拡大"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="flex-1 overflow-auto p-8">
        <div className="flex items-center justify-center min-h-full">
          <div
            ref={canvasRef}
            onClick={handleCanvasClick}
            className="relative bg-white shadow-lg"
            style={{
              width: 800 * zoom,
              height: 600 * zoom,
              transform: `scale(${zoom})`,
              transformOrigin: 'center center',
              backgroundColor: background.type === 'color' ? background.value : '#ffffff',
              backgroundImage: background.type === 'image' ? `url(${background.value})` : 'none',
              backgroundSize: 'cover',
            }}
          >
            {/* Grid overlay */}
            {gridEnabled && (
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundImage: `
                    linear-gradient(to right, rgba(0,0,0,0.1) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(0,0,0,0.1) 1px, transparent 1px)
                  `,
                  backgroundSize: '20px 20px',
                }}
              />
            )}

            {/* Frames */}
            {frames
              .sort((a, b) => a.zIndex - b.zIndex)
              .map((frame) => (
                <FrameComponent
                  key={frame.id}
                  frame={frame}
                  isSelected={selectedFrameIds.includes(frame.id)}
                  zoom={zoom}
                />
              ))}

            {/* No content message */}
            {frames.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                <div className="text-center">
                  <p className="text-lg mb-2">キャンバスが空です</p>
                  <p className="text-sm">左側の写真をドラッグ＆ドロップして配置</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
