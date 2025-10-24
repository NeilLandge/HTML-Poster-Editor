export const generateId = (): string => {
  return `el-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};