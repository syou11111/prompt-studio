import React from 'react';
import { Settings2 } from 'lucide-react';
import type { AiEngine, AspectRatio, PromptParams } from '../types/prompt';

interface ParamsPanelProps {
  engine: AiEngine;
  params: PromptParams;
  onChange: (next: PromptParams) => void;
}

const RATIOS: { id: AspectRatio; w: number; h: number }[] = [
  { id: '1:1', w: 18, h: 18 },
  { id: '16:9', w: 24, h: 13.5 },
  { id: '9:16', w: 13.5, h: 24 },
  { id: '4:3', w: 21, h: 16 },
  { id: '3:2', w: 22, h: 15 },
  { id: '21:9', w: 26, h: 11 },
];

export const ParamsPanel: React.FC<ParamsPanelProps> = ({ engine, params, onChange }) => {
  const update = <K extends keyof PromptParams>(key: K, value: PromptParams[K]) => {
    onChange({ ...params, [key]: value });
  };

  return (
    <section className="panel" aria-labelledby="params-panel-title">
      <div className="panel-header">
        <div className="panel-title-group">
          <Settings2 size={16} />
          <h2 id="params-panel-title" className="panel-title">
            4. アスペクト比・生成パラメータ
          </h2>
        </div>
      </div>

      <div className="panel-body">
        <div className="field-label">アスペクト比（比率プレビュー）</div>
        <div className="ratio-grid">
          {RATIOS.map((r) => (
            <button
              key={r.id}
              id={`ratio-btn-${r.id.replace(':', '-')}`}
              type="button"
              className={`ratio-btn ${params.aspectRatio === r.id ? 'active' : ''}`}
              onClick={() => update('aspectRatio', r.id)}
            >
              <div
                className="ratio-box"
                style={{ width: `${r.w}px`, height: `${r.h}px` }}
                aria-hidden="true"
              />
              <span className="ratio-label">{r.id}</span>
            </button>
          ))}
        </div>

        {engine === 'midjourney' && (
          <div className="params-grid">
            <div>
              <label htmlFor="select-mj-version" className="field-label">
                モデルバージョン (--v)
              </label>
              <select
                id="select-mj-version"
                className="select input-sm"
                value={params.mjVersion}
                onChange={(e) => update('mjVersion', e.target.value)}
              >
                <option value="6.1">v6.1 (最新・汎用)</option>
                <option value="6.0">v6.0</option>
                <option value="niji 6">Niji 6 (アニメ・イラスト特化)</option>
              </select>
            </div>

            <div>
              <label htmlFor="input-mj-seed" className="field-label">
                シード値 (--seed / 任意)
              </label>
              <input
                id="input-mj-seed"
                type="text"
                className="input input-sm"
                placeholder="例: 123456"
                value={params.seed}
                onChange={(e) => update('seed', e.target.value.replace(/[^0-9]/g, ''))}
              />
            </div>

            <div>
              <div className="range-row">
                <span>芸術性 (--stylize)</span>
                <span className="range-val">{params.mjStylize}</span>
              </div>
              <input
                id="range-mj-stylize"
                type="range"
                min={0}
                max={1000}
                step={50}
                className="range-input"
                value={params.mjStylize}
                onChange={(e) => update('mjStylize', Number(e.target.value))}
              />
            </div>

            <div>
              <div className="range-row">
                <span>バリエーション (--chaos)</span>
                <span className="range-val">{params.mjChaos}</span>
              </div>
              <input
                id="range-mj-chaos"
                type="range"
                min={0}
                max={100}
                step={5}
                className="range-input"
                value={params.mjChaos}
                onChange={(e) => update('mjChaos', Number(e.target.value))}
              />
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', gridColumn: '1 / -1' }}>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={params.mjRaw}
                  onChange={(e) => update('mjRaw', e.target.checked)}
                />
                --style raw（忠実・写真寄り）
              </label>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={params.mjTile}
                  onChange={(e) => update('mjTile', e.target.checked)}
                />
                --tile（シームレス柄）
              </label>
            </div>
          </div>
        )}

        {(engine === 'sd' || engine === 'novelai') && (
          <div className="params-grid">
            <div>
              <div className="range-row">
                <span>ステップ数 (Steps)</span>
                <span className="range-val">{params.sdSteps}</span>
              </div>
              <input
                id="range-sd-steps"
                type="range"
                min={10}
                max={60}
                step={1}
                className="range-input"
                value={params.sdSteps}
                onChange={(e) => update('sdSteps', Number(e.target.value))}
              />
            </div>

            <div>
              <div className="range-row">
                <span>CFG Scale (忠実度)</span>
                <span className="range-val">{params.sdCfg.toFixed(1)}</span>
              </div>
              <input
                id="range-sd-cfg"
                type="range"
                min={1}
                max={15}
                step={0.5}
                className="range-input"
                value={params.sdCfg}
                onChange={(e) => update('sdCfg', Number(e.target.value))}
              />
            </div>

            <div>
              <label htmlFor="select-sd-sampler" className="field-label">
                サンプラー推奨メモ
              </label>
              <select
                id="select-sd-sampler"
                className="select input-sm"
                value={params.sdSampler}
                onChange={(e) => update('sdSampler', e.target.value)}
              >
                <option value="DPM++ 2M Karras">DPM++ 2M Karras</option>
                <option value="Euler a">Euler a</option>
                <option value="DPM++ SDE Karras">DPM++ SDE Karras</option>
                <option value="UniPC">UniPC</option>
              </select>
            </div>

            <div>
              <label htmlFor="input-sd-seed" className="field-label">
                シード値（任意）
              </label>
              <input
                id="input-sd-seed"
                type="text"
                className="input input-sm"
                placeholder="ランダム（空欄）"
                value={params.seed}
                onChange={(e) => update('seed', e.target.value.replace(/[^0-9]/g, ''))}
              />
            </div>
          </div>
        )}

        {engine === 'flux' && (
          <div className="params-grid">
            <div style={{ gridColumn: '1 / -1' }}>
              <label htmlFor="select-flux-tone" className="field-label">
                表現トーン
              </label>
              <select
                id="select-flux-tone"
                className="select input-sm"
                value={params.fluxTone}
                onChange={(e) =>
                  update('fluxTone', e.target.value as PromptParams['fluxTone'])
                }
              >
                <option value="cinematic">Cinematic（映画的・重厚）</option>
                <option value="vivid">Vivid（鮮やか・ドラマチック）</option>
                <option value="natural">Natural（自然・写真的）</option>
              </select>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
