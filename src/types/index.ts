// Types for the Album Scrum Editor

export interface Photo {
  id: string;
  url: string;
  thumbnailUrl: string;
  width: number;
  height: number;
  selected?: boolean;
}

export interface LayoutFrame {
  id: string;
  type: 'photo' | 'text' | 'decoration';
  x: number;
  y: number;
  width: number;
  height: number;
  rotation?: number;
  zIndex: number;
  
  // Photo frame specific
  photoId?: string;
  photoUrl?: string;
  crop?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  
  // Text frame specific
  text?: string;
  fontSize?: number;
  fontFamily?: string;
  fontColor?: string;
  textAlign?: 'left' | 'center' | 'right';
  
  // Decoration frame specific
  decorationType?: string;
  decorationUrl?: string;
  
  // Common styling
  borderWidth?: number;
  borderColor?: string;
  borderStyle?: 'solid' | 'dashed' | 'dotted';
  backgroundColor?: string;
  shadow?: boolean;
  opacity?: number;
}

export interface LayoutTemplate {
  id: string;
  name: string;
  thumbnailUrl: string;
  frames: Omit<LayoutFrame, 'id' | 'photoId' | 'photoUrl' | 'text'>[];
  category: string;
}

export interface Background {
  id: string;
  name: string;
  type: 'color' | 'pattern' | 'image';
  value: string;
  thumbnailUrl?: string;
}

export interface Decoration {
  id: string;
  name: string;
  category: string;
  thumbnailUrl: string;
  imageUrl: string;
}

export interface LayoutVersion {
  id: string;
  name: string;
  timestamp: number;
  frames: LayoutFrame[];
  background: Background;
}

export interface AlbumProject {
  id: string;
  name: string;
  eventName: string;
  pageCount: number;
  currentPage: number;
  versions: LayoutVersion[];
  currentVersionId: string;
}
