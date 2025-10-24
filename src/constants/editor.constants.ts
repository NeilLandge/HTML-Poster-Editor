export const CANVAS_WIDTH = 720;
export const CANVAS_HEIGHT = 720;

export const DEFAULT_TEXT_STYLES: React.CSSProperties = {
  position: 'absolute',
  top: '50px',
  left: '50px',
  fontSize: '18px',
  color: '#000000',
  fontWeight: 'normal',
};

export const DEFAULT_IMAGE_STYLES: React.CSSProperties = {
  position: 'absolute',
  top: '100px',
  left: '100px',
  width: '200px',
  height: '200px',
  objectFit: 'cover',
};

export const PLACEHOLDER_IMAGE = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%23ddd" width="200" height="200"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="%23999"%3EImage%3C/text%3E%3C/svg%3E';