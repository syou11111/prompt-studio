import React, { useState } from 'react';
import { X } from 'lucide-react';
import type { LlmProvider, LlmSettings } from '../types/prompt';

interface LlmSettingsModalProps {
  settings: LlmSettings;
  onSave: (next: LlmSettings) => void;
  onClose: () => void;
}

export const LlmSettingsModal: React.FC<LlmSettingsModalProps> = ({
  settings,
  onSave,
  onClose,
}) => {
  const [provider, setProvider] = useState<LlmProvider>(settings.provider);
  const [apiKey, setApiKey] = useState(settings.apiKey);
  const [model, setModel] = useState(settings.model);

  const handleProviderChange = (nextProvider: LlmProvider) => {
    setProvider(nextProvider);
    setModel(nextProvider === 'gemini' ? 'gemini-2.5-flash' : 'gpt-4o-mini');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ provider, apiKey: apiKey.trim(), model: model.trim() });
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="llm-modal-title">
      <div className="modal-card">
        <div className="modal-header">
          <h2 id="llm-modal-title" className="panel-title">
            AIプロンプト拡張設定（LLM API）
          </h2>
          <button type="button" className="btn btn-icon" onClick={onClose} aria-label="閉じる">
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <p className="helper-text" style={{ margin: 0 }}>
              日本語のイメージ入力を自然な英語プロンプトへ翻訳・拡張する際に使用します。APIキーはお使いのブラウザのローカルストレージのみに保存され、外部サーバーへ送信されることはありません。
            </p>

            <div>
              <label htmlFor="select-llm-provider" className="field-label">
                AIプロバイダー
              </label>
              <select
                id="select-llm-provider"
                className="select"
                value={provider}
                onChange={(e) => handleProviderChange(e.target.value as LlmProvider)}
              >
                <option value="gemini">Google Gemini API</option>
                <option value="openai">OpenAI API</option>
              </select>
            </div>

            <div>
              <label htmlFor="input-llm-model" className="field-label">
                モデル名
              </label>
              <input
                id="input-llm-model"
                type="text"
                className="input"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder={provider === 'gemini' ? 'gemini-2.5-flash' : 'gpt-4o-mini'}
              />
            </div>

            <div>
              <label htmlFor="input-llm-apikey" className="field-label">
                APIキー
              </label>
              <input
                id="input-llm-apikey"
                type="password"
                className="input"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder={provider === 'gemini' ? 'AIza...' : 'sk-...'}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn" onClick={onClose}>
              キャンセル
            </button>
            <button id="btn-save-llm-settings" type="submit" className="btn btn-primary">
              保存する
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
