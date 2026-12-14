import { useEffect, useMemo, useState } from 'react';
import type {
  AiEngine,
  HistoryItem,
  LlmSettings,
  PresetItem,
  PromptParams,
  SelectedTag,
  TagItem,
} from './types/prompt';
import { BUILTIN_TEMPLATES, DEFAULT_PARAMS } from './data/templates';
import { compilePrompt, type CompiledPrompt } from './utils/promptBuilder';
import { expandPromptWithLlm } from './utils/llmClient';
import { Header } from './components/Header';
import { SubjectEditor } from './components/SubjectEditor';
import { TagLibrary } from './components/TagLibrary';
import { ActiveTagsPanel } from './components/ActiveTagsPanel';
import { ParamsPanel } from './components/ParamsPanel';
import { OutputPanel } from './components/OutputPanel';
import { PresetsHistoryPanel } from './components/PresetsHistoryPanel';
import { LlmSettingsModal } from './components/LlmSettingsModal';

const STORAGE_KEYS = {
  PRESETS: 'prompt_studio_presets_v1',
  HISTORY: 'prompt_studio_history_v1',
  THEME: 'prompt_studio_theme_v1',
  LLM: 'prompt_studio_llm_v1',
};

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [engine, setEngine] = useState<AiEngine>('midjourney');
  const [subjectJa, setSubjectJa] = useState<string>(BUILTIN_TEMPLATES[0].subjectJa);
  const [subjectEn, setSubjectEn] = useState<string>(BUILTIN_TEMPLATES[0].subjectEn);
  const [selectedTags, setSelectedTags] = useState<SelectedTag[]>(BUILTIN_TEMPLATES[0].tags);
  const [customNegative, setCustomNegative] = useState<string>('');
  const [params, setParams] = useState<PromptParams>(BUILTIN_TEMPLATES[0].params);

  const [customPresets, setCustomPresets] = useState<PresetItem[]>(() =>
    loadJson<PresetItem[]>(STORAGE_KEYS.PRESETS, [])
  );
  const [history, setHistory] = useState<HistoryItem[]>(() =>
    loadJson<HistoryItem[]>(STORAGE_KEYS.HISTORY, [])
  );
  const [llmSettings, setLlmSettings] = useState<LlmSettings>(() =>
    loadJson<LlmSettings>(STORAGE_KEYS.LLM, {
      provider: 'gemini',
      apiKey: '',
      model: 'gemini-2.5-flash',
    })
  );

  const [showLlmModal, setShowLlmModal] = useState(false);
  const [isExpanding, setIsExpanding] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PRESETS, JSON.stringify(customPresets));
  }, [customPresets]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LLM, JSON.stringify(llmSettings));
  }, [llmSettings]);

  const selectedIdSet = useMemo(
    () => new Set(selectedTags.map((t) => t.id)),
    [selectedTags]
  );

  const compiled = useMemo(
    () => compilePrompt(engine, subjectEn, selectedTags, customNegative, params),
    [engine, subjectEn, selectedTags, customNegative, params]
  );

  const allPresets = useMemo(
    () => [...customPresets, ...BUILTIN_TEMPLATES],
    [customPresets]
  );

  const handleToggleTag = (tag: TagItem) => {
    setSelectedTags((prev) => {
      const exists = prev.some((t) => t.id === tag.id);
      if (exists) {
        return prev.filter((t) => t.id !== tag.id);
      }
      return [
        ...prev,
        {
          id: tag.id,
          ja: tag.ja,
          en: tag.en,
          category: tag.category,
          weight: tag.defaultWeight ?? 1.0,
          isNegative: tag.category === 'negative',
        },
      ];
    });
  };

  const handleUpdateWeight = (id: string, delta: number) => {
    setSelectedTags((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const next = Math.min(1.8, Math.max(0.5, Number((t.weight + delta).toFixed(1))));
        return { ...t, weight: next };
      })
    );
  };

  const handleRemoveTag = (id: string) => {
    setSelectedTags((prev) => prev.filter((t) => t.id !== id));
  };

  const handleAddCustomTag = (enText: string, isNegative: boolean) => {
    const id = `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setSelectedTags((prev) => [
      ...prev,
      {
        id,
        ja: enText,
        en: enText,
        category: isNegative ? 'negative' : 'quality',
        weight: 1.0,
        isNegative,
      },
    ]);
  };

  const handleResetWorkspace = () => {
    setSubjectJa('');
    setSubjectEn('');
    setSelectedTags([]);
    setCustomNegative('');
    setParams(DEFAULT_PARAMS);
    setAiError(null);
  };

  const handleExpandWithAi = async () => {
    setAiError(null);
    if (!llmSettings.apiKey.trim()) {
      setShowLlmModal(true);
      return;
    }
    setIsExpanding(true);
    try {
      const result = await expandPromptWithLlm(
        llmSettings,
        engine,
        subjectJa,
        subjectEn,
        selectedTags
      );
      if (result.subjectEn) {
        setSubjectEn(result.subjectEn);
      }
      if (result.customNegative && (engine === 'sd' || engine === 'novelai')) {
        setCustomNegative((prev) =>
          prev.trim() ? `${prev.trim()}, ${result.customNegative}` : result.customNegative || ''
        );
      }
    } catch (err) {
      setAiError(err instanceof Error ? err.message : 'AI拡張中にエラーが発生しました。');
    } finally {
      setIsExpanding(false);
    }
  };

  const handleCopySuccess = (itemCompiled: CompiledPrompt) => {
    const entry: HistoryItem = {
      id: `hist-${Date.now()}`,
      engine,
      positive: itemCompiled.positive,
      negative: itemCompiled.negative,
      fullOutput: itemCompiled.fullOutput,
      subjectJa,
      subjectEn,
      tags: selectedTags,
      customNegative,
      params,
      createdAt: Date.now(),
    };
    setHistory((prev) => [entry, ...prev].slice(0, 30));
  };

  const handleSavePreset = (name: string) => {
    const newPreset: PresetItem = {
      id: `preset-${Date.now()}`,
      name,
      engine,
      subjectJa,
      subjectEn,
      tags: selectedTags,
      customNegative,
      params,
      createdAt: Date.now(),
      isBuiltIn: false,
    };
    setCustomPresets((prev) => [newPreset, ...prev]);
  };

  const handleLoadPreset = (preset: PresetItem) => {
    setEngine(preset.engine);
    setSubjectJa(preset.subjectJa);
    setSubjectEn(preset.subjectEn);
    setSelectedTags(preset.tags);
    setCustomNegative(preset.customNegative || '');
    setParams(preset.params);
    setAiError(null);
  };

  const handleLoadHistory = (item: HistoryItem) => {
    setEngine(item.engine);
    setSubjectJa(item.subjectJa);
    setSubjectEn(item.subjectEn);
    setSelectedTags(item.tags);
    setCustomNegative(item.customNegative || '');
    setParams(item.params);
    setAiError(null);
  };

  const handleDeletePreset = (id: string) => {
    setCustomPresets((prev) => prev.filter((p) => p.id !== id));
  };

  const handleImportPresets = (items: PresetItem[]) => {
    const sanitized = items
      .filter((i) => i && typeof i.name === 'string' && typeof i.subjectEn === 'string')
      .map((i) => ({
        ...i,
        id: `imported-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        isBuiltIn: false,
      }));
    setCustomPresets((prev) => [...sanitized, ...prev]);
  };

  return (
    <div className="app-shell">
      <Header
        engine={engine}
        onEngineChange={setEngine}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        hasApiKey={Boolean(llmSettings.apiKey.trim())}
        onOpenSettings={() => setShowLlmModal(true)}
        onResetWorkspace={handleResetWorkspace}
      />

      <main className="studio-main">
        <div className="workspace-column">
          <SubjectEditor
            subjectJa={subjectJa}
            subjectEn={subjectEn}
            onSubjectJaChange={setSubjectJa}
            onSubjectEnChange={setSubjectEn}
            onExpandWithAi={handleExpandWithAi}
            isExpanding={isExpanding}
            aiError={aiError}
          />

          <TagLibrary selectedIds={selectedIdSet} onToggleTag={handleToggleTag} />

          <ActiveTagsPanel
            engine={engine}
            tags={selectedTags}
            customNegative={customNegative}
            onUpdateWeight={handleUpdateWeight}
            onRemoveTag={handleRemoveTag}
            onAddCustomTag={handleAddCustomTag}
            onCustomNegativeChange={setCustomNegative}
          />

          <ParamsPanel engine={engine} params={params} onChange={setParams} />
        </div>

        <div className="workspace-column sticky-column">
          <OutputPanel
            engine={engine}
            compiled={compiled}
            onCopySuccess={handleCopySuccess}
            onSavePreset={handleSavePreset}
          />

          <PresetsHistoryPanel
            presets={allPresets}
            history={history}
            onLoadPreset={handleLoadPreset}
            onDeletePreset={handleDeletePreset}
            onLoadHistory={handleLoadHistory}
            onClearHistory={() => setHistory([])}
            onImportPresets={handleImportPresets}
          />
        </div>
      </main>

      {showLlmModal && (
        <LlmSettingsModal
          settings={llmSettings}
          onSave={setLlmSettings}
          onClose={() => setShowLlmModal(false)}
        />
      )}
    </div>
  );
}

export default App;
