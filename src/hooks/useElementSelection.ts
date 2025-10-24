import { useState, useCallback } from 'react';

export const useElementSelection = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectElement = useCallback((id: string) => {
    setSelectedId(id);
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedId(null);
  }, []);

  return {
    selectedId,
    selectElement,
    clearSelection,
  };
};