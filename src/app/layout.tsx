import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MineBlueprint AI - Transform Images to Minecraft 3D Models',
  description: 'Upload any image and transform it into a stunning Minecraft-style 3D block model. Create, explore, and share your voxel art.',
  keywords: ['minecraft', '3D', 'voxel', 'image converter', 'block art', 'pixel art'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}



