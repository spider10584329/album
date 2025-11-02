'use client';

import { useState } from 'react';
import { useEditorStore } from '@/store/editorStore';
import { templates, backgrounds, decorations } from '@/utils/mockData';
import { LayoutFrame } from '@/types';
import { Type, Image as ImageIcon, Sparkles } from 'lucide-react';

type TabType = 'template' | 'background' | 'text' | 'decoration';

export default function RightPanel() {
  const [activeTab, setActiveTab] = useState<TabType>('template');
  const { addFrame, setBackground, frames } = useEditorStore();

  const handleTemplateSelect = (template: typeof templates[0]) => {
    // Clear existing frames and apply template
    const newFrames: LayoutFrame[] = template.frames.map((frameTemplate, index) => ({
      ...frameTemplate,
      id: `frame-${Date.now()}-${index}`,
    }));

    // In a real app, we would replace frames. For now, just add them
    newFrames.forEach((frame) => addFrame(frame));
  };

  const handleBackgroundSelect = (bg: typeof backgrounds[0]) => {
    setBackground(bg);
  };

  const handleAddTextFrame = () => {
    const newFrame: LayoutFrame = {
      id: `frame-${Date.now()}`,
      type: 'text',
      x: 200,
      y: 200,
      width: 200,
      height: 100,
      rotation: 0,
      zIndex: frames.length + 1,
      text: 'テキストを入力',
      fontSize: 24,
      fontFamily: 'Noto Sans JP',
      fontColor: '#000000',
      textAlign: 'center',
    };
    addFrame(newFrame);
  };

  const handleAddDecoration = (deco: typeof decorations[0]) => {
    const newFrame: LayoutFrame = {
      id: `frame-${Date.now()}`,
      type: 'decoration',
      x: 300,
      y: 300,
      width: 100,
      height: 100,
      rotation: 0,
      zIndex: frames.length + 1,
      decorationType: deco.category,
      decorationUrl: deco.imageUrl,
    };
    addFrame(newFrame);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'template':
        return (
          <div className="p-4">
            <h3 className="font-semibold mb-3">テンプレート</h3>
            <div className="grid grid-cols-2 gap-3">
              {templates.map((template) => (
                <button
                  key={template.id}
                  onClick={() => handleTemplateSelect(template)}
                  className="aspect-[4/3] bg-gray-100 rounded-lg overflow-hidden hover:ring-2 hover:ring-primary transition-all"
                >
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-sm font-medium">{template.name}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        );

      case 'background':
        return (
          <div className="p-4">
            <h3 className="font-semibold mb-3">背景</h3>
            <div className="space-y-2">
              <button
                onClick={() => {}}
                className="w-full px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded text-sm font-medium"
              >
                アップロード
              </button>
              <div className="flex gap-2">
                <button className="flex-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded text-sm">
                  絞り込み
                </button>
                <button className="flex-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded text-sm">
                  並び替え
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-4">
              {backgrounds.map((bg) => (
                <button
                  key={bg.id}
                  onClick={() => handleBackgroundSelect(bg)}
                  className="aspect-square rounded-lg overflow-hidden hover:ring-2 hover:ring-primary transition-all"
                  style={{
                    backgroundColor: bg.type === 'color' ? bg.value : '#ffffff',
                  }}
                >
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-xs font-medium">{bg.name}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        );

      case 'text':
        return (
          <div className="p-4">
            <h3 className="font-semibold mb-3">テキスト・画像フレーム</h3>
            <button
              onClick={handleAddTextFrame}
              className="w-full px-4 py-3 bg-primary hover:bg-primary-hover text-white rounded-lg font-medium flex items-center justify-center gap-2"
            >
              <Type className="w-5 h-5" />
              テキスト追加
            </button>
            <button
              onClick={() => {}}
              className="w-full px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium mt-2 flex items-center justify-center gap-2"
            >
              <ImageIcon className="w-5 h-5" />
              画像フレーム追加
            </button>
          </div>
        );

      case 'decoration':
        return (
          <div className="p-4">
            <h3 className="font-semibold mb-3">デコレーション</h3>
            <div className="mb-4">
              <select className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm">
                <option>スタンプ</option>
                <option>フレーム</option>
                <option>素材画像</option>
              </select>
            </div>
            <div className="mb-4">
              <button className="w-full px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded text-sm font-medium">
                アップロード
              </button>
              <div className="flex gap-2 mt-2">
                <button className="flex-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded text-sm">
                  絞り込み
                </button>
                <button className="flex-1 px-3 py-2 bg-gray-100 hover:bg-gray-200 rounded text-sm">
                  並び替え
                </button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {decorations.map((deco) => (
                <button
                  key={deco.id}
                  onClick={() => handleAddDecoration(deco)}
                  className="aspect-square bg-gray-100 rounded-lg overflow-hidden hover:ring-2 hover:ring-primary transition-all flex items-center justify-center"
                >
                  <Sparkles className="w-8 h-8 text-gray-400" />
                </button>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <aside className="w-80 bg-white border-l border-gray-200 flex flex-col">
      {/* Tabs */}
      <div className="border-b border-gray-200">
        <div className="flex">
          <button
            onClick={() => setActiveTab('template')}
            className={`flex-1 px-4 py-3 text-sm font-medium ${
              activeTab === 'template'
                ? 'border-b-2 border-primary text-primary'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            テンプレート
          </button>
          <button
            onClick={() => setActiveTab('background')}
            className={`flex-1 px-4 py-3 text-sm font-medium ${
              activeTab === 'background'
                ? 'border-b-2 border-primary text-primary'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            背景
          </button>
        </div>
        <div className="flex">
          <button
            onClick={() => setActiveTab('text')}
            className={`flex-1 px-4 py-3 text-sm font-medium ${
              activeTab === 'text'
                ? 'border-b-2 border-primary text-primary'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            テキスト
          </button>
          <button
            onClick={() => setActiveTab('decoration')}
            className={`flex-1 px-4 py-3 text-sm font-medium ${
              activeTab === 'decoration'
                ? 'border-b-2 border-primary text-primary'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            デコレーション
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {renderContent()}
      </div>
    </aside>
  );
}
