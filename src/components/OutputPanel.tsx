import React, { useState } from 'react';
import { Terminal, Copy, Check, BookmarkPlus } from 'lucide-react';
import type { AiEngine } from '../types/prompt';
import type { CompiledPrompt } from '../utils/promptBuilder';

interface OutputPanelProps {
  engine: AiEngine;
  compiled: CompiledPrompt;
  onCopySuccess: (compiled: CompiledPrompt) => void;
  onSavePreset: (name: string) => void;
}

export const OutputPanel: React.FC<OutputPanelProps> = ({
  engine,
  compiled,
  onCopySuccess,
  onSavePreset,
}) => {
  const [copiedKey, setCopiedKey] = useState<'pos' | 'neg' | 'full' | null>(null);
  const [presetName, setPresetName] = useState('');
  const [showSaveRow, setShowSaveRow] = useState(false);

  const handleCopy = async (text: string, key: 'pos' | 'neg' | 'full') => {
    if (!text.trim()) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for non-secure contexts
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedKey(key);
    onCopySuccess(compiled);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleSaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = presetName.trim();
    if (!trimmed) return;
    onSavePreset(trimmed);
    setPresetName('');
    setShowSaveRow(false);
  };

  return (
    <section className="panel" aria-labelledby="output-panel-title">
      <div className="panel-header">
        <div className="panel-title-group">
          <Terminal size={16} />
          <h2 id="output-panel-title" className="panel-title">
            生成プロンプト出力
          </h2>
        </div>
        <button
          id="btn-toggle-save-preset"
          type="button"
          className="btn btn-sm"
          onClick={() => setShowSaveRow((v) => !v)}
        >
          <BookmarkPlus size={14} />
          プリセット保存
        </button>
      </div>

      <div className="panel-body">
        {showSaveRow && (
          <form
            onSubmit={handleSaveSubmit}
            style={{
              display: 'flex',
              gap: '0.45rem',
              marginBottom: '0.85rem',
              padding: '0.65rem',
              backgroundColor: 'var(--bg-subtle)',
              borderRadius: 'var(--radius-md)',
            }}
          >
            <input
              id="input-preset-name"
              type="text"
              className="input input-sm"
              placeholder="プリセット名を入力..."
              value={presetName}
              onChange={(e) => setPresetName(e.target.value)}
              autoFocus
            />
            <button id="btn-confirm-save-preset" type="submit" className="btn btn-primary btn-sm">
              保存
            </button>
          </form>
        )}

        <div>
          <div className="field-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>ポジティブプロンプト</span>
            <span className="helper-text">{compiled.positive.length} 文字</span>
          </div>
          <div id="output-positive" className="prompt-output-box">
            {compiled.positive || '（被写体やタグを入力すると、ここにプロンプトが生成されます）'}
          </div>
        </div>

        {(engine === 'sd' || engine === 'novelai' || compiled.negative) && (
          <div style={{ marginTop: '0.8rem' }}>
            <div className="field-label" style={{ color: 'var(--neg)' }}>
              {engine === 'midjourney' ? '除外パラメータ (--no)' : 'ネガティブプロンプト'}
            </div>
            <div id="output-negative" className="prompt-output-box negative">
              {compiled.negative || '（なし）'}
            </div>
          </div>
        )}

        {compiled.parametersLine && (
          <div style={{ marginTop: '0.7rem' }}>
            <div className="field-label">パラメータ</div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--text-secondary)',
                backgroundColor: 'var(--bg-subtle)',
                padding: '0.45rem 0.7rem',
                borderRadius: 'var(--radius-sm)',
              }}
            >
              {compiled.parametersLine}
            </div>
          </div>
        )}

        <div className="output-actions">
          <button
            id="btn-copy-full"
            type="button"
            className={`btn ${copiedKey === 'full' ? 'btn-success' : 'btn-primary'}`}
            style={{ flex: 1 }}
            onClick={() => handleCopy(compiled.fullOutput, 'full')}
            disabled={!compiled.positive}
          >
            {copiedKey === 'full' ? <Check size={15} /> : <Copy size={15} />}
            {copiedKey === 'full' ? 'コピーしました' : '全体をコピー'}
          </button>

          <button
            id="btn-copy-positive"
            type="button"
            className={`btn ${copiedKey === 'pos' ? 'btn-success' : ''}`}
            onClick={() => handleCopy(compiled.positive, 'pos')}
            disabled={!compiled.positive}
          >
            {copiedKey === 'pos' ? <Check size={14} /> : <Copy size={14} />}
            Positiveのみ
          </button>

          {compiled.negative && (
            <button
              id="btn-copy-negative"
              type="button"
              className={`btn ${copiedKey === 'neg' ? 'btn-success' : ''}`}
              onClick={() => handleCopy(compiled.negative, 'neg')}
            >
              {copiedKey === 'neg' ? <Check size={14} /> : <Copy size={14} />}
              Negativeのみ
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
