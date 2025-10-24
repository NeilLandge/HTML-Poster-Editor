import { Element } from '@/types/editor.types';
import { generateId } from './idGenerator';

export const parseHTMLToElements = (htmlString: string): Element[] => {
  const elements: Element[] = [];
  
  // Parse the HTML string
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlString, 'text/html');
  
  // Extract style tags and create a style element
  const styles = Array.from(doc.querySelectorAll('style'))
    .map(style => style.textContent)
    .join('\n');
  
  // Create a temporary container with styles
  const tempContainer = document.createElement('div');
  tempContainer.style.position = 'absolute';
  tempContainer.style.left = '-10000px';
  tempContainer.style.top = '-10000px';
  tempContainer.style.width = '720px';
  tempContainer.style.height = '720px';
  
  // Add styles to container
  if (styles) {
    const styleElement = document.createElement('style');
    styleElement.textContent = styles;
    tempContainer.appendChild(styleElement);
  }
  
  // Find the poster container or main content
  const posterContainer = doc.querySelector('.poster') || 
                         doc.querySelector('[style*="720"]') ||
                         doc.body.querySelector('div') ||
                         doc.body;
  
  // Clone the poster content
  const content = posterContainer.cloneNode(true) as HTMLElement;
  tempContainer.appendChild(content);
  
  // Add to document to compute styles
  document.body.appendChild(tempContainer);
  
  // Function to extract styles from computed style
  const extractStyles = (el: HTMLElement): React.CSSProperties => {
    const computed = window.getComputedStyle(el);
    const styles: React.CSSProperties = {};
    
   // Position
const allowedPositions: React.CSSProperties['position'][] = [
  'static', 'relative', 'absolute', 'sticky', 'fixed'
];
const pos = computed.position === 'static' ? 'absolute' : computed.position;
styles.position = allowedPositions.includes(pos as any)
  ? (pos as React.CSSProperties['position'])
  : 'absolute';
    
    // Get positioning
    const top = computed.top;
    const left = computed.left;
    const right = computed.right;
    const bottom = computed.bottom;
    
    if (top && top !== 'auto') styles.top = top;
    if (left && left !== 'auto') styles.left = left;
    if (right && right !== 'auto') styles.right = right;
    if (bottom && bottom !== 'auto') styles.bottom = bottom;
    
    // Dimensions
    const width = computed.width;
    const height = computed.height;
    if (width && width !== 'auto' && width !== '0px') styles.width = width;
    if (height && height !== 'auto' && height !== '0px') styles.height = height;
    
    // Typography
    if (computed.fontSize) styles.fontSize = computed.fontSize;
    if (computed.fontWeight) styles.fontWeight = computed.fontWeight;
    if (computed.fontFamily) styles.fontFamily = computed.fontFamily;
    if (computed.color) styles.color = computed.color;
    if (computed.lineHeight) styles.lineHeight = computed.lineHeight;
   // Text alignment
const validTextAlign: React.CSSProperties['textAlign'][] = [
  'left', 'right', 'center', 'justify', 'start', 'end'
];
if (computed.textAlign && validTextAlign.includes(computed.textAlign as any)) {
  styles.textAlign = computed.textAlign as React.CSSProperties['textAlign'];
}
    
    // Background
    if (computed.backgroundColor && computed.backgroundColor !== 'rgba(0, 0, 0, 0)') {
      styles.backgroundColor = computed.backgroundColor;
    }
    
    // Border
    if (computed.borderRadius && computed.borderRadius !== '0px') {
      styles.borderRadius = computed.borderRadius;
    }
    
    // Object fit for images
    if (computed.objectFit && computed.objectFit !== 'fill') {
      styles.objectFit = computed.objectFit as any;
    }
    
    return styles;
  };
  
  // Process elements
  const processNode = (node: HTMLElement) => {
    const tagName = node.tagName;
    
    // Skip the container itself
    if (node.classList.contains('poster') || 
        (node.style.width === '720px' && node.style.height === '720px')) {
      return;
    }
    
    if (tagName === 'IMG') {
      const img = node as HTMLImageElement;
      elements.push({
        id: generateId(),
        type: 'image',
        src: img.src,
        alt: img.alt || '',
        styles: extractStyles(node),
        tagName: 'img',
        className: node.className,
      });
    } else if (['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'P', 'DIV', 'SPAN', 'A'].includes(tagName)) {
      const content = node.innerHTML.trim();
      if (content && !node.querySelector('img')) {
        elements.push({
          id: generateId(),
          type: 'text',
          content,
          styles: extractStyles(node),
          tagName: tagName.toLowerCase(),
          className: node.className,
        });
      }
    }
  };
  
  // Get all children of the poster container
  const containerToProcess = tempContainer.querySelector('.poster') || content;
  const children = Array.from(containerToProcess.children) as HTMLElement[];
  
  children.forEach(child => {
    processNode(child);
  });
  
  // Cleanup
  document.body.removeChild(tempContainer);
  
  return elements;
};