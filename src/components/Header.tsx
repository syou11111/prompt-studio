import React from 'react';
import { Sparkles, Moon, Sun, KeyRound, RotateCcw } from 'lucide-react';
import type { AiEngine } from '../types/prompt';

interface HeaderProps {
  engine: AiEngine;
  onEngineChange: (engine: AiEngine) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  hasApiKey: boolean;
  onOpenSettings: () => void;
  onResetWorkspace: () => void;
}

const ENGINES: { id: AiEngine; label: string }[] = [
  { id: 'midjourney', label: 'Midjourney' },
  { id: 'sd', label: 'Stable Diffusion' },
  { id: 'flux', label: 'Flux / DALL-E 3' },
  { id: 'novelai', label: 'NovelAI' },
];

export const Header: React.FC<HeaderProps> = ({
  engine,
  onEngineChange,
  theme,
  onToggleTheme,
  hasApiKey,
  onOpenSettings,
  onResetWorkspace,
}) => {
  return (
    <header className="studio-header">
      <div className="brand-group">
        <div className="brand-mark" aria-hidden="true">
          <Sparkles size={18} />
        </div>
        <div>
          <h1 className="brand-title">Prompt Studio</h1>
          <div className="brand-subtitle">画像生成AI プロンプト設計スタジオ</div>
        </div>
      </div>

      <nav className="engine-switcher" aria-label="ターゲットAIエンジン">
        {ENGINES.map((item) => (
          <button
            key={item.id}
            id={`engine-btn-${item.id}`}
            type="button"
            className={`engine-btn ${engine === item.id ? 'active' : ''}`}
            onClick={() => onEngineChange(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="header-actions">
        <button
          id="btn-reset-workspace"
          type="button"
          className="btn btn-subtle btn-sm"
          onClick={onResetWorkspace}
          title="入力内容をリセット"
        >
          <RotateCcw size={14} />
          リセット
        </button>

        <button
          id="btn-llm-settings"
          type="button"
          className={`btn btn-sm ${hasApiKey ? 'btn-success' : ''}`}
          onClick={onOpenSettings}
          title="LLM API設定"
        >
          <KeyRound size={14} />
          {hasApiKey ? 'AI設定済' : 'AI設定'}
        </button>

        <button
          id="btn-theme-toggle"
          type="button"
          className="btn btn-icon"
          onClick={onToggleTheme}
          aria-label="テーマ切り替え"
          title={theme === 'light' ? 'ダークモードへ' : 'ライトモードへ'}
        >
          {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
        </button>
      </div>
    </header>
  );
};
