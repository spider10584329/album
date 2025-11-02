import { create } from 'zustand';
import { LayoutFrame, Background, Photo, AlbumProject, LayoutVersion } from '@/types';

interface EditorState {
  // Project data
  project: AlbumProject | null;
  
  // Current editing state
  frames: LayoutFrame[];
  selectedFrameIds: string[];
  background: Background;
  
  // Photos
  availablePhotos: Photo[];
  
  // UI state
  isPreviewMode: boolean;
  gridEnabled: boolean;
  zoom: number;
  
  // Actions
  setProject: (project: AlbumProject) => void;
  addFrame: (frame: LayoutFrame) => void;
  updateFrame: (id: string, updates: Partial<LayoutFrame>) => void;
  deleteFrame: (id: string) => void;
  selectFrame: (id: string, multiSelect?: boolean) => void;
  clearSelection: () => void;
  setBackground: (background: Background) => void;
  setAvailablePhotos: (photos: Photo[]) => void;
  togglePreviewMode: () => void;
  toggleGrid: () => void;
  setZoom: (zoom: number) => void;
  duplicateFrame: (id: string) => void;
  bringToFront: (id: string) => void;
  sendToBack: (id: string) => void;
  saveVersion: (name: string) => void;
}

export const useEditorStore = create<EditorState>((set, get) => ({
  project: null,
  frames: [],
  selectedFrameIds: [],
  background: {
    id: 'default',
    name: 'White',
    type: 'color',
    value: '#ffffff',
  },
  availablePhotos: [],
  isPreviewMode: false,
  gridEnabled: true,
  zoom: 1,

  setProject: (project) => set({ project }),

  addFrame: (frame) => set((state) => ({
    frames: [...state.frames, frame],
  })),

  updateFrame: (id, updates) => set((state) => ({
    frames: state.frames.map((frame) =>
      frame.id === id ? { ...frame, ...updates } : frame
    ),
  })),

  deleteFrame: (id) => set((state) => ({
    frames: state.frames.filter((frame) => frame.id !== id),
    selectedFrameIds: state.selectedFrameIds.filter((frameId) => frameId !== id),
  })),

  selectFrame: (id, multiSelect = false) => set((state) => {
    if (multiSelect) {
      const isSelected = state.selectedFrameIds.includes(id);
      return {
        selectedFrameIds: isSelected
          ? state.selectedFrameIds.filter((frameId) => frameId !== id)
          : [...state.selectedFrameIds, id],
      };
    }
    return { selectedFrameIds: [id] };
  }),

  clearSelection: () => set({ selectedFrameIds: [] }),

  setBackground: (background) => set({ background }),

  setAvailablePhotos: (photos) => set({ availablePhotos: photos }),

  togglePreviewMode: () => set((state) => ({
    isPreviewMode: !state.isPreviewMode,
  })),

  toggleGrid: () => set((state) => ({
    gridEnabled: !state.gridEnabled,
  })),

  setZoom: (zoom) => set({ zoom }),

  duplicateFrame: (id) => set((state) => {
    const frameToDuplicate = state.frames.find((f) => f.id === id);
    if (!frameToDuplicate) return state;
    
    const newFrame: LayoutFrame = {
      ...frameToDuplicate,
      id: `frame-${Date.now()}`,
      x: frameToDuplicate.x + 20,
      y: frameToDuplicate.y + 20,
      zIndex: Math.max(...state.frames.map((f) => f.zIndex)) + 1,
    };
    
    return {
      frames: [...state.frames, newFrame],
      selectedFrameIds: [newFrame.id],
    };
  }),

  bringToFront: (id) => set((state) => {
    const maxZIndex = Math.max(...state.frames.map((f) => f.zIndex));
    return {
      frames: state.frames.map((frame) =>
        frame.id === id ? { ...frame, zIndex: maxZIndex + 1 } : frame
      ),
    };
  }),

  sendToBack: (id) => set((state) => {
    const minZIndex = Math.min(...state.frames.map((f) => f.zIndex));
    return {
      frames: state.frames.map((frame) =>
        frame.id === id ? { ...frame, zIndex: minZIndex - 1 } : frame
      ),
    };
  }),

  saveVersion: (name) => set((state) => {
    if (!state.project) return state;
    
    const newVersion: LayoutVersion = {
      id: `version-${Date.now()}`,
      name,
      timestamp: Date.now(),
      frames: state.frames,
      background: state.background,
    };
    
    return {
      project: {
        ...state.project,
        versions: [...state.project.versions, newVersion],
        currentVersionId: newVersion.id,
      },
    };
  }),
}));
