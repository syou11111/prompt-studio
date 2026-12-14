import type { AiEngine, PromptParams, SelectedTag } from '../types/prompt';

export interface CompiledPrompt {
  positive: string;
  negative: string;
  parametersLine: string;
  fullOutput: string;
}

function formatTagWeight(tag: SelectedTag, engine: AiEngine): string {
  const w = Number(tag.weight.toFixed(1));
  const text = tag.en.trim();

  if (engine === 'sd') {
    if (w === 1.0) return text;
    return `(${text}:${w})`;
  }

  if (engine === 'novelai') {
    if (w === 1.0) return text;
    const steps = Math.min(6, Math.max(1, Math.round(Math.abs(w - 1.0) * 10)));
    if (w > 1.0) {
      return `${'{'.repeat(steps)}${text}${'}'.repeat(steps)}`;
    }
    return `${'['.repeat(steps)}${text}${']'.repeat(steps)}`;
  }

  if (engine === 'midjourney') {
    if (w === 1.0) return text;
    return `${text}::${w}`;
  }

  // Flux / DALL-E 3 natural language
  if (w >= 1.3) return `prominent ${text}`;
  if (w <= 0.7) return `subtle ${text}`;
  return text;
}

export function compilePrompt(
  engine: AiEngine,
  subjectEn: string,
  tags: SelectedTag[],
  customNegative: string,
  params: PromptParams
): CompiledPrompt {
  const positiveTags = tags.filter((t) => !t.isNegative);
  const negativeTags = tags.filter((t) => t.isNegative);

  const cleanSubject = subjectEn.trim();
  const formattedPositiveTags = positiveTags.map((t) => formatTagWeight(t, engine));

  let positive = '';
  if (engine === 'flux') {
    // Natural language assembly for Flux / DALL-E 3
    const parts: string[] = [];
    if (cleanSubject) {
      parts.push(cleanSubject);
    }
    if (formattedPositiveTags.length > 0) {
      parts.push(formattedPositiveTags.join(', '));
    }
    if (params.aspectRatio) {
      const ratioDesc: Record<string, string> = {
        '16:9': 'widescreen 16:9 composition',
        '9:16': 'vertical 9:16 portrait framing',
        '1:1': 'square 1:1 framing',
        '4:3': 'classic 4:3 framing',
        '3:2': '3:2 photographic framing',
        '21:9': 'ultra-wide 21:9 cinematic framing',
      };
      parts.push(ratioDesc[params.aspectRatio] || '');
    }
    positive = parts.filter(Boolean).join('. ');
    if (positive && !positive.endsWith('.')) {
      positive += '.';
    }
  } else {
    const parts = [cleanSubject, ...formattedPositiveTags].filter(Boolean);
    positive = parts.join(', ');
  }

  const negParts = [
    ...negativeTags.map((t) =>
      engine === 'sd' || engine === 'novelai' ? formatTagWeight(t, engine) : t.en.trim()
    ),
    customNegative.trim(),
  ].filter(Boolean);
  const negative = negParts.join(', ');

  let parametersLine = '';
  if (engine === 'midjourney') {
    const flags: string[] = [];
    if (negative) {
      flags.push(`--no ${negative}`);
    }
    flags.push(`--ar ${params.aspectRatio}`);
    flags.push(`--v ${params.mjVersion}`);
    if (params.mjStylize !== 100) {
      flags.push(`--stylize ${params.mjStylize}`);
    }
    if (params.mjChaos > 0) {
      flags.push(`--chaos ${params.mjChaos}`);
    }
    if (params.mjWeird > 0) {
      flags.push(`--weird ${params.mjWeird}`);
    }
    if (params.mjRaw) {
      flags.push('--style raw');
    }
    if (params.mjTile) {
      flags.push('--tile');
    }
    if (params.seed.trim()) {
      flags.push(`--seed ${params.seed.trim()}`);
    }
    parametersLine = flags.join(' ');
  } else if (engine === 'sd' || engine === 'novelai') {
    const meta = [
      `Aspect: ${params.aspectRatio}`,
      `Steps: ${params.sdSteps}`,
      `CFG: ${params.sdCfg}`,
      `Sampler: ${params.sdSampler}`,
    ];
    if (params.seed.trim()) {
      meta.push(`Seed: ${params.seed.trim()}`);
    }
    parametersLine = meta.join(' | ');
  } else {
    parametersLine = `Aspect: ${params.aspectRatio} | Tone: ${params.fluxTone}`;
  }

  let fullOutput = positive;
  if (engine === 'midjourney') {
    fullOutput = [positive, parametersLine].filter(Boolean).join(' ');
  } else if (engine === 'sd' || engine === 'novelai') {
    const lines = [positive];
    if (negative) {
      lines.push(`Negative prompt: ${negative}`);
    }
    if (parametersLine) {
      lines.push(parametersLine);
    }
    fullOutput = lines.join('\n');
  }

  return {
    positive,
    negative,
    parametersLine,
    fullOutput,
  };
}
