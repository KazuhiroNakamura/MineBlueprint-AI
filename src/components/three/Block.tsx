'use client';

import { useRef, useState } from 'react';
import { Mesh } from 'three';
import { Block as BlockType } from '@/types';

interface BlockProps {
  block: BlockType;
  showWireframe?: boolean;
}

export default function Block({ block, showWireframe = false }: BlockProps) {
  const meshRef = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);

  // Slightly adjust color on hover
  const adjustedColor = hovered ? lightenColor(block.color, 20) : block.color;
  
  // Glass blocks should be transparent
  const isGlass = block.type === 'glass';
  const opacity = isGlass ? 0.5 : 1;

  return (
    <mesh
      ref={meshRef}
      position={[block.x, block.y, block.z]}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      <boxGeometry args={[0.98, 0.98, 0.98]} />
      <meshStandardMaterial
        color={adjustedColor}
        transparent={isGlass}
        opacity={opacity}
        wireframe={showWireframe}
        roughness={0.8}
        metalness={0.1}
      />
    </mesh>
  );
}

// Helper function to lighten a hex color
function lightenColor(hex: string, percent: number): string {
  const num = parseInt(hex.replace('#', ''), 16);
  const amt = Math.round(2.55 * percent);
  const R = Math.min(255, (num >> 16) + amt);
  const G = Math.min(255, ((num >> 8) & 0x00ff) + amt);
  const B = Math.min(255, (num & 0x0000ff) + amt);
  return `#${((1 << 24) + (R << 16) + (G << 8) + B).toString(16).slice(1)}`;
}



