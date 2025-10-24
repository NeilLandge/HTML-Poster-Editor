import { useState, useCallback } from 'react';

interface DragState {
  id: string;
  startX: number;
  startY: number;
  elementStartX: number;
  elementStartY: number;
}

export const useDragAndDrop = (
  onDrag: (id: string, newX: number, newY: number) => void
) => {
  const [dragging, setDragging] = useState<DragState | null>(null);

  const startDrag = useCallback((
    id: string,
    clientX: number,
    clientY: number,
    elementX: number,
    elementY: number
  ) => {
    setDragging({
      id,
      startX: clientX,
      startY: clientY,
      elementStartX: elementX,
      elementStartY: elementY,
    });
  }, []);

  const handleDragMove = useCallback((clientX: number, clientY: number) => {
    if (dragging) {
      const deltaX = clientX - dragging.startX;
      const deltaY = clientY - dragging.startY;
      
      const newX = Math.max(0, Math.min(dragging.elementStartX + deltaX, 720));
      const newY = Math.max(0, Math.min(dragging.elementStartY + deltaY, 720));
      
      onDrag(dragging.id, newX, newY);
    }
  }, [dragging, onDrag]);

  const endDrag = useCallback(() => {
    setDragging(null);
  }, []);

  return {
    dragging,
    startDrag,
    handleDragMove,
    endDrag,
  };
};