'use client';

import React, { useState, useCallback } from 'react';
import { Stage } from '@/components/editor/Stage';
import { PropertiesPanel } from '@/components/editor/PropertiesPanel';
import { Toolbar } from '@/components/editor/Toolbar';
import { PasteModal } from '@/components/editor/PasteModal';
import { Element } from '@/types/editor.types';
import { parseHTMLToElements } from '@/utils/htmlParser';
import { exportToHTML, downloadHTML } from '@/utils/exportHTML';
import { generateId } from '@/utils/idGenerator';
import { useElementSelection } from '@/hooks/useElementSelection';
import { useDragAndDrop } from '@/hooks/useDragAndDrop';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import { DEFAULT_TEXT_STYLES, DEFAULT_IMAGE_STYLES, PLACEHOLDER_IMAGE } from '@/constants/editor.constants';
import { ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';

export default function HomePage() {
  const [elements, setElements] = useState<Element[]>([]);
  const [showPasteModal, setShowPasteModal] = useState(false);
  const [zoom, setZoom] = useState(1);
  
  const { selectedId, selectElement, clearSelection } = useElementSelection();
  const selectedElement = elements.find(el => el.id === selectedId) || null;

  // Zoom controls
  const handleZoomIn = useCallback(() => {
    setZoom(prev => Math.min(prev + 0.1, 2));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoom(prev => Math.max(prev - 0.1, 0.3));
  }, []);

  const handleResetZoom = useCallback(() => {
    setZoom(1);
  }, []);

  // Helper to get element position
  const getElementPosition = useCallback((el: Element): { x: number; y: number } => {
    const top = el.styles.top;
    const left = el.styles.left;
    
    const x = typeof left === 'string' ? parseInt(left) : (left || 0);
    const y = typeof top === 'string' ? parseInt(top) : (top || 0);
    
    return { x, y };
  }, []);

  // Handle drag
  const handleDrag = useCallback((id: string, newX: number, newY: number) => {
    setElements(prev =>
      prev.map(el =>
        el.id === id
          ? { 
              ...el, 
              styles: { 
                ...el.styles, 
                left: `${newX}px`, 
                top: `${newY}px`,
                right: 'auto',
                bottom: 'auto'
              } 
            }
          : el
      )
    );
  }, []);

  const { startDrag, handleDragMove, endDrag } = useDragAndDrop(handleDrag);

  // Import handlers
  const handleImportFile = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const html = event.target?.result as string;
        const parsedElements = parseHTMLToElements(html);
        console.log('Parsed elements:', parsedElements); // Debug
        setElements(parsedElements);
        clearSelection();
      };
      reader.readAsText(file);
    }
    // Reset the input so the same file can be imported again
    e.target.value = '';
  }, [clearSelection]);

  const handlePasteHTML = useCallback((html: string) => {
    const parsedElements = parseHTMLToElements(html);
    console.log('Parsed elements:', parsedElements); // Debug
    setElements(parsedElements);
    clearSelection();
    setShowPasteModal(false);
  }, [clearSelection]);

  // Add element handlers
  const handleAddText = useCallback(() => {
    const newElement: Element = {
      id: generateId(),
      type: 'text',
      content: 'Double-click to edit',
      tagName: 'p',
      styles: { ...DEFAULT_TEXT_STYLES },
    };
    setElements(prev => [...prev, newElement]);
    selectElement(newElement.id);
  }, [selectElement]);

  const handleAddImage = useCallback(() => {
    const newElement: Element = {
      id: generateId(),
      type: 'image',
      src: PLACEHOLDER_IMAGE,
      alt: 'Placeholder',
      tagName: 'img',
      styles: { ...DEFAULT_IMAGE_STYLES },
    };
    setElements(prev => [...prev, newElement]);
    selectElement(newElement.id);
  }, [selectElement]);

  // Delete handler
  const handleDelete = useCallback(() => {
    if (selectedId) {
      setElements(prev => prev.filter(el => el.id !== selectedId));
      clearSelection();
    }
  }, [selectedId, clearSelection]);

  // Update element
  const handleUpdateElement = useCallback((updates: Partial<Element>) => {
    setElements(prev =>
      prev.map(el =>
        el.id === selectedId ? { ...el, ...updates } : el
      )
    );
  }, [selectedId]);

  // Image upload
  const handleImageUpload = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      handleUpdateElement({ src: e.target?.result as string });
    };
    reader.readAsDataURL(file);
  }, [handleUpdateElement]);

  // Export
  const handleExport = useCallback(() => {
    const html = exportToHTML(elements);
    downloadHTML(html);
  }, [elements]);

  // Drag handlers
  const handleMouseDown = useCallback((
    e: React.MouseEvent,
    id: string,
    clientX: number,
    clientY: number
  ) => {
    selectElement(id);
    const element = elements.find(el => el.id === id);
    if (element) {
      const { x, y } = getElementPosition(element);
      startDrag(id, clientX, clientY, x, y);
    }
  }, [selectElement, elements, getElementPosition, startDrag]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    // Adjust for zoom when dragging
    handleDragMove(e.clientX / zoom, e.clientY / zoom);
  }, [handleDragMove, zoom]);

  // Keyboard shortcuts
  useKeyboardShortcuts({
    onDelete: handleDelete,
  });

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">
      <Toolbar
        onImportFile={handleImportFile}
        onPasteHTML={() => setShowPasteModal(true)}
        onAddText={handleAddText}
        onAddImage={handleAddImage}
        onDelete={handleDelete}
        onExport={handleExport}
        hasSelection={!!selectedId}
        hasElements={elements.length > 0}
      />

      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 flex flex-col">
          {/* Zoom Controls */}
          <div className="flex items-center justify-center gap-2 py-3 bg-white border-b border-gray-200">
            <button
              onClick={handleZoomOut}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Zoom Out (Ctrl + -)"
            >
              <ZoomOut className="w-5 h-5" />
            </button>
            <span className="text-sm font-medium min-w-[60px] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={handleZoomIn}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Zoom In (Ctrl + +)"
            >
              <ZoomIn className="w-5 h-5" />
            </button>
            <button
              onClick={handleResetZoom}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors ml-2"
              title="Reset Zoom (Ctrl + 0)"
            >
              <Maximize2 className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Stage Container */}
          <div className="flex-1 overflow-auto p-8">
            <div className="inline-block min-w-full min-h-full flex items-center justify-center">
              <div
                style={{
                  transform: `scale(${zoom})`,
                  transformOrigin: 'center',
                  transition: 'transform 0.1s ease-out',
                }}
              >
                <Stage
                  elements={elements}
                  selectedId={selectedId}
                  onSelect={selectElement}
                  onMouseDown={handleMouseDown}
                  onMouseMove={handleMouseMove}
                  onMouseUp={endDrag}
                  onDoubleClick={selectElement}
                  zoom={zoom}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="w-96 flex-shrink-0">
          <PropertiesPanel
            element={selectedElement}
            onUpdate={handleUpdateElement}
            onImageUpload={handleImageUpload}
          />
        </div>
      </div>

      <PasteModal
        isOpen={showPasteModal}
        onClose={() => setShowPasteModal(false)}
        onImport={handlePasteHTML}
      />
    </div>
  );
}