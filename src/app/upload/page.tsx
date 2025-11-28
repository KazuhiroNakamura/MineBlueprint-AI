import Header from '@/components/Header';
import ImageUploader from '@/components/ImageUploader';

export default function UploadPage() {
  return (
    <main className="min-h-screen bg-minecraft-darker">
      <Header />
      
      {/* Background */}
      <div className="fixed inset-0 bg-grid opacity-30 pointer-events-none" />
      
      <div className="relative pt-32 pb-16 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="text-center mb-12">
            <h1 className="font-display font-bold text-4xl md:text-5xl text-white mb-4">
              画像を<span className="text-accent-emerald">アップロード</span>
            </h1>
            <p className="font-body text-xl text-gray-400 max-w-2xl mx-auto">
              変換したい画像を選択してください。
              <br className="hidden sm:block" />
              AIが自動的にマインクラフト風の3Dモデルを生成します。
            </p>
          </div>

          {/* Uploader Component */}
          <ImageUploader />

          {/* Tips */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <TipCard
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              }
              title="高解像度推奨"
              description="より詳細な3Dモデルを生成するには、高解像度の画像がおすすめです。"
            />
            <TipCard
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              }
              title="鮮やかな色合い"
              description="コントラストの高い画像は、ブロックの色分けがより明確になります。"
            />
            <TipCard
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                </svg>
              }
              title="シンプルな構図"
              description="背景がシンプルな画像は、被写体のブロック化がより正確になります。"
            />
          </div>
        </div>
      </div>
    </main>
  );
}

function TipCard({ 
  icon, 
  title, 
  description 
}: { 
  icon: React.ReactNode; 
  title: string; 
  description: string;
}) {
  return (
    <div className="card p-5 flex gap-4">
      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-accent-emerald/10 flex items-center justify-center text-accent-emerald">
        {icon}
      </div>
      <div>
        <h3 className="font-display font-semibold text-white mb-1">{title}</h3>
        <p className="font-body text-sm text-gray-400">{description}</p>
      </div>
    </div>
  );
}



