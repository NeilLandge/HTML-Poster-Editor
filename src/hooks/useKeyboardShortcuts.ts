import { useEffect } from 'react';

interface KeyboardShortcutHandlers {
  onDelete?: () => void;
  onUndo?: () => void;
  onRedo?: () => void;
}

export const useKeyboardShortcuts = (handlers: KeyboardShortcutHandlers) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Delete' && handlers.onDelete) {
        handlers.onDelete();
      }
      
      if (e.ctrlKey || e.metaKey) {
        if (e.key === 'z' && handlers.onUndo) {
          e.preventDefault();
          handlers.onUndo();
        }
        if (e.key === 'y' && handlers.onRedo) {
          e.preventDefault();
          handlers.onRedo();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handlers]);
};