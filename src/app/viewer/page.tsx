'use client';

import { useState, useCallback } from 'react';
import Header from '@/components/Header';
import ViewerControls from '@/components/ViewerControls';
import ThreeViewer from '@/components/three/ThreeViewer';

export default function ViewerPage() {
  const [autoRotate, setAutoRotate] = useState(true);
  const [showWireframe, setShowWireframe] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [key, setKey] = useState(0); // Used to force re-render for reset

  const handleResetView = useCallback(() => {
    // Force re-render the ThreeViewer to reset camera position
    setKey(prev => prev + 1);
  }, []);

  return (
    <main className="min-h-screen bg-minecraft-darker">
      <Header />
      
      <div className="pt-16 h-screen flex flex-col">
        {/* Top Bar */}
        <div className="px-4 py-3 border-b border-accent-emerald/20 bg-minecraft-dark/50">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div>
              <h1 className="font-display font-bold text-xl text-white">
                3Dビューワー
              </h1>
              <p className="font-body text-sm text-gray-400">
                デモモデル: 10×10×10 ブロックハウス
              </p>
            </div>
            
            {/* Stats */}
            <div className="hidden sm:flex items-center gap-6">
              <div className="text-center">
                <div className="font-display font-bold text-lg text-accent-emerald">~250</div>
                <div className="font-body text-xs text-gray-500">ブロック数</div>
              </div>
              <div className="text-center">
                <div className="font-display font-bold text-lg text-accent-gold">10³</div>
                <div className="font-body text-xs text-gray-500">サイズ</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Main Content */}
        <div className="flex-1 flex overflow-hidden">
          {/* 3D Viewer */}
          <div className="flex-1 relative">
            <ThreeViewer
              key={key}
              autoRotate={autoRotate}
              showWireframe={showWireframe}
              showGrid={showGrid}
            />
            
            {/* Overlay Instructions (Mobile) */}
            <div className="absolute bottom-4 left-4 right-4 sm:hidden">
              <div className="glass rounded-lg p-3 text-center">
                <p className="font-body text-xs text-gray-400">
                  タッチで回転 • ピンチでズーム
                </p>
              </div>
            </div>
          </div>
          
          {/* Sidebar Controls */}
          <div className="hidden md:block w-72 p-4 border-l border-accent-emerald/20 bg-minecraft-dark/30 overflow-y-auto">
            <ViewerControls
              autoRotate={autoRotate}
              showWireframe={showWireframe}
              showGrid={showGrid}
              onAutoRotateChange={setAutoRotate}
              onWireframeChange={setShowWireframe}
              onGridChange={setShowGrid}
              onResetView={handleResetView}
            />
            
            {/* Model Info */}
            <div className="mt-6 glass rounded-xl p-4">
              <h3 className="font-display font-semibold text-white text-lg mb-4">
                モデル情報
              </h3>
              <div className="space-y-3">
                <InfoRow label="名前" value="テストハウス" />
                <InfoRow label="幅" value="10 ブロック" />
                <InfoRow label="高さ" value="10 ブロック" />
                <InfoRow label="奥行き" value="10 ブロック" />
                <InfoRow label="総ブロック数" value="約 250" />
              </div>
            </div>
            
            {/* Actions */}
            <div className="mt-6 space-y-3">
              <button className="btn-primary w-full text-sm">
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  ダウンロード
                </span>
              </button>
              <button className="btn-secondary w-full text-sm">
                <span className="flex items-center justify-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                  共有
                </span>
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Controls */}
        <div className="md:hidden p-4 border-t border-accent-emerald/20 bg-minecraft-dark/50">
          <div className="flex items-center justify-around">
            <MobileToggle
              label="回転"
              active={autoRotate}
              onClick={() => setAutoRotate(!autoRotate)}
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              }
            />
            <MobileToggle
              label="ワイヤー"
              active={showWireframe}
              onClick={() => setShowWireframe(!showWireframe)}
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
                </svg>
              }
            />
            <MobileToggle
              label="グリッド"
              active={showGrid}
              onClick={() => setShowGrid(!showGrid)}
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                </svg>
              }
            />
            <MobileToggle
              label="リセット"
              active={false}
              onClick={handleResetView}
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              }
            />
          </div>
        </div>
      </div>
    </main>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="font-body text-sm text-gray-400">{label}</span>
      <span className="font-body text-sm text-white">{value}</span>
    </div>
  );
}

function MobileToggle({ 
  label, 
  active, 
  onClick, 
  icon 
}: { 
  label: string; 
  active: boolean; 
  onClick: () => void; 
  icon: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
        active ? 'text-accent-emerald bg-accent-emerald/10' : 'text-gray-400'
      }`}
    >
      {icon}
      <span className="text-xs font-body">{label}</span>
    </button>
  );
}



