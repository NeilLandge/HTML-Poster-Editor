export interface Element {
  id: string;
  type: 'text' | 'image' | 'container';
  content?: string;
  src?: string;
  alt?: string;
  styles: React.CSSProperties;
  tagName: string;
  className?: string;
}

export interface EditorState {
  elements: Element[];
  selectedId: string | null;
  zoom: number;
}

export interface DragState {
  id: string;
  startX: number;
  startY: number;
}