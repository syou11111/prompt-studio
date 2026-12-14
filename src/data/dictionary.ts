export interface DictEntry {
  ja: string[];
  en: string;
}

/**
 * Built-in Japanese -> English visual concept dictionary for offline prompt building.
 * Ordered roughly from longer/more specific phrases to shorter tokens.
 */
export const VISUAL_DICTIONARY: DictEntry[] = [
  // Scenes & Environments
  { ja: ['サイバーパンク', '近未来都市'], en: 'futuristic cyberpunk city' },
  { ja: ['路地裏', '裏通り'], en: 'narrow back alley' },
  { ja: ['東京', '新宿', '渋谷'], en: 'Tokyo cityscape' },
  { ja: ['京都', '古都'], en: 'traditional Kyoto street' },
  { ja: ['神社', '鳥居'], en: 'Shinto shrine with torii gate' },
  { ja: ['森の中', '深い森', '森林'], en: 'deep enchanted forest' },
  { ja: ['海辺', '海岸', 'ビーチ'], en: 'scenic ocean coastline' },
  { ja: ['星空', '天の川'], en: 'starry night sky with Milky Way' },
  { ja: ['廃墟', '朽ちた'], en: 'overgrown ancient ruins' },
  { ja: ['図書館', '書斎'], en: 'grand antique library' },
  { ja: ['カフェ', '喫茶店'], en: 'cozy vintage cafe' },
  { ja: ['宇宙', '銀河', '惑星'], en: 'deep space, distant galaxies' },
  { ja: ['雪山', '雪景色'], en: 'snow-covered mountain landscape' },
  { ja: ['桜並木', '桜', '満開の桜'], en: 'blooming cherry blossoms' },
  { ja: ['紅葉', '秋の森'], en: 'vibrant autumn foliage' },
  { ja: ['水中', '深海'], en: 'underwater world, light rays' },
  { ja: ['教室', '学校の教室'], en: 'sunlit Japanese classroom' },
  { ja: ['駅', 'ホーム'], en: 'nostalgic train station platform' },

  // Subjects & Characters
  { ja: ['少女', '女の子'], en: 'young woman' },
  { ja: ['少年', '男の子'], en: 'young man' },
  { ja: ['女性', '美女'], en: 'woman' },
  { ja: ['男性'], en: 'man' },
  { ja: ['侍', '武士'], en: 'samurai warrior' },
  { ja: ['騎士', '鎧'], en: 'armored knight' },
  { ja: ['魔法使い', '魔女'], en: 'arcane mage' },
  { ja: ['ロボット', 'アンドロイド', 'メカ'], en: 'sleek android mecha' },
  { ja: ['黒猫', 'くろねこ'], en: 'black cat' },
  { ja: ['猫', 'ねこ'], en: 'cat' },
  { ja: ['犬', 'いぬ', '柴犬'], en: 'dog' },
  { ja: ['ドラゴン', '龍'], en: 'majestic dragon' },
  { ja: ['天使'], en: 'ethereal angel with wings' },
  { ja: ['宇宙飛行士'], en: 'astronaut in detailed spacesuit' },

  // Clothing & Appearance
  { ja: ['着物', '和服', '浴衣'], en: 'traditional Japanese kimono' },
  { ja: ['制服', 'セーラー服'], en: 'school uniform' },
  { ja: ['ドレス', '礼服'], en: 'flowing elegant dress' },
  { ja: ['ジャケット', 'コート'], en: 'stylish trench coat' },
  { ja: ['フード', 'パーカー'], en: 'hooded cloak' },
  { ja: ['眼鏡', 'メガネ'], en: 'wearing glasses' },
  { ja: ['銀髪', '白髪'], en: 'silver hair' },
  { ja: ['黒髪'], en: 'long black hair' },
  { ja: ['金髪'], en: 'blonde hair' },
  { ja: ['笑顔', '微笑み'], en: 'gentle smile' },
  { ja: ['横顔'], en: 'side profile' },
  { ja: ['後ろ姿'], en: 'viewed from behind' },

  // Weather, Time & Atmosphere
  { ja: ['夕暮れ', '夕焼け', '夕方'], en: 'sunset, warm twilight sky' },
  { ja: ['夜', '深夜', '夜景'], en: 'nighttime, glowing city lights' },
  { ja: ['朝', '早朝', '朝日'], en: 'early morning, crisp sunlight' },
  { ja: ['雨', '雨が降っている', '雨上がり'], en: 'falling rain, wet pavement reflections' },
  { ja: ['雪', '雪が降る'], en: 'gently falling snow' },
  { ja: ['霧', '朝霧'], en: 'misty atmosphere' },
  { ja: ['雷', '稲妻'], en: 'dramatic lightning storm' },
  { ja: ['風', '風になびく'], en: 'wind-blown hair and clothes' },

  // Objects & Details
  { ja: ['ネオン', 'ネオン看板'], en: 'glowing neon signs' },
  { ja: ['反射', '水たまり'], en: 'puddle reflections' },
  { ja: ['コーヒー', '珈琲'], en: 'steaming cup of coffee' },
  { ja: ['花束', '花々', '花畑'], en: 'blooming flowers' },
  { ja: ['刀', '日本刀', '剣'], en: 'katana blade' },
  { ja: ['ランタン', '提灯'], en: 'glowing paper lanterns' },
  { ja: ['時計', '歯車'], en: 'intricate clockwork gears' },
  { ja: ['宝石', 'クリスタル'], en: 'faceted glowing crystal' },
  { ja: ['ガラス', '透明'], en: 'translucent glass' },
  { ja: ['プロダクト', '製品写真', '商品撮影'], en: 'commercial product photography on clean backdrop' },
  { ja: ['建築', 'モダン建築'], en: 'minimalist modern architecture' },
  { ja: ['料理', '美味しそう'], en: 'gourmet food photography, appetizing' },
];

export interface TranslationMatch {
  ja: string;
  en: string;
}

export interface OfflineTranslationResult {
  english: string;
  matches: TranslationMatch[];
  hasUntranslatedJapanese: boolean;
}

/**
 * Translates Japanese subject text into English prompt segments using the built-in
 * dictionary while preserving any existing English words/phrases.
 */
export function translateJapaneseSubject(input: string): OfflineTranslationResult {
  const trimmed = input.trim();
  if (!trimmed) {
    return { english: '', matches: [], hasUntranslatedJapanese: false };
  }

  let working = trimmed;
  const matches: TranslationMatch[] = [];
  const collectedEn: string[] = [];

  for (const entry of VISUAL_DICTIONARY) {
    for (const term of entry.ja) {
      if (working.includes(term)) {
        matches.push({ ja: term, en: entry.en });
        collectedEn.push(entry.en);
        working = working.split(term).join(' ');
        break;
      }
    }
  }

  // Extract remaining ASCII / English phrases from the input
  const englishTokens = working
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/[,、。]+/g, ',')
    .split(',')
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  const combined = [...collectedEn, ...englishTokens];
  // Deduplicate preserving order
  const unique = Array.from(new Set(combined));

  // Check if significant Japanese characters remain untranslated
  const remainingJa = working.replace(/[、。・「」\s\x20-\x7E]/g, '');
  const hasUntranslatedJapanese = remainingJa.length > 1;

  return {
    english: unique.join(', '),
    matches,
    hasUntranslatedJapanese,
  };
}
