import type { TagCategory, TagItem } from '../types/prompt';

export const CATEGORY_META: {
  id: TagCategory;
  label: string;
  description: string;
}[] = [
  { id: 'style', label: '画風・スタイル', description: 'アートスタイルや表現手法' },
  { id: 'composition', label: '構図・カメラ', description: 'アングル、レンズ、被写界深度' },
  { id: 'lighting', label: '照明・雰囲気', description: '光の演出と空気感' },
  { id: 'quality', label: '質感・品質', description: 'ディテールや解像感' },
  { id: 'color', label: '色彩・トーン', description: 'カラーパレットとコントラスト' },
  { id: 'negative', label: 'ネガティブ', description: '除外したい要素' },
];

export const TAG_LIBRARY: TagItem[] = [
  // Style
  { id: 'st-photoreal', ja: '写実的・フォトリアル', en: 'photorealistic', category: 'style' },
  { id: 'st-cinematic', ja: '映画のワンシーン風', en: 'cinematic film still', category: 'style' },
  { id: 'st-anime', ja: '現代アニメ調', en: 'modern anime style', category: 'style' },
  { id: 'st-cel', ja: 'セル画・アニメ塗り', en: 'cel shading', category: 'style' },
  { id: 'st-watercolor', ja: '透明水彩画', en: 'watercolor painting', category: 'style' },
  { id: 'st-oil', ja: '油絵・厚塗り', en: 'oil painting, impasto', category: 'style' },
  { id: 'st-ukiyoe', ja: '浮世絵・木版画', en: 'ukiyo-e woodblock print', category: 'style' },
  { id: 'st-cyberpunk', ja: 'サイバーパンク', en: 'cyberpunk aesthetic', category: 'style' },
  { id: 'st-fantasy', ja: 'ハイファンタジー', en: 'high fantasy concept art', category: 'style' },
  { id: 'st-octane', ja: '3D Octaneレンダー', en: '3d render, octane render', category: 'style' },
  { id: 'st-pixel', ja: 'ドット絵・ピクセルアート', en: 'pixel art, 16-bit', category: 'style' },
  { id: 'st-minimal', ja: 'ミニマル線画', en: 'minimalist line art', category: 'style' },
  { id: 'st-analog', ja: 'フィルム写真風', en: 'analog 35mm film photography', category: 'style' },
  { id: 'st-isometric', ja: 'アイソメトリック', en: 'isometric diorama', category: 'style' },

  // Composition & Camera
  { id: 'cp-closeup', ja: 'クローズアップ', en: 'close-up portrait', category: 'composition' },
  { id: 'cp-wide', ja: '広角・ワイドショット', en: 'wide angle shot', category: 'composition' },
  { id: 'cp-fullbody', ja: '全身ショット', en: 'full body shot', category: 'composition' },
  { id: 'cp-lowangle', ja: 'ローアングル（煽り）', en: 'low angle view', category: 'composition' },
  { id: 'cp-highangle', ja: 'ハイアングル（俯瞰）', en: 'high angle view', category: 'composition' },
  { id: 'cp-birds', ja: '真上・鳥瞰図', en: "bird's-eye view", category: 'composition' },
  { id: 'cp-dutch', ja: 'ダッチアングル（斜め）', en: 'dutch angle', category: 'composition' },
  { id: 'cp-thirds', ja: '三分割法', en: 'rule of thirds composition', category: 'composition' },
  { id: 'cp-symmetry', ja: '左右対称', en: 'symmetrical composition', category: 'composition' },
  { id: 'cp-bokeh', ja: '浅い被写界深度・ボケ', en: 'shallow depth of field, bokeh', category: 'composition' },
  { id: 'cp-85mm', ja: '85mm f/1.4 ポートレート', en: '85mm lens, f/1.4', category: 'composition' },
  { id: 'cp-macro', ja: 'マクロ接写', en: 'macro photography', category: 'composition' },
  { id: 'cp-dynamic', ja: 'ダイナミックな構図', en: 'dynamic perspective', category: 'composition' },

  // Lighting & Atmosphere
  { id: 'lt-golden', ja: 'ゴールデンアワー（夕暮れ）', en: 'golden hour lighting', category: 'lighting' },
  { id: 'lt-volumetric', ja: '光芒・ボリュメトリック', en: 'volumetric lighting, god rays', category: 'lighting' },
  { id: 'lt-rim', ja: 'リムライト（輪郭光）', en: 'rim light, backlighting', category: 'lighting' },
  { id: 'lt-neon', ja: 'ネオンの輝き', en: 'neon glow, wet reflections', category: 'lighting' },
  { id: 'lt-soft', ja: '柔らかい拡散光', en: 'soft diffused studio light', category: 'lighting' },
  { id: 'lt-chiaroscuro', ja: '明暗対比（キアロスクーロ）', en: 'chiaroscuro, dramatic shadows', category: 'lighting' },
  { id: 'lt-bio', ja: '生物発光・幻想的な光', en: 'bioluminescent glow', category: 'lighting' },
  { id: 'lt-fog', ja: '霧・ミストの空気感', en: 'atmospheric mist, moody fog', category: 'lighting' },
  { id: 'lt-sunrise', ja: '朝焼け・夜明け', en: 'dawn light, morning haze', category: 'lighting' },
  { id: 'lt-candle', ja: 'キャンドルライト', en: 'warm candlelight', category: 'lighting' },

  // Quality & Texture
  { id: 'ql-masterpiece', ja: '最高品質（定番）', en: 'masterpiece, best quality', category: 'quality' },
  { id: 'ql-detailed', ja: '超精密ディテール', en: 'ultra-detailed, intricate details', category: 'quality' },
  { id: 'ql-8k', ja: '8K高精細', en: '8k resolution, sharp focus', category: 'quality' },
  { id: 'ql-skin', ja: 'リアルな肌質感', en: 'natural skin texture, pores', category: 'quality' },
  { id: 'ql-grain', ja: 'フィルム粒子感', en: 'subtle film grain', category: 'quality' },
  { id: 'ql-fabric', ja: '緻密な布の質感', en: 'detailed fabric weave', category: 'quality' },
  { id: 'ql-raytrace', ja: 'レイトレーシング反射', en: 'ray tracing, global illumination', category: 'quality' },
  { id: 'ql-weathered', ja: '風化・経年変化', en: 'weathered texture, patina', category: 'quality' },

  // Color & Tone
  { id: 'cl-vibrant', ja: '鮮やか・ビビッド', en: 'vibrant colors', category: 'color' },
  { id: 'cl-pastel', ja: 'パステル調', en: 'soft pastel palette', category: 'color' },
  { id: 'cl-tealorange', ja: 'ティール＆オレンジ（映画調）', en: 'teal and orange color grading', category: 'color' },
  { id: 'cl-mono', ja: 'モノクロ・白黒', en: 'monochrome, black and white', category: 'color' },
  { id: 'cl-earth', ja: 'アースカラー', en: 'warm earth tones', category: 'color' },
  { id: 'cl-muted', ja: 'くすみカラー・低彩度', en: 'muted desaturated tones', category: 'color' },
  { id: 'cl-highcontrast', ja: 'ハイコントラスト', en: 'high contrast', category: 'color' },
  { id: 'cl-iridescent', ja: '虹色・オーロラ光沢', en: 'iridescent, holographic', category: 'color' },

  // Negative
  { id: 'ng-lowres', ja: '低解像度・ぼやけ', en: 'lowres, blurry, out of focus', category: 'negative' },
  { id: 'ng-anatomy', ja: '人体・骨格崩れ', en: 'bad anatomy, bad proportions, deformed', category: 'negative' },
  { id: 'ng-hands', ja: '指・手の崩れ', en: 'extra fingers, mutated hands, missing fingers', category: 'negative' },
  { id: 'ng-text', ja: '文字・透かし・ロゴ', en: 'text, watermark, signature, logo', category: 'negative' },
  { id: 'ng-worst', ja: '低品質全般', en: 'worst quality, low quality, jpeg artifacts', category: 'negative' },
  { id: 'ng-oversat', ja: '過飽和・白飛び', en: 'oversaturated, overexposed', category: 'negative' },
  { id: 'ng-cropped', ja: '見切れ・フレームアウト', en: 'cropped, out of frame', category: 'negative' },
  { id: 'ng-duplicate', ja: '重複・クローン', en: 'duplicate, clone, multiple views', category: 'negative' },
];
