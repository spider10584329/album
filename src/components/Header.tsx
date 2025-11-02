'use client';

import { useEditorStore } from '@/store/editorStore';
import { Save, Eye, Settings, FileText } from 'lucide-react';

export default function Header() {
  const { project, togglePreviewMode, saveVersion } = useEditorStore();

  const handleSave = () => {
    const versionName = prompt('バージョン名を入力してください', `ver${Date.now()}`);
    if (versionName) {
      saveVersion(versionName);
      alert('保存しました！');
    }
  };

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <FileText className="w-6 h-6 text-primary" />
          <h1 className="text-xl font-bold text-gray-800">Album Scrum</h1>
        </div>
        
        <div className="ml-6 flex items-center gap-2 text-sm">
          <span className="font-semibold">{project?.name || 'レイアウト'}</span>
          <span className="text-gray-400">|</span>
          <span className="text-gray-600">{project?.eventName || ''}</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => {}}
          className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md flex items-center gap-2"
        >
          <Settings className="w-4 h-4" />
          設定
        </button>
        
        <button
          onClick={togglePreviewMode}
          className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md flex items-center gap-2"
        >
          <Eye className="w-4 h-4" />
          全画面プレビュー
        </button>

        <button
          onClick={handleSave}
          className="px-6 py-2 bg-primary hover:bg-primary-hover text-white rounded-md font-medium flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          保存する
        </button>
      </div>
    </header>
  );
}
