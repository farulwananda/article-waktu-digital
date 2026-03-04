export interface SeoOutlinePromptParams {
  topic: string;
  audience: string;
  tone: string;
  wordCount: number;
  mainKeyword: string;
  secondaryKeywords: string[];
}

export interface ArticlePromptParams {
  outline: string;
  audience: string;
  tone: string;
  wordCount: number;
}

export interface ParaphrasePromptParams {
  text: string;
}

export interface AnalyzePromptParams {
  text: string;
}

export interface HumanizePromptParams {
  text: string;
  audience: string;
  tone: string;
  humanizeLevel: 'LIGHT' | 'MEDIUM' | 'HEAVY';
  addNewFacts: boolean;
  preserveTechnicalTerms: boolean;
  actionItemsSummary?: string;
}

/**
 * Prompt untuk generate SEO + Outline
 */
export function buildSeoOutlinePrompt(params: SeoOutlinePromptParams): string {
  const { topic, audience, tone, wordCount, mainKeyword, secondaryKeywords } = params;

  return `Buat paket SEO dan outline artikel.

Konteks:
- Bahasa: Indonesia
- Topik: ${topic}
- Target pembaca: ${audience}
- Gaya bahasa: ${tone}
- Panjang target: ${wordCount} kata
- Keyword utama: ${mainKeyword}
- Keyword tambahan: ${secondaryKeywords.join(', ')}

Keluarkan hasil dalam JSON valid dengan format:
{
  "seo_title": "",
  "meta_description": "",
  "meta_keywords": [],
  "outline": [
    {
      "h2": "",
      "h3": [],
      "key_points": []
    }
  ]
}

Aturan:
- seo_title maksimal 60 karakter.
- meta_description 150-160 karakter.
- meta_keywords 8-15 item.
- Outline 5-7 H2.
- Hindari keyword stuffing.`;
}

/**
 * Prompt untuk generate artikel lengkap
 */
export function buildArticlePrompt(params: ArticlePromptParams): string {
  const { outline, audience, tone, wordCount } = params;

  return `Tulis artikel lengkap berdasarkan outline berikut:

${outline}

Kriteria:
- Bahasa: Indonesia
- Target pembaca: ${audience}
- Gaya: ${tone}
- Panjang: ~${wordCount} kata
- Gunakan heading H2 dan H3 (markdown).
- Gunakan transisi yang natural.
- Jangan tambahkan fakta spesifik yang meragukan.
- Sebar keyword utama secara natural.

Output: hanya isi artikel dalam markdown.`;
}

/**
 * Prompt untuk paraphrase
 */
export function buildParaphrasePrompt(params: ParaphrasePromptParams): string {
  const { text } = params;

  return `Parafrase teks berikut.

Aturan:
- Pertahankan makna.
- Jangan tambah fakta baru.
- Ubah struktur kalimat.
- Kurangi frasa generik.
- Bahasa tetap natural dan mengalir.

Teks:
${text}`;
}

/**
 * Prompt untuk analyze writing quality
 */
export function buildAnalyzePrompt(params: AnalyzePromptParams): string {
  const { text } = params;

  return `Kamu adalah editor bahasa Indonesia.

Analisis teks berikut dan berikan output JSON:

{
  "overall_score": 0,
  "readability": {
    "score": 0,
    "notes": []
  },
  "flow": {
    "score": 0,
    "notes": []
  },
  "repetition": {
    "score": 0,
    "repeated_terms": [
      {
        "term": "",
        "count": 0
      }
    ],
    "notes": []
  },
  "tone_fit": {
    "score": 0,
    "notes": []
  },
  "human_naturalness": {
    "score": 0,
    "notes": []
  },
  "action_items": [
    {
      "priority": "high|medium|low",
      "issue": "",
      "how_to_fix": "",
      "example_fix": ""
    }
  ]
}

Aturan:
- Jangan klaim bisa mendeteksi AI/human secara pasti.
- Fokus pada kualitas tulisan.
- Minimal 8 action_items.

Teks untuk dianalisis:
${text}`;
}

/**
 * Prompt untuk humanize
 */
export function buildHumanizePrompt(params: HumanizePromptParams): string {
  const {
    text,
    audience,
    tone,
    humanizeLevel,
    addNewFacts,
    preserveTechnicalTerms,
    actionItemsSummary,
  } = params;

  return `Tulis ulang teks berikut agar lebih natural dan nyaman dibaca.

Pengaturan:
- Target pembaca: ${audience}
- Gaya: ${tone}
- Tingkat humanize: ${humanizeLevel}
- Jangan menambah fakta baru: ${addNewFacts ? 'YES' : 'NO'}
- Pertahankan istilah teknis: ${preserveTechnicalTerms ? 'YES' : 'NO'}
${actionItemsSummary ? `\nFokus perbaikan:\n${actionItemsSummary}` : ''}

Aturan:
- Variasikan panjang kalimat.
- Perbaiki transisi.
- Kurangi repetisi.
- Struktur heading tetap.
- Output hanya versi final.

Teks:
${text}`;
}
