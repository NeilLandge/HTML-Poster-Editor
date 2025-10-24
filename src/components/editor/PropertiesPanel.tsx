'use client';

import React, { useRef } from 'react';
import { Upload } from 'lucide-react';
import { Element } from '@/types/editor.types';

interface PropertiesPanelProps {
  element: Element | null;
  onUpdate: (updates: Partial<Element>) => void;
  onImageUpload: (file: File) => void;
}

export const PropertiesPanel: React.FC<PropertiesPanelProps> = ({
  element,
  onUpdate,
  onImageUpload,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!element) {
    return (
      <div className="bg-white border-l border-gray-200 p-6 overflow-y-auto h-full flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
            </svg>
          </div>
          <p className="text-sm text-gray-500">Select an element</p>
          <p className="text-xs text-gray-400 mt-1">Click on any element to edit</p>
        </div>
      </div>
    );
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImageUpload(file);
    }
  };

  return (
    <div className="bg-white border-l border-gray-200 p-6 overflow-y-auto h-full">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Properties</h3>
        <p className="text-xs text-gray-500 mt-1">Edit selected element</p>
      </div>

      <div className="space-y-5">
        {/* Element Type Badge */}
        <div>
          <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">
            Element Type
          </label>
          <div className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-50 text-indigo-700">
            {element.tagName}
          </div>
        </div>

        {element.type === 'image' && (
          <>
            <div className="pt-4 border-t border-gray-100">
              <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
                Image Settings
              </label>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 flex items-center justify-center gap-2 font-medium shadow-sm transition-all"
              >
                <Upload size={18} />
                Upload New Image
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Alt Text</label>
              <input
                type="text"
                value={element.alt || ''}
                onChange={(e) => onUpdate({ alt: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="Describe the image"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Width</label>
                <input
                  type="text"
                  value={element.styles.width || ''}
                  onChange={(e) => onUpdate({ styles: { ...element.styles, width: e.target.value } })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="auto"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Height</label>
                <input
                  type="text"
                  value={element.styles.height || ''}
                  onChange={(e) => onUpdate({ styles: { ...element.styles, height: e.target.value } })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="auto"
                />
              </div>
            </div>
          </>
        )}

        {element.type === 'text' && (
          <>
            <div className="pt-4 border-t border-gray-100">
              <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
                Text Content
              </label>
              <textarea
                value={element.content || ''}
                onChange={(e) => onUpdate({ content: e.target.value })}
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                placeholder="Enter text content..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Font Size</label>
              <div className="relative">
                <input
                  type="text"
                  value={element.styles.fontSize || ''}
                  onChange={(e) => onUpdate({ styles: { ...element.styles, fontSize: e.target.value } })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="16px"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Text Color</label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={element.styles.color || '#000000'}
                  onChange={(e) => onUpdate({ styles: { ...element.styles, color: e.target.value } })}
                  className="h-10 w-16 border border-gray-300 rounded-lg cursor-pointer"
                />
                <input
                  type="text"
                  value={element.styles.color || '#000000'}
                  onChange={(e) => onUpdate({ styles: { ...element.styles, color: e.target.value } })}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all font-mono text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Font Weight</label>
              <select
                value={element.styles.fontWeight || 'normal'}
                onChange={(e) => onUpdate({ styles: { ...element.styles, fontWeight: e.target.value } })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all cursor-pointer"
              >
                <option value="300">Light (300)</option>
                <option value="normal">Normal (400)</option>
                <option value="500">Medium (500)</option>
                <option value="600">Semi-Bold (600)</option>
                <option value="bold">Bold (700)</option>
                <option value="800">Extra Bold (800)</option>
              </select>
            </div>
          </>
        )}

        <div className="pt-4 border-t border-gray-100">
          <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
            Position
          </label>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Top</label>
              <input
                type="text"
                value={element.styles.top || ''}
                onChange={(e) => onUpdate({ styles: { ...element.styles, top: e.target.value } })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all font-mono text-sm"
                placeholder="0px"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Left</label>
              <input
                type="text"
                value={element.styles.left || ''}
                onChange={(e) => onUpdate({ styles: { ...element.styles, left: e.target.value } })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all font-mono text-sm"
                placeholder="0px"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};