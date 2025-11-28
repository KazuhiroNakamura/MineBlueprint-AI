'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import { Block as BlockData } from '@/types';

interface VoxelModelProps {
  blocks: BlockData[];
  showWireframe?: boolean;
}

export default function VoxelModel({ blocks, showWireframe = false }: VoxelModelProps) {
  // Group blocks by color for instanced rendering (better performance)
  const groupedBlocks = useMemo(() => {
    const groups: Record<string, { blocks: BlockData[]; isGlass: boolean }> = {};
    
    blocks.forEach((block) => {
      const key = `${block.color}-${block.type}`;
      if (!groups[key]) {
        groups[key] = { 
          blocks: [], 
          isGlass: block.type === 'glass' 
        };
      }
      groups[key].blocks.push(block);
    });
    
    return groups;
  }, [blocks]);

  return (
    <group>
      {Object.entries(groupedBlocks).map(([key, { blocks: groupBlocks, isGlass }]) => (
        <InstancedBlocks
          key={key}
          blocks={groupBlocks}
          color={groupBlocks[0].color}
          isGlass={isGlass}
          showWireframe={showWireframe}
        />
      ))}
    </group>
  );
}

interface InstancedBlocksProps {
  blocks: BlockData[];
  color: string;
  isGlass: boolean;
  showWireframe: boolean;
}

function InstancedBlocks({ blocks, color, isGlass, showWireframe }: InstancedBlocksProps) {
  const meshRef = useMemo(() => {
    const mesh = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.98, 0.98, 0.98),
      new THREE.MeshStandardMaterial({
        color,
        transparent: isGlass,
        opacity: isGlass ? 0.5 : 1,
        wireframe: showWireframe,
        roughness: 0.8,
        metalness: 0.1,
      }),
      blocks.length
    );

    const matrix = new THREE.Matrix4();
    blocks.forEach((block, i) => {
      matrix.setPosition(block.x, block.y, block.z);
      mesh.setMatrixAt(i, matrix);
    });

    mesh.instanceMatrix.needsUpdate = true;
    return mesh;
  }, [blocks, color, isGlass, showWireframe]);

  return <primitive object={meshRef} />;
}



