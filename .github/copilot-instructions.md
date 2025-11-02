<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Album Scrum Layout Editor - Copilot Instructions

## Project Overview
This is a Next.js 15 project for Album Scrum, a yearbook AI cloud service. The main feature is an album layout editor that allows users to create and edit photo layouts for yearbooks.

## Tech Stack
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Icons**: Lucide React
- **Drag & Drop**: React DnD (for future enhancement)

## Code Style Guidelines

### TypeScript
- Use strict typing, avoid `any` when possible
- Define interfaces in `src/types/index.ts`
- Use type inference where appropriate
- Prefer `interface` over `type` for object types

### React Components
- Use functional components with hooks
- Mark client components with `'use client'` directive when using hooks or browser APIs
- Keep components focused and single-responsibility
- Extract reusable logic into custom hooks

### State Management
- Use Zustand store (`src/store/editorStore.ts`) for global state
- Use local state (`useState`) for component-specific state
- Keep store actions pure and predictable

### Naming Conventions
- Components: PascalCase (e.g., `LayoutEditor.tsx`)
- Files: PascalCase for components, camelCase for utilities
- Variables/Functions: camelCase
- Constants: UPPER_SNAKE_CASE
- CSS Classes: Use Tailwind utilities

### File Organization
```
src/
├── app/          # Next.js App Router pages and API routes
├── components/   # React components
├── store/        # Zustand stores
├── types/        # TypeScript type definitions
├── utils/        # Utility functions and mock data
└── hooks/        # Custom React hooks (if needed)
```

## Key Features Implementation

### Frame System
- All elements (photos, text, decorations) are "frames"
- Frames have common properties: position (x, y), size (width, height), rotation, zIndex
- Type-specific properties are optional

### Canvas Interaction
- Frames are draggable and resizable
- Snap-to-grid functionality (10px grid)
- Multi-selection with Shift+Click
- Z-index management for layering

### State Updates
- Always update through Zustand actions
- Never mutate state directly
- Use immutable updates

## API Integration Notes
- Mock APIs are in `src/app/api/`
- Replace with actual API calls to Album Scrum backend
- Photo API: GET/POST for fetching and uploading photos
- Project API: GET/POST for version management

## Japanese UI
- All UI text should be in Japanese
- Follow the mockups provided by the client
- Button labels, tooltips, and messages in Japanese

## Performance Considerations
- Use `useMemo` and `useCallback` for expensive computations
- Lazy load components when appropriate
- Optimize re-renders with proper dependencies

## Common Patterns

### Adding a New Frame Type
1. Update `LayoutFrame` type in `src/types/index.ts`
2. Update `FrameComponent.tsx` render logic
3. Add action in `editorStore.ts` if needed
4. Update `RightPanel.tsx` for UI controls

### Adding a New Feature Panel
1. Create component in `src/components/`
2. Add tab to `RightPanel.tsx`
3. Update state in `editorStore.ts` if needed

## Testing Guidelines
- Test drag and drop functionality
- Verify frame selection and manipulation
- Check responsive behavior at different zoom levels
- Test preview modal rendering

## Browser Compatibility
- Target modern browsers (Chrome, Firefox, Safari, Edge)
- Use Next.js Image component for optimized images
- Test on different screen sizes

## Accessibility
- Add ARIA labels to interactive elements
- Ensure keyboard navigation works
- Provide text alternatives for images
- Use semantic HTML

## Questions to Ask Before Implementation
1. Does this feature match the client's requirements?
2. Is this the most maintainable approach?
3. Does it integrate well with existing patterns?
4. Is the performance acceptable?
5. Is the UI in Japanese and following the design?

## Related Resources
- Next.js Documentation: https://nextjs.org/docs
- Zustand Documentation: https://docs.pmnd.rs/zustand
- Tailwind CSS: https://tailwindcss.com/docs
- Album Scrum Service: https://album-info.phst.jp/
