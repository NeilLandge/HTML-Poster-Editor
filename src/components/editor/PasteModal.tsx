'use client';

import React, { useRef } from 'react';
import { X } from 'lucide-react';

interface PasteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImport: (html: string) => void;
}

export const PasteModal: React.FC<PasteModalProps> = ({ isOpen, onClose, onImport }) => {
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  if (!isOpen) return null;

  const handleImport = () => {
    const html = textAreaRef.current?.value || '';
    if (html) {
      onImport(html);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-3xl mx-4 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Paste HTML Code</h2>
            <p className="text-sm text-gray-500 mt-1">Paste your HTML content below to import</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        {/* Textarea */}
        <div className="flex-1 mb-4">
          <textarea
            ref={textAreaRef}
            className="w-full h-80 px-4 py-3 border-2 border-gray-200 rounded-lg font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
            placeholder="<!DOCTYPE html>
<html>
  <head>
    <title>My Poster</title>
  </head>
  <body>
    ...
  </body>
</html>"
          />
        </div>

        {/* Footer */}
        <div className="flex gap-3">
          <button
            onClick={handleImport}
            className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 font-semibold shadow-md transition-all"
          >
            Import HTML
          </button>
          <button
            onClick={onClose}
            className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium transition-all"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};