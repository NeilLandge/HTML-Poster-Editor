'use client';

import React, { useRef } from 'react';
import { Upload, Type, Image, Trash2, Download, Edit2, FileText } from 'lucide-react';

interface ToolbarProps {
  onImportFile: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onPasteHTML: () => void;
  onAddText: () => void;
  onAddImage: () => void;
  onDelete: () => void;
  onExport: () => void;
  hasSelection: boolean;
  hasElements: boolean;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  onImportFile,
  onPasteHTML,
  onAddText,
  onAddImage,
  onDelete,
  onExport,
  hasSelection,
  hasElements,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center gap-3 shadow-sm">
      {/* Logo/Title */}
      <div className="flex items-center gap-2 mr-4">
        <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
          <FileText size={18} className="text-white" />
        </div>
        <span className="font-semibold text-gray-900 text-lg">Poster Editor</span>
      </div>

      <div className="h-8 w-px bg-gray-200"></div>

      {/* Import Actions */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => fileInputRef.current?.click()}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 flex items-center gap-2 font-medium shadow-sm transition-all hover:shadow"
        >
          <Upload size={16} />
          <span className="hidden sm:inline">Import</span>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".html"
          onChange={onImportFile}
          className="hidden"
        />

        <button
          onClick={onPasteHTML}
          className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 flex items-center gap-2 font-medium transition-all"
        >
          <Edit2 size={16} />
          <span className="hidden sm:inline">Paste</span>
        </button>
      </div>

      <div className="h-8 w-px bg-gray-200"></div>

      {/* Add Elements */}
      <div className="flex items-center gap-2">
        <button
          onClick={onAddText}
          className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 flex items-center gap-2 font-medium shadow-sm transition-all"
        >
          <Type size={16} />
          <span className="hidden sm:inline">Text</span>
        </button>

        <button
          onClick={onAddImage}
          className="px-4 py-2 bg-violet-500 text-white rounded-lg hover:bg-violet-600 flex items-center gap-2 font-medium shadow-sm transition-all"
        >
          <Image size={16} />
          <span className="hidden sm:inline">Image</span>
        </button>
      </div>

      <div className="h-8 w-px bg-gray-200"></div>

      {/* Delete */}
      <button
        onClick={onDelete}
        disabled={!hasSelection}
        className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 disabled:bg-gray-50 disabled:text-gray-400 disabled:cursor-not-allowed flex items-center gap-2 font-medium transition-all"
      >
        <Trash2 size={16} />
        <span className="hidden sm:inline">Delete</span>
      </button>

      <div className="flex-1"></div>

      {/* Export */}
      <button
        onClick={onExport}
        disabled={!hasElements}
        className="px-5 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:from-blue-700 hover:to-cyan-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed flex items-center gap-2 font-semibold shadow-md transition-all hover:shadow-lg"
      >
        <Download size={18} />
        Export HTML
      </button>
    </div>
  );
};