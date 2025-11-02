'use client';

import { useState } from 'react';
import { useEditorStore } from '@/store/editorStore';
import { mockPhotos } from '@/utils/mockData';
import { Search, Upload } from 'lucide-react';

export default function Sidebar() {
  const { addFrame, frames } = useEditorStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [uploadType, setUploadType] = useState<'ai' | 'manual'>('manual');

  const filteredPhotos = mockPhotos.filter((photo) =>
    photo.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handlePhotoClick = (photo: typeof mockPhotos[0]) => {
    // Add photo frame to canvas
    const newFrame = {
      id: `frame-${Date.now()}`,
      type: 'photo' as const,
      x: 100 + (frames.length * 20) % 200,
      y: 100 + (frames.length * 20) % 200,
      width: 200,
      height: 150,
      rotation: 0,
      zIndex: frames.length + 1,
      photoId: photo.id,
      photoUrl: photo.url,
    };
    addFrame(newFrame);
  };

  const handleUpload = () => {
    alert('画像アップロード機能（APIと連携）');
  };

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-lg font-bold text-gray-800 mb-3">候補BOX</h2>
        
        <div className="flex gap-2 mb-3">
          <button
            onClick={handleUpload}
            className="flex-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded text-sm font-medium"
          >
            AIおまかせ中申し込み
          </button>
        </div>

        <div className="flex gap-2 mb-3">
          <button
            onClick={handleUpload}
            className="flex-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded text-sm"
          >
            自動流し込み
          </button>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleUpload}
            className="flex-1 px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded text-sm flex items-center justify-center gap-1"
          >
            <Upload className="w-4 h-4" />
            絞り込み
          </button>
          <button
            onClick={handleUpload}
            className="flex-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded text-sm"
          >
            並び替え
          </button>
        </div>
      </div>

      <div className="p-4 border-b border-gray-200">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="写真を検索..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="grid grid-cols-2 gap-3">
          {filteredPhotos.map((photo) => (
            <div
              key={photo.id}
              onClick={() => handlePhotoClick(photo)}
              className="relative aspect-square rounded-lg overflow-hidden cursor-pointer border-2 border-transparent hover:border-primary transition-all group"
            >
              <img
                src={photo.thumbnailUrl}
                alt={photo.id}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all flex items-center justify-center">
                <Search className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="absolute bottom-1 right-1 bg-gray-800 text-white text-xs px-2 py-1 rounded">
                認証済
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
