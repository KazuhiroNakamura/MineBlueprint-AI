'use client';

import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { useRouter } from 'next/navigation';

interface UploadState {
  file: File | null;
  preview: string | null;
  isUploading: boolean;
  progress: number;
  error: string | null;
}

export default function ImageUploader() {
  const router = useRouter();
  const [state, setState] = useState<UploadState>({
    file: null,
    preview: null,
    isUploading: false,
    progress: 0,
    error: null,
  });

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setState(prev => ({ ...prev, error: '画像ファイルのみアップロード可能です' }));
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      setState(prev => ({ ...prev, error: 'ファイルサイズは10MB以下にしてください' }));
      return;
    }

    // Create preview
    const preview = URL.createObjectURL(file);
    setState({
      file,
      preview,
      isUploading: false,
      progress: 0,
      error: null,
    });
  }, []);

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'image/webp': ['.webp'],
    },
    maxFiles: 1,
  });

  const handleConvert = async () => {
    if (!state.file) return;

    setState(prev => ({ ...prev, isUploading: true, progress: 0 }));

    // Simulate upload progress
    const progressInterval = setInterval(() => {
      setState(prev => {
        if (prev.progress >= 90) {
          clearInterval(progressInterval);
          return prev;
        }
        return { ...prev, progress: prev.progress + 10 };
      });
    }, 200);

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    clearInterval(progressInterval);
    setState(prev => ({ ...prev, progress: 100 }));

    // Navigate to viewer with demo mode
    setTimeout(() => {
      router.push('/viewer');
    }, 500);
  };

  const handleReset = () => {
    if (state.preview) {
      URL.revokeObjectURL(state.preview);
    }
    setState({
      file: null,
      preview: null,
      isUploading: false,
      progress: 0,
      error: null,
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Upload Zone */}
      {!state.preview ? (
        <div
          {...getRootProps()}
          className={`
            relative overflow-hidden rounded-2xl border-2 border-dashed p-12 text-center cursor-pointer
            transition-all duration-300 group
            ${isDragActive && !isDragReject 
              ? 'border-accent-emerald bg-accent-emerald/10 scale-[1.02]' 
              : isDragReject
              ? 'border-red-500 bg-red-500/10'
              : 'border-gray-600 hover:border-accent-emerald/50 bg-minecraft-dark/50'
            }
          `}
        >
          <input {...getInputProps()} />
          
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-grid opacity-30 group-hover:opacity-50 transition-opacity" />
          
          {/* Icon */}
          <div className={`
            relative mx-auto w-20 h-20 rounded-2xl mb-6 flex items-center justify-center
            transition-all duration-300
            ${isDragActive 
              ? 'bg-accent-emerald/20 scale-110' 
              : 'bg-minecraft-dark group-hover:bg-accent-emerald/10'
            }
          `}>
            <svg 
              className={`w-10 h-10 transition-colors duration-300 ${
                isDragActive ? 'text-accent-emerald' : 'text-gray-400 group-hover:text-accent-emerald'
              }`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={1.5} 
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" 
              />
            </svg>
          </div>
          
          {/* Text */}
          <div className="relative">
            {isDragActive && !isDragReject ? (
              <p className="font-display font-semibold text-xl text-accent-emerald mb-2">
                ドロップしてアップロード
              </p>
            ) : isDragReject ? (
              <p className="font-display font-semibold text-xl text-red-500 mb-2">
                このファイル形式には対応していません
              </p>
            ) : (
              <>
                <p className="font-display font-semibold text-xl text-white mb-2">
                  画像をドラッグ＆ドロップ
                </p>
                <p className="font-body text-gray-400 mb-4">
                  または<span className="text-accent-emerald cursor-pointer hover:underline">ファイルを選択</span>
                </p>
              </>
            )}
            <p className="font-body text-sm text-gray-500">
              PNG, JPG, WebP 対応 • 最大 10MB
            </p>
          </div>
        </div>
      ) : (
        /* Preview */
        <div className="card p-6">
          {/* Image Preview */}
          <div className="relative rounded-xl overflow-hidden mb-6 bg-minecraft-darker">
            <img 
              src={state.preview} 
              alt="Preview" 
              className="w-full h-64 object-contain"
            />
            {state.isUploading && (
              <div className="absolute inset-0 bg-minecraft-darker/80 flex items-center justify-center">
                <div className="text-center">
                  <div className="relative w-24 h-24 mx-auto mb-4">
                    {/* Spinning blocks animation */}
                    <div className="absolute inset-0 animate-spin" style={{ animationDuration: '3s' }}>
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-minecraft-grass rounded-sm" />
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-minecraft-dirt rounded-sm" />
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-minecraft-stone rounded-sm" />
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-minecraft-wood rounded-sm" />
                    </div>
                    <div className="absolute inset-4 flex items-center justify-center">
                      <span className="font-display font-bold text-2xl text-accent-emerald">
                        {state.progress}%
                      </span>
                    </div>
                  </div>
                  <p className="font-body text-gray-300">変換中...</p>
                </div>
              </div>
            )}
          </div>

          {/* File Info */}
          <div className="flex items-center justify-between mb-6 p-4 bg-minecraft-darker/50 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent-emerald/20 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-accent-emerald" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <p className="font-body font-semibold text-white truncate max-w-xs">
                  {state.file?.name}
                </p>
                <p className="font-body text-sm text-gray-400">
                  {state.file && (state.file.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>
            {!state.isUploading && (
              <button
                onClick={handleReset}
                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                aria-label="リセット"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          {/* Progress Bar */}
          {state.isUploading && (
            <div className="mb-6">
              <div className="h-2 bg-minecraft-darker rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-accent-emerald to-minecraft-grass transition-all duration-300"
                  style={{ width: `${state.progress}%` }}
                />
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-4">
            <button
              onClick={handleReset}
              disabled={state.isUploading}
              className="btn-secondary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              やり直す
            </button>
            <button
              onClick={handleConvert}
              disabled={state.isUploading}
              className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {state.isUploading ? '変換中...' : '3Dモデルに変換'}
            </button>
          </div>
        </div>
      )}

      {/* Error Message */}
      {state.error && (
        <div className="mt-4 p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center gap-3">
          <svg className="w-5 h-5 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="font-body text-red-400">{state.error}</p>
          <button
            onClick={() => setState(prev => ({ ...prev, error: null }))}
            className="ml-auto text-red-500 hover:text-red-400"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}



