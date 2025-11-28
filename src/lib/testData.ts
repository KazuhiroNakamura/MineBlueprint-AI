import { Block, BlockType } from '@/types';

// Generate a simple 10x10x10 block house for testing
export function generateTestHouse(): Block[] {
  const blocks: Block[] = [];
  
  const houseWidth = 10;
  const houseDepth = 10;
  const houseHeight = 8;
  const wallHeight = 5;
  
  // Floor (grass and dirt)
  for (let x = 0; x < houseWidth; x++) {
    for (let z = 0; z < houseDepth; z++) {
      // Grass top
      blocks.push({
        x: x - houseWidth / 2,
        y: 0,
        z: z - houseDepth / 2,
        color: '#5D9B47',
        type: 'grass',
      });
      // Dirt underneath
      blocks.push({
        x: x - houseWidth / 2,
        y: -1,
        z: z - houseDepth / 2,
        color: '#8B6C42',
        type: 'dirt',
      });
    }
  }
  
  // Walls
  for (let y = 1; y <= wallHeight; y++) {
    for (let x = 0; x < houseWidth; x++) {
      // Front wall
      if (!(y <= 2 && x >= 4 && x <= 5)) { // Door opening
        blocks.push({
          x: x - houseWidth / 2,
          y,
          z: -houseDepth / 2,
          color: '#9C6B30',
          type: 'wood',
        });
      }
      // Back wall
      blocks.push({
        x: x - houseWidth / 2,
        y,
        z: houseDepth / 2 - 1,
        color: '#9C6B30',
        type: 'wood',
      });
    }
    
    for (let z = 1; z < houseDepth - 1; z++) {
      // Left wall
      if (!(y === 3 && (z === 3 || z === 4 || z === 5))) { // Window opening
        blocks.push({
          x: -houseWidth / 2,
          y,
          z: z - houseDepth / 2,
          color: '#9C6B30',
          type: 'wood',
        });
      } else {
        // Glass window
        blocks.push({
          x: -houseWidth / 2,
          y,
          z: z - houseDepth / 2,
          color: '#C0E8FF',
          type: 'glass',
        });
      }
      
      // Right wall
      if (!(y === 3 && (z === 3 || z === 4 || z === 5))) { // Window opening
        blocks.push({
          x: houseWidth / 2 - 1,
          y,
          z: z - houseDepth / 2,
          color: '#9C6B30',
          type: 'wood',
        });
      } else {
        // Glass window
        blocks.push({
          x: houseWidth / 2 - 1,
          y,
          z: z - houseDepth / 2,
          color: '#C0E8FF',
          type: 'glass',
        });
      }
    }
  }
  
  // Roof (pyramid style)
  for (let level = 0; level < 4; level++) {
    const roofY = wallHeight + 1 + level;
    const inset = level;
    
    for (let x = inset; x < houseWidth - inset; x++) {
      for (let z = inset; z < houseDepth - inset; z++) {
        // Only edges for hollow pyramid look, or fill for solid
        if (level < 3 || (x === inset || x === houseWidth - inset - 1 || z === inset || z === houseDepth - inset - 1)) {
          blocks.push({
            x: x - houseWidth / 2,
            y: roofY,
            z: z - houseDepth / 2,
            color: '#96503F',
            type: 'brick',
          });
        }
      }
    }
  }
  
  // Chimney
  for (let y = wallHeight + 2; y <= wallHeight + 5; y++) {
    blocks.push({
      x: houseWidth / 2 - 2 - houseWidth / 2,
      y,
      z: houseDepth / 2 - 2 - houseDepth / 2,
      color: '#7F7F7F',
      type: 'stone',
    });
  }
  
  // Interior floor (wood planks)
  for (let x = 1; x < houseWidth - 1; x++) {
    for (let z = 1; z < houseDepth - 1; z++) {
      blocks.push({
        x: x - houseWidth / 2,
        y: 1,
        z: z - houseDepth / 2,
        color: '#B8864B',
        type: 'wood',
      });
    }
  }
  
  return blocks;
}

// Color palette for pixel art conversion (future use)
export const MINECRAFT_PALETTE: Record<string, BlockType> = {
  '#5D9B47': 'grass',
  '#8B6C42': 'dirt',
  '#7F7F7F': 'stone',
  '#9C6B30': 'wood',
  '#3D8B37': 'leaves',
  '#C0E8FF': 'glass',
  '#3F76E4': 'water',
  '#DBD3A0': 'sand',
  '#96503F': 'brick',
  '#EEEEEE': 'wool',
};

// Helper to get nearest Minecraft color
export function getNearestMinecraftColor(r: number, g: number, b: number): { color: string; type: BlockType } {
  const colors = [
    { color: '#5D9B47', type: 'grass' as BlockType, rgb: [93, 155, 71] },
    { color: '#8B6C42', type: 'dirt' as BlockType, rgb: [139, 108, 66] },
    { color: '#7F7F7F', type: 'stone' as BlockType, rgb: [127, 127, 127] },
    { color: '#9C6B30', type: 'wood' as BlockType, rgb: [156, 107, 48] },
    { color: '#3D8B37', type: 'leaves' as BlockType, rgb: [61, 139, 55] },
    { color: '#3F76E4', type: 'water' as BlockType, rgb: [63, 118, 228] },
    { color: '#DBD3A0', type: 'sand' as BlockType, rgb: [219, 211, 160] },
    { color: '#96503F', type: 'brick' as BlockType, rgb: [150, 80, 63] },
    { color: '#EEEEEE', type: 'wool' as BlockType, rgb: [238, 238, 238] },
  ];
  
  let nearest = colors[0];
  let minDist = Infinity;
  
  for (const c of colors) {
    const dist = Math.sqrt(
      Math.pow(r - c.rgb[0], 2) +
      Math.pow(g - c.rgb[1], 2) +
      Math.pow(b - c.rgb[2], 2)
    );
    if (dist < minDist) {
      minDist = dist;
      nearest = c;
    }
  }
  
  return { color: nearest.color, type: nearest.type };
}



