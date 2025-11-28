'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-accent-emerald to-minecraft-grass rounded-lg transform rotate-45 group-hover:rotate-[405deg] transition-transform duration-500">
                <div className="absolute inset-1 bg-minecraft-darker rounded-md" />
                <div className="absolute inset-2 bg-gradient-to-br from-accent-emerald/50 to-transparent rounded-sm" />
              </div>
            </div>
            <span className="font-display font-bold text-xl tracking-wider">
              <span className="text-accent-emerald">Mine</span>
              <span className="text-white">Blueprint</span>
              <span className="text-accent-gold ml-1 text-sm">AI</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link 
              href="/" 
              className="font-body text-gray-300 hover:text-accent-emerald transition-colors duration-200"
            >
              ホーム
            </Link>
            <Link 
              href="/upload" 
              className="font-body text-gray-300 hover:text-accent-emerald transition-colors duration-200"
            >
              アップロード
            </Link>
            <Link 
              href="/viewer" 
              className="font-body text-gray-300 hover:text-accent-emerald transition-colors duration-200"
            >
              3Dビューワー
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link href="/upload" className="btn-primary text-sm">
              今すぐ変換
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-300 hover:text-accent-emerald transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="メニューを開く"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-accent-emerald/20 animate-slide-up">
            <nav className="flex flex-col gap-4">
              <Link
                href="/"
                className="font-body text-gray-300 hover:text-accent-emerald transition-colors px-2 py-1"
                onClick={() => setIsMenuOpen(false)}
              >
                ホーム
              </Link>
              <Link
                href="/upload"
                className="font-body text-gray-300 hover:text-accent-emerald transition-colors px-2 py-1"
                onClick={() => setIsMenuOpen(false)}
              >
                アップロード
              </Link>
              <Link
                href="/viewer"
                className="font-body text-gray-300 hover:text-accent-emerald transition-colors px-2 py-1"
                onClick={() => setIsMenuOpen(false)}
              >
                3Dビューワー
              </Link>
              <Link
                href="/upload"
                className="btn-primary text-center text-sm mt-2"
                onClick={() => setIsMenuOpen(false)}
              >
                今すぐ変換
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}



