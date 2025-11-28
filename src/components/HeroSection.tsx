'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-grid opacity-50" />
      
      {/* Floating Blocks Animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {mounted && (
          <>
            <FloatingBlock delay={0} x={10} y={20} color="bg-minecraft-grass" />
            <FloatingBlock delay={1} x={80} y={30} color="bg-minecraft-dirt" />
            <FloatingBlock delay={2} x={20} y={70} color="bg-minecraft-stone" />
            <FloatingBlock delay={3} x={70} y={80} color="bg-minecraft-wood" />
            <FloatingBlock delay={0.5} x={90} y={60} color="bg-accent-emerald" />
            <FloatingBlock delay={1.5} x={5} y={50} color="bg-minecraft-leaves" />
            <FloatingBlock delay={2.5} x={50} y={10} color="bg-accent-gold" />
          </>
        )}
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-minecraft-darker/50 to-minecraft-darker" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        {/* Badge */}
        <div 
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 transition-all duration-700 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="w-2 h-2 bg-accent-emerald rounded-full animate-pulse" />
          <span className="text-sm font-body text-gray-300">AI-Powered 3D Conversion</span>
        </div>

        {/* Main Title */}
        <h1 
          className={`font-display font-black text-5xl md:text-7xl lg:text-8xl mb-6 transition-all duration-700 delay-100 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="text-white">写真を</span>
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-emerald via-minecraft-grass to-accent-gold text-glow">
            ブロックアート
          </span>
          <br />
          <span className="text-white">に変換</span>
        </h1>

        {/* Subtitle */}
        <p 
          className={`font-body text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-12 transition-all duration-700 delay-200 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          あなたの画像をマインクラフト風の3Dブロックモデルに
          <br className="hidden sm:block" />
          瞬時に変換。創造の限界を超えよう。
        </p>

        {/* CTA Buttons */}
        <div 
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-300 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <Link 
            href="/upload" 
            className="btn-primary text-lg px-10 py-5 glow-green flex items-center gap-3 group"
          >
            <svg 
              className="w-6 h-6 transition-transform group-hover:-translate-y-1" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" 
              />
            </svg>
            画像をアップロード
          </Link>
          
          <Link 
            href="/viewer" 
            className="btn-secondary text-lg px-8 py-4 flex items-center gap-3"
          >
            <svg 
              className="w-6 h-6" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" 
              />
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" 
              />
            </svg>
            デモを見る
          </Link>
        </div>

        {/* Stats */}
        <div 
          className={`mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto transition-all duration-700 delay-500 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="text-center">
            <div className="font-display font-bold text-3xl text-accent-emerald">∞</div>
            <div className="text-sm text-gray-500 font-body">変換可能</div>
          </div>
          <div className="text-center">
            <div className="font-display font-bold text-3xl text-accent-gold">3D</div>
            <div className="text-sm text-gray-500 font-body">インタラクティブ</div>
          </div>
          <div className="text-center">
            <div className="font-display font-bold text-3xl text-minecraft-water">AI</div>
            <div className="text-sm text-gray-500 font-body">パワード</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg 
          className="w-6 h-6 text-accent-emerald" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M19 14l-7 7m0 0l-7-7m7 7V3" 
          />
        </svg>
      </div>
    </section>
  );
}

// Floating Block Component
function FloatingBlock({ 
  delay, 
  x, 
  y, 
  color 
}: { 
  delay: number; 
  x: number; 
  y: number; 
  color: string;
}) {
  return (
    <div
      className={`absolute w-8 h-8 ${color} rounded-sm opacity-20 animate-float`}
      style={{
        left: `${x}%`,
        top: `${y}%`,
        animationDelay: `${delay}s`,
        transform: 'rotate(45deg)',
      }}
    />
  );
}



