// Block types for Minecraft-style rendering
export interface Block {
  x: number;
  y: number;
  z: number;
  color: string;
  type: BlockType;
}

export type BlockType = 
  | 'grass'
  | 'dirt'
  | 'stone'
  | 'wood'
  | 'leaves'
  | 'glass'
  | 'water'
  | 'sand'
  | 'brick'
  | 'wool';

// Color mapping for block types
export const BLOCK_COLORS: Record<BlockType, string> = {
  grass: '#5D9B47',
  dirt: '#8B6C42',
  stone: '#7F7F7F',
  wood: '#9C6B30',
  leaves: '#3D8B37',
  glass: '#C0E8FF',
  water: '#3F76E4',
  sand: '#DBD3A0',
  brick: '#96503F',
  wool: '#EEEEEE',
};

// Model data structure
export interface VoxelModel {
  id: string;
  name: string;
  blocks: Block[];
  dimensions: {
    width: number;
    height: number;
    depth: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

// Upload state
export interface UploadState {
  file: File | null;
  preview: string | null;
  isUploading: boolean;
  progress: number;
  error: string | null;
}

// Viewer controls state
export interface ViewerControls {
  autoRotate: boolean;
  showWireframe: boolean;
  showGrid: boolean;
  zoom: number;
}



