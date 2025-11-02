'use client';

import { useRef, useState, useEffect } from 'react';
import { useEditorStore } from '@/store/editorStore';
import { LayoutFrame } from '@/types';
import { Trash2, Copy, RotateCw } from 'lucide-react';

interface FrameComponentProps {
  frame: LayoutFrame;
  isSelected: boolean;
  zoom: number;
}

export default function FrameComponent({ frame, isSelected, zoom }: FrameComponentProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const { updateFrame, deleteFrame, selectFrame, duplicateFrame } = useEditorStore();
  
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [resizeStart, setResizeStart] = useState({ x: 0, y: 0, width: 0, height: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (!isSelected) {
      selectFrame(frame.id, e.shiftKey);
    }
    
    setIsDragging(true);
    setDragStart({
      x: e.clientX - frame.x,
      y: e.clientY - frame.y,
    });
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging) {
      const newX = e.clientX - dragStart.x;
      const newY = e.clientY - dragStart.y;
      
      updateFrame(frame.id, {
        x: Math.round(newX / 10) * 10, // Snap to grid
        y: Math.round(newY / 10) * 10,
      });
    }
    
    if (isResizing) {
      const deltaX = e.clientX - resizeStart.x;
      const deltaY = e.clientY - resizeStart.y;
      
      updateFrame(frame.id, {
        width: Math.max(50, resizeStart.width + deltaX),
        height: Math.max(50, resizeStart.height + deltaY),
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setIsResizing(false);
  };

  const handleResizeMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsResizing(true);
    setResizeStart({
      x: e.clientX,
      y: e.clientY,
      width: frame.width,
      height: frame.height,
    });
  };

  const handleDelete = () => {
    deleteFrame(frame.id);
  };

  const handleDuplicate = () => {
    duplicateFrame(frame.id);
  };

  useEffect(() => {
    if (isDragging || isResizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, isResizing, dragStart, resizeStart]);

  const renderFrameContent = () => {
    switch (frame.type) {
      case 'photo':
        return frame.photoUrl ? (
          <img
            src={frame.photoUrl}
            alt="Photo"
            className="w-full h-full object-cover"
            draggable={false}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-400">
            写真
          </div>
        );
      
      case 'text':
        return (
          <div
            className="w-full h-full flex items-center justify-center p-2"
            style={{
              fontSize: frame.fontSize || 16,
              fontFamily: frame.fontFamily || 'Arial',
              color: frame.fontColor || '#000000',
              textAlign: frame.textAlign || 'center',
            }}
          >
            {frame.text || 'テキストを入力'}
          </div>
        );
      
      case 'decoration':
        return frame.decorationUrl ? (
          <img
            src={frame.decorationUrl}
            alt="Decoration"
            className="w-full h-full object-contain"
            draggable={false}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
            デコレーション
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div
      ref={frameRef}
      onMouseDown={handleMouseDown}
      className={`absolute cursor-move ${
        isSelected ? 'ring-2 ring-primary ring-offset-2' : ''
      }`}
      style={{
        left: frame.x,
        top: frame.y,
        width: frame.width,
        height: frame.height,
        transform: `rotate(${frame.rotation || 0}deg)`,
        zIndex: frame.zIndex,
        borderWidth: frame.borderWidth || 0,
        borderColor: frame.borderColor || '#000000',
        borderStyle: frame.borderStyle || 'solid',
        backgroundColor: frame.backgroundColor,
        opacity: frame.opacity || 1,
      }}
    >
      {renderFrameContent()}

      {/* Selection handles */}
      {isSelected && (
        <>
          {/* Resize handle */}
          <div
            onMouseDown={handleResizeMouseDown}
            className="absolute bottom-0 right-0 w-4 h-4 bg-primary cursor-nwse-resize"
            style={{ transform: 'translate(50%, 50%)' }}
          />

          {/* Action buttons */}
          <div className="absolute -top-8 left-0 flex gap-1 bg-white rounded shadow-lg p-1">
            <button
              onClick={handleDuplicate}
              className="p-1 hover:bg-gray-100 rounded"
              title="複製"
            >
              <Copy className="w-3 h-3" />
            </button>
            <button
              onClick={handleDelete}
              className="p-1 hover:bg-red-100 text-red-600 rounded"
              title="削除"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
