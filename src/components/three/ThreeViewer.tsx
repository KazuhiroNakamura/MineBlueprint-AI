'use client';

import dynamic from 'next/dynamic';
import { Block } from '@/types';

// Dynamic import to avoid SSR issues with Three.js
const Scene = dynamic(() => import('./Scene'), {
  ssr: false,
  loading: () => (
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
        <p className="font-body text-gray-400">3Dエンジンを初期化中...</p>
      </div>
    </div>
  ),
});

interface ThreeViewerProps {
  blocks?: Block[];
  autoRotate?: boolean;
  showWireframe?: boolean;
  showGrid?: boolean;
}

export default function ThreeViewer(props: ThreeViewerProps) {
  return <Scene {...props} />;
}



