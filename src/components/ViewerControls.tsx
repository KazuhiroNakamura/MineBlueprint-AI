'use client';

interface ViewerControlsProps {
  autoRotate: boolean;
  showWireframe: boolean;
  showGrid: boolean;
  onAutoRotateChange: (value: boolean) => void;
  onWireframeChange: (value: boolean) => void;
  onGridChange: (value: boolean) => void;
  onResetView: () => void;
}

export default function ViewerControls({
  autoRotate,
  showWireframe,
  showGrid,
  onAutoRotateChange,
  onWireframeChange,
  onGridChange,
  onResetView,
}: ViewerControlsProps) {
  return (
    <div className="glass rounded-xl p-4 space-y-4">
      <h3 className="font-display font-semibold text-white text-lg mb-4">
        コントロール
      </h3>
      
      {/* Auto Rotate Toggle */}
      <ToggleSwitch
        label="自動回転"
        icon={
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        }
        checked={autoRotate}
        onChange={onAutoRotateChange}
      />
      
      {/* Wireframe Toggle */}
      <ToggleSwitch
        label="ワイヤーフレーム"
        icon={
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
          </svg>
        }
        checked={showWireframe}
        onChange={onWireframeChange}
      />
      
      {/* Grid Toggle */}
      <ToggleSwitch
        label="グリッド表示"
        icon={
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
          </svg>
        }
        checked={showGrid}
        onChange={onGridChange}
      />
      
      {/* Divider */}
      <div className="border-t border-accent-emerald/20 pt-4">
        {/* Reset View Button */}
        <button
          onClick={onResetView}
          className="w-full py-2 px-4 bg-minecraft-dark hover:bg-accent-emerald/20 border border-accent-emerald/30 rounded-lg font-body text-sm text-gray-300 hover:text-accent-emerald transition-all duration-200 flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          ビューをリセット
        </button>
      </div>
      
      {/* Instructions */}
      <div className="border-t border-accent-emerald/20 pt-4">
        <h4 className="font-body font-semibold text-gray-400 text-sm mb-2">操作方法</h4>
        <ul className="space-y-1 text-xs text-gray-500 font-body">
          <li className="flex items-center gap-2">
            <span className="text-accent-emerald">●</span>
            ドラッグで回転
          </li>
          <li className="flex items-center gap-2">
            <span className="text-accent-gold">●</span>
            スクロールでズーム
          </li>
          <li className="flex items-center gap-2">
            <span className="text-minecraft-water">●</span>
            右クリック+ドラッグで移動
          </li>
        </ul>
      </div>
    </div>
  );
}

// Toggle Switch Component
interface ToggleSwitchProps {
  label: string;
  icon: React.ReactNode;
  checked: boolean;
  onChange: (value: boolean) => void;
}

function ToggleSwitch({ label, icon, checked, onChange }: ToggleSwitchProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <span className={`${checked ? 'text-accent-emerald' : 'text-gray-500'} transition-colors`}>
          {icon}
        </span>
        <span className="font-body text-sm text-gray-300">{label}</span>
      </div>
      <button
        onClick={() => onChange(!checked)}
        className={`
          relative w-12 h-6 rounded-full transition-colors duration-200
          ${checked ? 'bg-accent-emerald' : 'bg-minecraft-dark border border-gray-600'}
        `}
        role="switch"
        aria-checked={checked}
      >
        <span
          className={`
            absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform duration-200
            ${checked ? 'translate-x-6' : 'translate-x-0'}
          `}
        />
      </button>
    </div>
  );
}



