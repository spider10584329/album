'use client';

import { useEditorStore } from '@/store/editorStore';
import { X } from 'lucide-react';

export default function PreviewModal() {
  const { frames, background, togglePreviewMode } = useEditorStore();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center">
      <button
        onClick={togglePreviewMode}
        className="absolute top-4 right-4 p-2 bg-white rounded-full hover:bg-gray-100"
        title="閉じる"
      >
        <X className="w-6 h-6" />
      </button>

      <div className="relative max-w-[90vw] max-h-[90vh]">
        <div
          className="relative bg-white shadow-2xl"
          style={{
            width: 800,
            height: 600,
            backgroundColor: background.type === 'color' ? background.value : '#ffffff',
            backgroundImage: background.type === 'image' ? `url(${background.value})` : 'none',
            backgroundSize: 'cover',
          }}
        >
          {/* Render all frames */}
          {frames
            .sort((a, b) => a.zIndex - b.zIndex)
            .map((frame) => (
              <div
                key={frame.id}
                className="absolute"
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
                {frame.type === 'photo' && frame.photoUrl && (
                  <img
                    src={frame.photoUrl}
                    alt="Photo"
                    className="w-full h-full object-cover"
                  />
                )}
                {frame.type === 'text' && (
                  <div
                    className="w-full h-full flex items-center justify-center p-2"
                    style={{
                      fontSize: frame.fontSize || 16,
                      fontFamily: frame.fontFamily || 'Arial',
                      color: frame.fontColor || '#000000',
                      textAlign: frame.textAlign || 'center',
                    }}
                  >
                    {frame.text}
                  </div>
                )}
                {frame.type === 'decoration' && frame.decorationUrl && (
                  <img
                    src={frame.decorationUrl}
                    alt="Decoration"
                    className="w-full h-full object-contain"
                  />
                )}
              </div>
            ))}
        </div>

        <div className="mt-4 text-center text-white text-sm">
          全画面プレビューモード - モーダルでレイアウト画像だけ表示される
        </div>
      </div>
    </div>
  );
}
