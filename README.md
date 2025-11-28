# MineBlueprint AI 🎮

写真をマインクラフト風の3Dブロックモデルに変換するWebアプリケーション。

![MineBlueprint AI](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?style=flat-square&logo=typescript)
![React Three Fiber](https://img.shields.io/badge/R3F-8.15-orange?style=flat-square)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat-square&logo=tailwindcss)

## 🚀 機能

### フェーズ1（実装済み）

- **モダンなランディングページ**: ヘッダー付きの美しいLPデザイン
- **画像アップロード**: ドラッグ＆ドロップ対応のアップロード画面
- **3Dビューワー**: 
  - React Three Fiberを使用したインタラクティブな3D表示
  - テストデータとして10×10×10のブロックハウスを表示
  - OrbitControlsによるマウス操作（回転・ズーム・パン）
  - ワイヤーフレーム表示切り替え
  - グリッド表示切り替え
  - 自動回転機能

## 🛠️ 技術スタック

| カテゴリ | 技術 |
|---------|------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| 3D Library | React Three Fiber, Drei |
| Database/Auth | Supabase (準備済み) |

## 📦 インストール

```bash
# リポジトリをクローン
git clone https://github.com/your-username/mineblueprint-ai.git
cd mineblueprint-ai

# 依存関係をインストール
npm install

# 開発サーバーを起動
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

## 📁 プロジェクト構造

```
src/
├── app/
│   ├── globals.css      # グローバルスタイル
│   ├── layout.tsx       # ルートレイアウト
│   ├── page.tsx         # ランディングページ
│   ├── upload/
│   │   └── page.tsx     # アップロードページ
│   └── viewer/
│       └── page.tsx     # 3Dビューワーページ
├── components/
│   ├── Header.tsx       # ヘッダーコンポーネント
│   ├── HeroSection.tsx  # ヒーローセクション
│   ├── FeaturesSection.tsx # 機能紹介セクション
│   ├── Footer.tsx       # フッター
│   ├── ImageUploader.tsx # 画像アップロードコンポーネント
│   ├── ViewerControls.tsx # ビューワーコントロール
│   └── three/
│       ├── Block.tsx    # 単一ブロックコンポーネント
│       ├── VoxelModel.tsx # ボクセルモデル（インスタンシング）
│       ├── Scene.tsx    # Three.jsシーン
│       └── ThreeViewer.tsx # ビューワーラッパー
├── lib/
│   ├── supabase.ts      # Supabaseクライアント
│   └── testData.ts      # テストデータ生成
└── types/
    └── index.ts         # 型定義
```

## 🎮 使い方

1. **ホームページ**: アプリの概要を確認
2. **アップロード**: 画像をドラッグ＆ドロップまたは選択
3. **3Dビューワー**: 
   - マウスドラッグで回転
   - スクロールでズーム
   - 右クリック+ドラッグで移動

## 🔧 環境変数

Supabaseを使用する場合、`.env.local`ファイルを作成:

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

## 🗺️ ロードマップ

### フェーズ2（予定）
- [ ] 実際の画像→ボクセル変換アルゴリズム実装
- [ ] Supabase認証統合
- [ ] モデル保存機能

### フェーズ3（予定）
- [ ] AIによる高度な変換
- [ ] エクスポート機能（GLB/OBJ/Schematic）
- [ ] ギャラリー機能

## 📝 スクリプト

```bash
npm run dev      # 開発サーバー起動
npm run build    # プロダクションビルド
npm run start    # プロダクションサーバー起動
npm run lint     # ESLintチェック
```

## 🤝 コントリビュート

プルリクエストを歓迎します！大きな変更を行う場合は、まずIssueを開いて議論してください。

## 📄 ライセンス

MIT License

---

Made with ❤️ and ⬛ blocks
