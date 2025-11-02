import { Photo, AlbumProject, Background, Decoration, LayoutTemplate } from '@/types';

// Mock photos from Album Scrum
export const mockPhotos: Photo[] = Array.from({ length: 20 }, (_, i) => ({
  id: `photo-${i + 1}`,
  url: `https://picsum.photos/800/600?random=${i + 1}`,
  thumbnailUrl: `https://picsum.photos/200/150?random=${i + 1}`,
  width: 800,
  height: 600,
  selected: false,
}));

// Mock project
export const mockProject: AlbumProject = {
  id: 'project-1',
  name: 'レイアウト - ver1',
  eventName: 'P11-12 運動会',
  pageCount: 24,
  currentPage: 1,
  versions: [],
  currentVersionId: '',
};

// Background options
export const backgrounds: Background[] = [
  { id: 'bg-1', name: '白', type: 'color', value: '#ffffff' },
  { id: 'bg-2', name: 'ベージュ', type: 'color', value: '#f5f5dc' },
  { id: 'bg-3', name: '水色', type: 'color', value: '#e0f7fa' },
  { id: 'bg-4', name: 'ピンク', type: 'color', value: '#fce4ec' },
  { id: 'bg-5', name: '黄色', type: 'color', value: '#fff9c4' },
  { id: 'bg-6', name: 'グリーン', type: 'color', value: '#e8f5e9' },
];

// Layout templates
export const templates: LayoutTemplate[] = [
  {
    id: 'template-1',
    name: '中面1',
    thumbnailUrl: '/templates/template1.png',
    category: '中面',
    frames: [
      { type: 'photo', x: 50, y: 50, width: 300, height: 200, rotation: 0, zIndex: 1 },
      { type: 'photo', x: 370, y: 50, width: 200, height: 200, rotation: 0, zIndex: 1 },
      { type: 'photo', x: 50, y: 270, width: 200, height: 150, rotation: 0, zIndex: 1 },
      { type: 'photo', x: 270, y: 270, width: 300, height: 150, rotation: 0, zIndex: 1 },
    ],
  },
  {
    id: 'template-2',
    name: '中面2',
    thumbnailUrl: '/templates/template2.png',
    category: '中面',
    frames: [
      { type: 'photo', x: 100, y: 100, width: 400, height: 250, rotation: 0, zIndex: 1 },
      { type: 'photo', x: 520, y: 100, width: 180, height: 180, rotation: 0, zIndex: 1 },
      { type: 'photo', x: 520, y: 300, width: 180, height: 180, rotation: 0, zIndex: 1 },
    ],
  },
  {
    id: 'template-3',
    name: '中面3',
    thumbnailUrl: '/templates/template3.png',
    category: '中面',
    frames: [
      { type: 'photo', x: 50, y: 50, width: 250, height: 350, rotation: 0, zIndex: 1 },
      { type: 'photo', x: 320, y: 50, width: 380, height: 180, rotation: 0, zIndex: 1 },
      { type: 'photo', x: 320, y: 250, width: 180, height: 150, rotation: 0, zIndex: 1 },
      { type: 'photo', x: 520, y: 250, width: 180, height: 150, rotation: 0, zIndex: 1 },
    ],
  },
];

// Decorations (stamps)
export const decorations: Decoration[] = [
  {
    id: 'deco-1',
    name: 'スタンプ1',
    category: 'スタンプ',
    thumbnailUrl: '/decorations/stamp1.png',
    imageUrl: '/decorations/stamp1.png',
  },
  {
    id: 'deco-2',
    name: 'スタンプ2',
    category: 'スタンプ',
    thumbnailUrl: '/decorations/stamp2.png',
    imageUrl: '/decorations/stamp2.png',
  },
  {
    id: 'deco-3',
    name: 'フレーム1',
    category: 'フレーム',
    thumbnailUrl: '/decorations/frame1.png',
    imageUrl: '/decorations/frame1.png',
  },
];
