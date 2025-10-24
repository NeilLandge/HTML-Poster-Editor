import { Element } from '@/types/editor.types';
import { CANVAS_WIDTH, CANVAS_HEIGHT } from '@/constants/editor.constants';

export const exportToHTML = (elements: Element[]): string => {
  const elementsHTML = elements.map(el => {
    const styleStr = Object.entries(el.styles)
      .filter(([_, v]) => v !== undefined && v !== '')
      .map(([k, v]) => {
        const cssKey = k.replace(/[A-Z]/g, m => '-' + m.toLowerCase());
        return `${cssKey}: ${v}`;
      })
      .join('; ');

    if (el.type === 'image') {
      return `    <img src="${el.src}" alt="${el.alt || ''}" style="${styleStr}" />`;
    }
    return `    <${el.tagName} style="${styleStr}">${el.content || ''}</${el.tagName}>`;
  }).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta data-generated-by="editable-html-poster" />
  <title>Exported Poster</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      margin: 0;
      padding: 20px;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background: #f3f4f6;
    }
    
    .poster-container {
      width: ${CANVAS_WIDTH}px;
      height: ${CANVAS_HEIGHT}px;
      position: relative;
      background: #ffffff;
      overflow: hidden;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
    }
  </style>
</head>
<body>
  <div class="poster-container">
${elementsHTML}
  </div>
</body>
</html>`;
};

export const downloadHTML = (html: string, filename: string = 'poster.html'): void => {
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};