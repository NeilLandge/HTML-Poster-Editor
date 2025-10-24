# HTML Poster Editor

A modern, production-ready web application for creating and editing HTML posters with a visual WYSIWYG interface.

## Features

✨ **Core Functionality**
- Import HTML files or paste raw HTML content
- An open canvas with visual editing
- Drag-and-drop element repositioning
- Real-time text and image editing
- Add new text blocks and images
- Delete elements with keyboard shortcuts
- Export to clean HTML with metadata

🎨 **User Experience**
- Intuitive toolbar with color-coded actions
- Live properties panel for selected elements
- Visual selection indicators
- Keyboard shortcuts (Delete key)
- Modal for pasting HTML code

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Architecture**: SOLID principles with separated concerns

## Project Structure
```
html-poster-editor/
├── src/
│   ├── app/                    # Next.js app router
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── editor/            # Editor-specific components
│   │   │   ├── Stage.tsx      # Canvas area
│   │   │   ├── PropertiesPanel.tsx
│   │   │   ├── Toolbar.tsx
│   │   │   └── PasteModal.tsx
│   │   └── ui/                # Reusable UI components
│   │       └── Button.tsx
│   ├── types/                 # TypeScript type definitions
│   │   └── editor.types.ts
│   ├── utils/                 # Utility functions
│   │   ├── htmlParser.ts      # HTML parsing logic
│   │   ├── idGenerator.ts     # Unique ID generation
│   │   └── exportHTML.ts      # Export functionality
│   ├── hooks/                 # Custom React hooks
│   │   ├── useElementSelection.ts
│   │   ├── useDragAndDrop.ts
│   │   └── useKeyboardShortcuts.ts
│   └── constants/             # Application constants
│       └── editor.constants.ts
├── public/
│   └── sample-poster.html     # Sample HTML for testing
└── ...config files
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone or extract the project:
```bash
cd Editable-Html-Poster
```

2. Install dependencies:
```bash
npm install next@latest react@latest react-dom@latest lucide-react@latest
npm install -D typescript @types/react @types/node tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000 or http://localhost:3001) in your browser

### Building for Production
```bash
npm run build
npm start
```

## Usage Guide

### Importing HTML

1. **File Upload**: Click "Import HTML" and select an `.html` file
2. **Paste HTML**: Click "Paste HTML" and paste your HTML code

### Editing Elements

1. **Select**: Click any element on the canvas
2. **Move**: Drag selected elements to reposition
3. **Edit Properties**: Use the right panel to modify:
   - Text content, font size, color, weight
   - Image source, alt text, dimensions
   - Position (top, left)

### Adding Elements

- Click "Add Text" to insert a new text block
- Click "Add Image" to insert a placeholder image
- Upload custom images via the properties panel

### Deleting Elements

- Select an element and click "Delete" button
- Or press the `Delete` key on your keyboard

### Exporting

Click "Export HTML" to download your edited poster as an `.html` file

## Architecture & SOLID Principles

### Single Responsibility Principle (SRP)
Each component has a single, well-defined purpose:
- `Stage.tsx`: Handles canvas rendering and element display
- `PropertiesPanel.tsx`: Manages property editing UI
- `Toolbar.tsx`: Provides action buttons
- Separate utilities for parsing, exporting, and ID generation

### Open/Closed Principle (OCP)
- Components accept props for extensibility
- Hooks can be composed for new features
- Utility functions are pure and reusable

### Liskov Substitution Principle (LSP)
- Type definitions ensure consistent interfaces
- Element types (text/image) follow the same contract

### Interface Segregation Principle (ISP)
- Components receive only the props they need
- Custom hooks expose minimal, focused APIs

### Dependency Inversion Principle (DIP)
- Components depend on abstractions (types) not implementations
- Business logic separated from UI components

## Key Features Explained

### HTML Parsing
The `htmlParser.ts` utility safely parses HTML using the native `DOMParser` API and extracts elements with their computed styles.

### Drag and Drop
Implemented with custom `useDragAndDrop` hook that manages:
- Mouse event tracking
- Boundary constraints (0-720px)
- Position updates

### State Management
Uses React's built-in hooks with custom abstractions:
- `useElementSelection`: Manages selected element
- `useDragAndDrop`: Handles drag state
- `useKeyboardShortcuts`: Listens for keyboard events

### Export Fidelity
The export function reconstructs clean HTML with:
- Inline styles for each element
- Metadata tag for tracking
- Proper document structure

## Known Limitations

1. **Complex CSS**: Only supports inline styles and basic computed styles
2. **Nested Elements**: Flattens nested structures during parsing
3. **Animations**: Static export doesn't preserve animations
4. **Responsive Design**: Fixed 720×720px canvas size

## Potential Improvements

- [ ] Undo/Redo functionality with history stack
- [ ] Multi-select and group operations
- [ ] Element tree view for hierarchy navigation
- [ ] Snap-to-grid and alignment guides
- [ ] Layer ordering (bring forward/send back)
- [ ] Copy/paste elements
- [ ] Template library
- [ ] Zoom in/out functionality
- [ ] Export to PNG/JPEG
- [ ] Collaborative editing

## Testing

To test the application, use the sample poster located at `public/sample-poster.html`:

1. Start the dev server
2. Click "Import HTML"
3. Select `sample-poster.html` from the public folder
4. Try editing the title, subtitle, and image
5. Drag elements around the canvas
6. Export and verify the output

## Sample Images

For testing image functionality, download from these sources:
- **Unsplash**: https://unsplash.com/s/photos/fashion
- **Pexels**: https://www.pexels.com/search/model/
- **Pixabay**: https://pixabay.com/images/search/summer/

The app converts uploaded images to base64 for embedding in the exported HTML.

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

MIT License - Feel free to use this project for personal or commercial purposes.

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Support

For issues or questions, please create an issue in the repository.

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS