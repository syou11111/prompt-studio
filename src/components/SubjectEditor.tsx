import React, { useMemo } from 'react';
import { Languages, Wand2, ArrowDownToLine } from 'lucide-react';
import { translateJapaneseSubject } from '../data/dictionary';

interface SubjectEditorProps {
  subjectJa: string;
  subjectEn: string;
  onSubjectJaChange: (val: string) => void;
  onSubjectEnChange: (val: string) => void;
  onExpandWithAi: () => void;
  isExpanding: boolean;
  aiError: string | null;
}

export const SubjectEditor: React.FC<SubjectEditorProps> = ({
  subjectJa,
  subjectEn,
  onSubjectJaChange,
  onSubjectEnChange,
  onExpandWithAi,
  isExpanding,
  aiError,
}) => {
  const offlineResult = useMemo(() => translateJapaneseSubject(subjectJa), [subjectJa]);

  const handleApplyOffline = () => {
    if (offlineResult.english) {
      onSubjectEnChange(offlineResult.english);
    }
  };

  return (
    <section className="panel" aria-labelledby="subject-panel-title">
      <div className="panel-header">
        <div className="panel-title-group">
          <Languages size={16} />
          <h2 id="subject-panel-title" className="panel-title">
            1. メインの被写体・シーン（日本語 → 英語）
          </h2>
        </div>
        <button
          id="btn-ai-expand"
          type="button"
          className="btn btn-primary btn-sm"
          onClick={onExpandWithAi}
          disabled={isExpanding || (!subjectJa.trim() && !subjectEn.trim())}
        >
          <Wand2 size={14} />
          {isExpanding ? 'AI拡張中...' : 'AIでプロンプト拡張'}
        </button>
      </div>

      <div className="panel-body">
        <div>
          <label htmlFor="input-subject-ja" className="field-label">
            描きたいイメージ（日本語または英語で自由に入力）
          </label>
          <textarea
            id="input-subject-ja"
            className="textarea"
            placeholder="例：雨の降る深夜の東京の路地裏、ネオン看板と水たまりの反射、後ろ姿の少女"
            value={subjectJa}
            onChange={(e) => onSubjectJaChange(e.target.value)}
          />
        </div>

        {subjectJa.trim() && (
          <div className="translation-box">
            <div className="translation-header">
              <span>内蔵辞書による自動英語変換プレビュー</span>
              {offlineResult.english && (
                <button
                  id="btn-apply-offline-translation"
                  type="button"
                  className="btn btn-sm"
                  onClick={handleApplyOffline}
                >
                  <ArrowDownToLine size={13} />
                  英語欄に反映
                </button>
              )}
            </div>
            <div style={{ fontSize: '0.82rem', fontFamily: 'var(--font-mono)' }}>
              {offlineResult.english || '一致するキーワードが見つかりません（英語欄に直接入力するか、AI拡張をご利用ください）'}
            </div>

            {offlineResult.matches.length > 0 && (
              <div className="matched-terms">
                {offlineResult.matches.map((m, idx) => (
                  <span key={`${m.ja}-${idx}`} className="matched-pill">
                    {m.ja} → <strong>{m.en}</strong>
                  </span>
                ))}
              </div>
            )}

            {offlineResult.hasUntranslatedJapanese && (
              <div className="helper-text" style={{ marginTop: '0.45rem' }}>
                ※ 辞書にない表現が含まれています。「AIでプロンプト拡張」を使うと自然な英語表現に補完できます。
              </div>
            )}
          </div>
        )}

        {aiError && (
          <div className="error-banner" style={{ marginTop: '0.75rem' }}>
            {aiError}
          </div>
        )}

        <div style={{ marginTop: '0.85rem' }}>
          <label htmlFor="input-subject-en" className="field-label">
            英語プロンプト本体（直接編集・微調整可能）
          </label>
          <textarea
            id="input-subject-en"
            className="textarea"
            style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem' }}
            placeholder="例：narrow back alley in Tokyo at night, falling rain, wet pavement reflections"
            value={subjectEn}
            onChange={(e) => onSubjectEnChange(e.target.value)}
          />
        </div>
      </div>
    </section>
  );
};
