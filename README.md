# Album Scrum - Layout Editor

A comprehensive yearbook AI cloud service album layout editor built with Next.js 15, TypeScript, and Tailwind CSS.

## 🎯 Features

### Core Functionality
- ✅ **Drag & Drop Photo Layout** - Intuitive photo frame placement and manipulation
- ✅ **Template System** - Pre-defined layout templates for quick design
- ✅ **Photo Management** - Photo selection, upload, and organization
- ✅ **Text Frames** - Add and customize text elements
- ✅ **Image Frames** - Add decorative image frames
- ✅ **Background Customization** - Multiple background options (colors, patterns, images)
- ✅ **Decoration System** - Stamps and decorative elements
- ✅ **Full-screen Preview** - Modal preview of complete layout
- ✅ **Version Control** - Save and manage multiple layout versions
- ✅ **Grid & Snap** - Grid display and snap-to-grid functionality
- ✅ **Zoom Controls** - Canvas zoom in/out (50% - 200%)

### Photo Frame Features
- Resize and rotate frames
- Drag to reposition
- Duplicate and delete
- Z-index control (bring to front/send to back)
- Border customization
- Opacity control
- Trimming/cropping support

### Text Frame Features
- Font size and family selection
- Color customization
- Text alignment
- Multiple text frames

### UI Components
- **Header** - Project info, settings, preview, and save buttons
- **Left Sidebar** - Photo candidate box with upload and filtering
- **Main Canvas** - Drag-and-drop editing area with grid
- **Right Panel** - Template, background, text, and decoration tabs

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
src/
├── app/
│   ├── api/              # API routes
│   │   ├── photos/       # Photo management API
│   │   └── projects/     # Project/version management API
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home page
│   └── globals.css       # Global styles
├── components/
│   ├── LayoutEditor.tsx  # Main editor component
│   ├── Header.tsx        # Top navigation bar
│   ├── Sidebar.tsx       # Left photo panel
│   ├── Canvas.tsx        # Main editing canvas
│   ├── FrameComponent.tsx # Individual frame (photo/text/deco)
│   ├── RightPanel.tsx    # Right control panel
│   └── PreviewModal.tsx  # Full-screen preview
├── store/
│   └── editorStore.ts    # Zustand state management
├── types/
│   └── index.ts          # TypeScript type definitions
└── utils/
    └── mockData.ts       # Mock data for development
```

## 🎨 Key Technologies

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Zustand** - Lightweight state management
- **Lucide React** - Icon library
- **React DnD** - Drag and drop functionality

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file for environment-specific settings:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_UPLOAD_URL=your-cloud-storage-url
```

### Customization

#### Adding New Templates
Edit `src/utils/mockData.ts`:

```typescript
export const templates: LayoutTemplate[] = [
  {
    id: 'template-x',
    name: 'Your Template',
    category: '中面',
    frames: [
      // Define frame positions and sizes
    ],
  },
];
```

#### Adding Backgrounds
```typescript
export const backgrounds: Background[] = [
  {
    id: 'bg-x',
    name: 'Custom Background',
    type: 'color', // or 'image'
    value: '#hexcolor', // or image URL
  },
];
```

## 📡 API Integration

### Photo API
Replace mock data in `src/app/api/photos/route.ts` with your actual photo service:

```typescript
// GET /api/photos?page=1&limit=20&search=term
// POST /api/photos (multipart/form-data)
```

### Project API
Replace mock data in `src/app/api/projects/route.ts`:

```typescript
// GET /api/projects?projectId=xxx
// POST /api/projects (save version)
```

## 🎯 Usage Guide

### Basic Workflow

1. **Select Photos** - Click photos in the left sidebar to add to canvas
2. **Apply Template** - Choose a template from the right panel
3. **Customize Layout**:
   - Drag frames to reposition
   - Resize using corner handles
   - Rotate frames
   - Adjust properties
4. **Add Elements**:
   - Add text frames
   - Add decorations/stamps
   - Change background
5. **Preview** - Click "全画面プレビュー" to see final result
6. **Save** - Click "保存する" to save current version

### Keyboard Shortcuts
- `Shift + Click` - Multi-select frames
- `Delete` - Remove selected frame(s)
- `Ctrl/Cmd + D` - Duplicate frame
- `Ctrl/Cmd + Z` - Undo (coming soon)

## 🔄 State Management

The app uses Zustand for state management. Key store actions:

```typescript
const {
  frames,           // All layout frames
  addFrame,         // Add new frame
  updateFrame,      // Update frame properties
  deleteFrame,      // Remove frame
  selectFrame,      // Select frame(s)
  setBackground,    // Change background
  saveVersion,      // Save current state
} = useEditorStore();
```

## 🚀 Deployment

### Build for Production

```bash
npm run build
npm start
```

### Deploy to Vercel

```bash
npm i -g vercel
vercel
```

### Deploy to Other Platforms
The app can be deployed to any platform that supports Next.js:
- AWS Amplify
- Netlify
- Railway
- DigitalOcean App Platform

## 📝 Development Roadmap

### Phase 1 (Current MVP) ✅
- Basic layout editor
- Photo management
- Template system
- Text and decoration support
- Preview functionality

### Phase 2 (Planned)
- [ ] Advanced image cropping/trimming tool
- [ ] More template varieties
- [ ] Custom font upload
- [ ] Layer panel with z-index management
- [ ] Undo/redo functionality
- [ ] Auto-save
- [ ] Collaborative editing

### Phase 3 (Future)
- [ ] AI-powered auto-layout
- [ ] Face detection for smart cropping
- [ ] Export to PDF/Print formats
- [ ] Mobile responsive editing
- [ ] Real-time collaboration

## 🐛 Known Issues

- Image cropping is basic (needs advanced trimming UI)
- No undo/redo yet
- Limited keyboard shortcuts
- No responsive mobile view

## 🤝 Contributing

This is a client project. For modifications, please consult with the project team.

## 📄 License

Proprietary - All rights reserved

## 👥 Contact

For support or questions about this Album Scrum layout editor:
- Project Lead: [Your Name]
- Email: [contact@example.com]

---

Built with ❤️ for Album Scrum Yearbook AI Cloud Service
