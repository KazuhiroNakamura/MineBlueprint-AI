'use client';

const features = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: '簡単アップロード',
    description: 'ドラッグ＆ドロップで画像をアップロード。PNG、JPG、WebPに対応。',
    color: 'from-accent-emerald to-minecraft-grass',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'AI変換エンジン',
    description: '高度なAIが画像を解析し、最適なブロック配置を自動計算。',
    color: 'from-minecraft-water to-blue-400',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
      </svg>
    ),
    title: '3Dインタラクション',
    description: 'マウスで回転・ズーム。あらゆる角度からモデルを確認できます。',
    color: 'from-accent-gold to-yellow-500',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
    ),
    title: 'エクスポート機能',
    description: '作成したモデルをダウンロード。様々なフォーマットに対応予定。',
    color: 'from-accent-ruby to-pink-500',
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
            <span className="text-accent-emerald">機能</span>紹介
          </h2>
          <p className="font-body text-xl text-gray-400 max-w-2xl mx-auto">
            シンプルな操作で、あなたの画像を驚きの3Dモデルに
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="card p-6 group hover:-translate-y-2 transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} p-3 mb-4 text-white group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              
              {/* Title */}
              <h3 className="font-display font-semibold text-xl text-white mb-2">
                {feature.title}
              </h3>
              
              {/* Description */}
              <p className="font-body text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Process Steps */}
        <div className="mt-24">
          <h3 className="font-display font-bold text-3xl text-center text-white mb-12">
            <span className="text-accent-gold">3ステップ</span>で完成
          </h3>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-4">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center max-w-xs">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent-emerald to-minecraft-grass flex items-center justify-center font-display font-bold text-2xl text-minecraft-darker mb-4">
                1
              </div>
              <h4 className="font-display font-semibold text-lg text-white mb-2">画像を選択</h4>
              <p className="font-body text-gray-400 text-sm">変換したい画像をアップロード</p>
            </div>
            
            {/* Arrow */}
            <div className="hidden md:block text-accent-emerald/30">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
            
            {/* Step 2 */}
            <div className="flex flex-col items-center text-center max-w-xs">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-minecraft-water to-blue-400 flex items-center justify-center font-display font-bold text-2xl text-white mb-4">
                2
              </div>
              <h4 className="font-display font-semibold text-lg text-white mb-2">AI変換</h4>
              <p className="font-body text-gray-400 text-sm">AIが自動でブロックモデルを生成</p>
            </div>
            
            {/* Arrow */}
            <div className="hidden md:block text-accent-emerald/30">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
            
            {/* Step 3 */}
            <div className="flex flex-col items-center text-center max-w-xs">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent-gold to-yellow-500 flex items-center justify-center font-display font-bold text-2xl text-minecraft-darker mb-4">
                3
              </div>
              <h4 className="font-display font-semibold text-lg text-white mb-2">3Dで確認</h4>
              <p className="font-body text-gray-400 text-sm">インタラクティブなビューワーで確認</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



