import type { AiEngine, LlmSettings, SelectedTag } from '../types/prompt';

export interface LlmExpansionResult {
  subjectEn: string;
  customNegative?: string;
}

const ENGINE_INSTRUCTIONS: Record<AiEngine, string> = {
  sd: 'Format as comma-separated Stable Diffusion / ComfyUI English tags and concise descriptive phrases. Keep it vivid and concrete.',
  midjourney:
    'Format as rich Midjourney v6 English prompt phrases separated by commas, focusing on visual subject, lighting, mood, and composition without --flags.',
  flux: 'Format as a cohesive, fluent natural-language English paragraph describing the scene, subject, lighting, camera, and atmosphere in detail.',
  novelai:
    'Format as comma-separated NovelAI anime/illustration English tags, clear and evocative.',
};

export async function expandPromptWithLlm(
  settings: LlmSettings,
  engine: AiEngine,
  subjectJa: string,
  currentSubjectEn: string,
  selectedTags: SelectedTag[]
): Promise<LlmExpansionResult> {
  if (!settings.apiKey.trim()) {
    throw new Error('APIキーが設定されていません。右上の「AI設定」からAPIキーを入力してください。');
  }

  const tagSummary = selectedTags
    .filter((t) => !t.isNegative)
    .map((t) => t.en)
    .join(', ');

  const systemPrompt = [
    'You are an expert AI image generation prompt engineer.',
    ENGINE_INSTRUCTIONS[engine],
    'Translate and expand the user Japanese concept into a high-impact English prompt.',
    'Return ONLY valid JSON with two string fields: {"subjectEn": "...", "customNegative": "..."}.',
    'Do not repeat tags already listed in Selected Tags unless needed for natural flow.',
  ].join(' ');

  const userPrompt = [
    `Japanese Concept: ${subjectJa || '(none)'}`,
    `Current English Draft: ${currentSubjectEn || '(none)'}`,
    `Selected Tags: ${tagSummary || '(none)'}`,
    'Generate an enhanced English subject description (and optional concise negative terms if helpful for SD/NovelAI, or empty string for Flux/MJ).',
  ].join('\n');

  if (settings.provider === 'openai') {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${settings.apiKey.trim()}`,
      },
      body: JSON.stringify({
        model: settings.model || 'gpt-4o-mini',
        temperature: 0.7,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`OpenAI APIエラー (${response.status}): ${errText.slice(0, 180)}`);
    }

    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content;
    if (!content) throw new Error('OpenAIからの応答が空でした。');
    const parsed = JSON.parse(content);
    return {
      subjectEn: String(parsed.subjectEn || '').trim(),
      customNegative: String(parsed.customNegative || '').trim(),
    };
  }

  // Google Gemini API
  const model = settings.model || 'gemini-2.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(settings.apiKey.trim())}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [
        {
          role: 'user',
          parts: [{ text: `${systemPrompt}\n\n${userPrompt}` }],
        },
      ],
      generationConfig: {
        temperature: 0.7,
        responseMimeType: 'application/json',
      },
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Gemini APIエラー (${response.status}): ${errText.slice(0, 180)}`);
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Geminiからの応答が空でした。');
  const parsed = JSON.parse(text);
  return {
    subjectEn: String(parsed.subjectEn || '').trim(),
    customNegative: String(parsed.customNegative || '').trim(),
  };
}
