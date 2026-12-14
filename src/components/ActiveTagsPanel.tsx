import React, { useState } from 'react';
import { SlidersHorizontal, X, Plus } from 'lucide-react';
import type { AiEngine, SelectedTag } from '../types/prompt';

interface ActiveTagsPanelProps {
  engine: AiEngine;
  tags: SelectedTag[];
  customNegative: string;
  onUpdateWeight: (id: string, delta: number) => void;
  onRemoveTag: (id: string) => void;
  onAddCustomTag: (enText: string, isNegative: boolean) => void;
  onCustomNegativeChange: (val: string) => void;
}

export const ActiveTagsPanel: React.FC<ActiveTagsPanelProps> = ({
  engine,
  tags,
  customNegative,
  onUpdateWeight,
  onRemoveTag,
  onAddCustomTag,
  onCustomNegativeChange,
}) => {
  const [customInput, setCustomInput] = useState('');
  const [customIsNeg, setCustomIsNeg] = useState(false);

  const positiveTags = tags.filter((t) => !t.isNegative);
  const negativeTags = tags.filter((t) => t.isNegative);

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customInput.trim();
    if (!trimmed) return;
    onAddCustomTag(trimmed, customIsNeg);
    setCustomInput('');
  };

  return (
    <section className="panel" aria-labelledby="active-tags-title">
      <div className="panel-header">
        <div className="panel-title-group">
          <SlidersHorizontal size={16} />
          <h2 id="active-tags-title" className="panel-title">
            3. 選択中タグ・重み付け調整
          </h2>
          <span className="panel-badge">{tags.length}個</span>
        </div>
        <span className="helper-text">
          {engine === 'sd' && 'SD構文: (tag:1.2)'}
          {engine === 'novelai' && 'NAI構文: {{tag}}'}
          {engine === 'midjourney' && 'MJ構文: tag::1.2'}
          {engine === 'flux' && 'Flux: 自然言語強調'}
        </span>
      </div>

      <div className="panel-body">
        {positiveTags.length === 0 ? (
          <div className="empty-state" style={{ padding: '0.9rem' }}>
            上のライブラリから画風や照明などのタグをクリックして追加してください。
          </div>
        ) : (
          <div className="chip-list">
            {positiveTags.map((tag) => (
              <div key={tag.id} className="active-chip">
                <span className="chip-label" title={tag.en}>
                  {tag.ja}
                </span>
                <div className="chip-weight-ctrl">
                  <button
                    type="button"
                    className="chip-weight-btn"
                    onClick={() => onUpdateWeight(tag.id, -0.1)}
                    aria-label={`${tag.ja}の重みを下げる`}
                  >
                    -
                  </button>
                  <span className="chip-weight-val">{tag.weight.toFixed(1)}</span>
                  <button
                    type="button"
                    className="chip-weight-btn"
                    onClick={() => onUpdateWeight(tag.id, 0.1)}
                    aria-label={`${tag.ja}の重みを上げる`}
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  className="chip-remove"
                  onClick={() => onRemoveTag(tag.id)}
                  aria-label={`${tag.ja}を削除`}
                >
                  <X size={13} />
                </button>
              </div>
            ))}
          </div>
        )}

        {negativeTags.length > 0 && (
          <div style={{ marginTop: '0.9rem' }}>
            <div className="field-label" style={{ color: 'var(--neg)' }}>
              ネガティブタグ（除外要素）
            </div>
            <div className="chip-list">
              {negativeTags.map((tag) => (
                <div key={tag.id} className="active-chip negative">
                  <span className="chip-label" title={tag.en}>
                    {tag.ja}
                  </span>
                  <button
                    type="button"
                    className="chip-remove"
                    onClick={() => onRemoveTag(tag.id)}
                    aria-label={`${tag.ja}を削除`}
                  >
                    <X size={13} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <form
          onSubmit={handleAddCustom}
          style={{
            display: 'flex',
            gap: '0.45rem',
            marginTop: '0.95rem',
            alignItems: 'center',
            flexWrap: 'wrap',
          }}
        >
          <input
            id="input-custom-tag"
            type="text"
            className="input input-sm"
            style={{ flex: '1 1 180px' }}
            placeholder="カスタム英語タグを追加 (例: volumetric fog)"
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
          />
          <label
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
              fontSize: '0.78rem',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
            }}
          >
            <input
              type="checkbox"
              checked={customIsNeg}
              onChange={(e) => setCustomIsNeg(e.target.checked)}
            />
            ネガティブ
          </label>
          <button id="btn-add-custom-tag" type="submit" className="btn btn-sm">
            <Plus size={14} />
            追加
          </button>
        </form>

        <div style={{ marginTop: '0.85rem' }}>
          <label htmlFor="input-custom-negative" className="field-label">
            自由記述ネガティブプロンプト（任意）
          </label>
          <input
            id="input-custom-negative"
            type="text"
            className="input input-sm"
            style={{ fontFamily: 'var(--font-mono)' }}
            placeholder="例：nsfw, extra limbs, distorted face"
            value={customNegative}
            onChange={(e) => onCustomNegativeChange(e.target.value)}
          />
        </div>
      </div>
    </section>
  );
};
