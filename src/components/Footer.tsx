import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-minecraft-dark/50 border-t border-accent-emerald/10 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-accent-emerald to-minecraft-grass rounded-lg transform rotate-45">
              <div className="w-full h-full relative">
                <div className="absolute inset-1 bg-minecraft-darker rounded-sm" />
              </div>
            </div>
            <span className="font-display font-bold text-lg">
              <span className="text-accent-emerald">Mine</span>
              <span className="text-white">Blueprint</span>
              <span className="text-accent-gold ml-1 text-xs">AI</span>
            </span>
          </div>

          {/* Links */}
          <nav className="flex items-center gap-6">
            <Link 
              href="/" 
              className="font-body text-sm text-gray-400 hover:text-accent-emerald transition-colors"
            >
              ホーム
            </Link>
            <Link 
              href="/upload" 
              className="font-body text-sm text-gray-400 hover:text-accent-emerald transition-colors"
            >
              アップロード
            </Link>
            <Link 
              href="/viewer" 
              className="font-body text-sm text-gray-400 hover:text-accent-emerald transition-colors"
            >
              ビューワー
            </Link>
          </nav>

          {/* Copyright */}
          <p className="font-body text-sm text-gray-500">
            © 2024 MineBlueprint AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}



