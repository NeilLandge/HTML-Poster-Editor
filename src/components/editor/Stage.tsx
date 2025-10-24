'use client';

import React from 'react';
import { Element } from '@/types/editor.types';
import { CANVAS_WIDTH, CANVAS_HEIGHT } from '@/constants/editor.constants';

interface StageProps {
  elements: Element[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onMouseDown: (e: React.MouseEvent, id: string, clientX: number, clientY: number) => void;
  onMouseMove: (e: React.MouseEvent) => void;
  onMouseUp: () => void;
  onDoubleClick: (id: string) => void;
  zoom: number;
}

export const Stage: React.FC<StageProps> = ({
  elements,
  selectedId,
  onSelect,
  onMouseDown,
  onMouseMove,
  onMouseUp,
  onDoubleClick,
  zoom,
}) => {
  return (
    <div 
      className="relative bg-white border-2 border-gray-300 shadow-lg"
      style={{ 
        width: CANVAS_WIDTH, 
        height: CANVAS_HEIGHT,
        overflow: 'hidden'
      }}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onSelect('');
        }
      }}
    >
      {elements.map((el) => {
        const isSelected = el.id === selectedId;

        if (el.type === 'image') {
          return (
            <div
              key={el.id}
              className={`absolute cursor-move ${isSelected ? 'outline outline-2 outline-blue-500 outline-offset-2' : ''}`}
              style={{
                top: el.styles.top,
                left: el.styles.left,
                right: el.styles.right,
                bottom: el.styles.bottom,
                width: el.styles.width,
                height: el.styles.height,
              }}
              onMouseDown={(e) => {
                e.stopPropagation();
                onMouseDown(e, el.id, e.clientX, e.clientY);
              }}
              onDoubleClick={(e) => {
                e.stopPropagation();
                onDoubleClick(el.id);
              }}
            >
              <img
                src={el.src}
                alt={el.alt}
                className="w-full h-full pointer-events-none select-none"
                style={{
                  objectFit: el.styles.objectFit,
                  borderRadius: el.styles.borderRadius,
                }}
                draggable={false}
              />
            </div>
          );
        }

        return (
          <div
            key={el.id}
            className={`absolute cursor-move select-none ${isSelected ? 'outline outline-2 outline-blue-500 outline-offset-2' : ''}`}
            style={el.styles}
            onMouseDown={(e) => {
              e.stopPropagation();
              onMouseDown(e, el.id, e.clientX, e.clientY);
            }}
            onDoubleClick={(e) => {
              e.stopPropagation();
              onDoubleClick(el.id);
            }}
            dangerouslySetInnerHTML={{ __html: el.content || '' }}
          />
        );
      })}
    </div>
  );
};