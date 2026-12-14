import React, { useState } from 'react';
import { Trash2, Download, Upload, FolderOpen } from 'lucide-react';
import type { HistoryItem, PresetItem } from '../types/prompt';

interface PresetsHistoryPanelProps {
  presets: PresetItem[];
  history: HistoryItem[];
  onLoadPreset: (preset: PresetItem) => void;
  onDeletePreset: (id: string) => void;
  onLoadHistory: (item: HistoryItem) => void;
  onClearHistory: () => void;
  onImportPresets: (items: PresetItem[]) => void;
}

export const PresetsHistoryPanel: React.FC<PresetsHistoryPanelProps> = ({
  presets,
  history,
  onLoadPreset,
  onDeletePreset,
  onLoadHistory,
  onClearHistory,
  onImportPresets,
}) => {
  const [tab, setTab] = useState<'presets' | 'history'>('presets');

  const handleExportJson = () => {
    const customOnly = presets.filter((p) => !p.isBuiltIn);
    const blob = new Blob([JSON.stringify(customOnly, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'prompt-studio-presets.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (Array.isArray(parsed)) {
          onImportPresets(parsed);
        }
      } catch {
        // Ignore invalid JSON silently
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <section className="panel" aria-label="テンプレートと履歴">
      <div className="tab-bar" role="tablist">
        <button
          id="tab-presets"
          type="button"
          role="tab"
          aria-selected={tab === 'presets'}
          className={`tab-btn ${tab === 'presets' ? 'active' : ''}`}
          onClick={() => setTab('presets')}
        >
          テンプレート・プリセット ({presets.length})
        </button>
        <button
          id="tab-history"
          type="button"
          role="tab"
          aria-selected={tab === 'history'}
          className={`tab-btn ${tab === 'history' ? 'active' : ''}`}
          onClick={() => setTab('history')}
        >
          コピー履歴 ({history.length})
        </button>
      </div>

      <div className="panel-body">
        {tab === 'presets' && (
          <>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.45rem', marginBottom: '0.75rem' }}>
              <button
                type="button"
                className="btn btn-sm"
                onClick={handleExportJson}
                title="保存したプリセットをJSONで書き出し"
              >
                <Download size={13} />
                JSON書出
              </button>
              <label className="btn btn-sm" style={{ cursor: 'pointer' }}>
                <Upload size={13} />
                JSON読込
                <input
                  type="file"
                  accept=".json,application/json"
                  style={{ display: 'none' }}
                  onChange={handleImportJson}
                />
              </label>
            </div>

            <div className="list-stack">
              {presets.map((preset) => (
                <div key={preset.id} className="list-card">
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      <h3 className="list-card-title">{preset.name}</h3>
                      <span className="panel-badge">{preset.engine.toUpperCase()}</span>
                    </div>
                    <div className="list-card-preview">
                      {preset.subjectJa || preset.subjectEn}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.35rem', flexShrink: 0 }}>
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => onLoadPreset(preset)}
                    >
                      <FolderOpen size={13} />
                      読込
                    </button>
                    {!preset.isBuiltIn && (
                      <button
                        type="button"
                        className="btn btn-sm"
                        onClick={() => onDeletePreset(preset.id)}
                        aria-label={`${preset.name}を削除`}
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === 'history' && (
          <>
            {history.length > 0 && (
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '0.65rem' }}>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={onClearHistory}
                >
                  <Trash2 size={13} />
                  履歴をクリア
                </button>
              </div>
            )}

            {history.length === 0 ? (
              <div className="empty-state">
                プロンプトをコピーすると、ここに履歴が自動保存されます。
              </div>
            ) : (
              <div className="list-stack">
                {history.map((item) => (
                  <div key={item.id} className="list-card">
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.2rem' }}>
                        <span className="panel-badge">{item.engine.toUpperCase()}</span>
                        <span className="helper-text">
                          {new Date(item.createdAt).toLocaleTimeString('ja-JP', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                      <div className="list-card-preview">{item.positive}</div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => onLoadHistory(item)}
                    >
                      復元
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};
