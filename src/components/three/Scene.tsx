'use client';

import { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Grid, PerspectiveCamera } from '@react-three/drei';
import VoxelModel from './VoxelModel';
import { Block } from '@/types';
import { generateTestHouse } from '@/lib/testData';

interface SceneProps {
  blocks?: Block[];
  autoRotate?: boolean;
  showWireframe?: boolean;
  showGrid?: boolean;
}

export default function Scene({ 
  blocks: externalBlocks,
  autoRotate = false, 
  showWireframe = false, 
  showGrid = true 
}: SceneProps) {
  const [mounted, setMounted] = useState(false);
  const [blocks, setBlocks] = useState<Block[]>([]);

  useEffect(() => {
    setMounted(true);
    // Use external blocks if provided, otherwise generate test house
    if (externalBlocks && externalBlocks.length > 0) {
      setBlocks(externalBlocks);
    } else {
      setBlocks(generateTestHouse());
    }
  }, [externalBlocks]);

  if (!mounted) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-minecraft-darker">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 relative">
            <div className="absolute inset-0 animate-spin" style={{ animationDuration: '2s' }}>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-minecraft-grass rounded-sm" />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-minecraft-dirt rounded-sm" />
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-minecraft-stone rounded-sm" />
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-minecraft-wood rounded-sm" />
            </div>
          </div>
          <p className="font-body text-gray-400">3Dシーンを読み込み中...</p>
        </div>
      </div>
    );
  }

  return (
    <Canvas shadows className="w-full h-full">
      <PerspectiveCamera makeDefault position={[15, 12, 15]} fov={50} />
      
      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[10, 20, 10]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <directionalLight
        position={[-10, 10, -10]}
        intensity={0.3}
      />
      
      {/* Environment for reflections */}
      <Suspense fallback={null}>
        <Environment preset="sunset" />
      </Suspense>
      
      {/* Grid */}
      {showGrid && (
        <Grid
          position={[0, -1.5, 0]}
          args={[30, 30]}
          cellSize={1}
          cellThickness={0.5}
          cellColor="#3D8B37"
          sectionSize={5}
          sectionThickness={1}
          sectionColor="#50C878"
          fadeDistance={50}
          fadeStrength={1}
          followCamera={false}
        />
      )}
      
      {/* Voxel Model */}
      <Suspense fallback={null}>
        <VoxelModel blocks={blocks} showWireframe={showWireframe} />
      </Suspense>
      
      {/* Controls */}
      <OrbitControls
        autoRotate={autoRotate}
        autoRotateSpeed={0.5}
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        minDistance={5}
        maxDistance={50}
        minPolarAngle={0.1}
        maxPolarAngle={Math.PI / 2 + 0.3}
        target={[0, 3, 0]}
      />
    </Canvas>
  );
}



