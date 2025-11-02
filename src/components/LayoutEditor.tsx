'use client';

import { useEffect } from 'react';
import { useEditorStore } from '@/store/editorStore';
import Header from './Header';
import Sidebar from './Sidebar';
import Canvas from './Canvas';
import RightPanel from './RightPanel';
import PreviewModal from './PreviewModal';
import { mockPhotos, mockProject } from '@/utils/mockData';

export default function LayoutEditor() {
  const { setProject, setAvailablePhotos, isPreviewMode } = useEditorStore();

  useEffect(() => {
    // Initialize with mock data
    setProject(mockProject);
    setAvailablePhotos(mockPhotos);
  }, [setProject, setAvailablePhotos]);

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <Header />
      
      <div className="flex-1 flex overflow-hidden">
        <Sidebar />
        
        <main className="flex-1 flex flex-col overflow-hidden">
          <Canvas />
        </main>
        
        <RightPanel />
      </div>

      {isPreviewMode && <PreviewModal />}
    </div>
  );
}
