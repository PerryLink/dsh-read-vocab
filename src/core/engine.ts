import { randomUUID } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

export type VocabLanguage = 'en' | 'ja' | 'de' | 'fr';
export type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | 'JLPT_N3' | 'JLPT_N2' | 'JLPT_N1';

export interface VocabProvenance {
  bookTitle: string;
  chapter: string;
  sentence: string;
}

export interface VocabEntry {
  id: string;
  lemma: string;
  surface: string;
  language: VocabLanguage;
  level: CefrLevel;
  gloss: string;
  provenance: VocabProvenance;
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  nextReviewDate: string;
  createdAt: string;
}

export interface VocabVault {
  schemaVersion: 1;
  entries: VocabEntry[];
}

const EN_BASIC_STOP = new Set([
  'the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'i', 'it', 'for', 'not', 'on',
  'with', 'he', 'as', 'you', 'do', 'at', 'this', 'but', 'his', 'by', 'from', 'they', 'we',
  'say', 'her', 'she', 'or', 'an', 'will', 'my', 'one', 'all', 'would', 'there', 'their',
  'what', 'so', 'up', 'out', 'if', 'about', 'who', 'get', 'which', 'go', 'me', 'when',
  'make', 'can', 'like', 'time', 'no', 'just', 'him', 'know', 'take', 'into', 'year', 'your',
  'good', 'some', 'could', 'them', 'see', 'other', 'than', 'then', 'now', 'look', 'only',
  'come', 'its', 'over', 'also', 'back', 'after', 'use', 'two', 'how', 'our', 'work', 'first',
  'well', 'way', 'even', 'new', 'want', 'because', 'any', 'these', 'give', 'day', 'most', 'us',
  'is', 'are', 'was', 'were', 'been', 'being', 'has', 'had', 'did', 'does',
]);

const EN_IRREGULAR: Record<string, string> = {
  ran: 'run',
  running: 'run',
  went: 'go',
  gone: 'go',
  better: 'good',
  best: 'good',
  worse: 'bad',
  worst: 'bad',
  children: 'child',
  mice: 'mouse',
  written: 'write',
  wrote: 'write',
  spoken: 'speak',
  spoke: 'speak',
  driven: 'drive',
  drove: 'drive',
  taken: 'take',
  took: 'take',
  given: 'give',
  gave: 'give',
  mitigated: 'mitigate',
  mitigating: 'mitigate',
};

export function lemmatizeEnglish(word: string): string {
  const w = word.toLowerCase().trim();
  if (EN_IRREGULAR[w]) return EN_IRREGULAR[w];
  if (w.length <= 3) return w;
  if (w.endsWith('ies') && w.length > 4) return `${w.slice(0, -3)}y`;
  if (w.endsWith('ied') && w.length > 4) return `${w.slice(0, -3)}y`;
  if (w.endsWith('ing') && w.length > 5) {
    const stem = w.slice(0, -3);
    if (stem.length >= 2 && stem[stem.length - 1] === stem[stem.length - 2]) {
      return stem.slice(0, -1);
    }
    return stem;
  }
  if (w.endsWith('ed') && w.length > 4) {
    const stem = w.slice(0, -2);
    if (stem.length >= 2 && stem[stem.length - 1] === stem[stem.length - 2]) {
      return stem.slice(0, -1);
    }
    return stem;
  }
  if (w.endsWith('es') && /(?:ch|sh|x|s|z)es$/.test(w)) return w.slice(0, -2);
  if (w.endsWith('s') && !w.endsWith('ss') && !w.endsWith('us')) return w.slice(0, -1);
  return w;
}

export function estimateCefrLevel(lemma: string, language: VocabLanguage): CefrLevel {
  if (language === 'ja') {
    if (lemma.length >= 4) return 'JLPT_N1';
    if (lemma.length === 3) return 'JLPT_N2';
    return 'JLPT_N3';
  }
  if (EN_BASIC_STOP.has(lemma)) return 'A1';
  if (lemma.length <= 5) return 'A2';
  if (lemma.length <= 7) return 'B1';
  if (lemma.length <= 9) return 'B2';
  if (lemma.length <= 12) return 'C1';
  return 'C2';
}

const LEVEL_RANK: Record<CefrLevel, number> = {
  A1: 1,
  A2: 2,
  B1: 3,
  B2: 4,
  C1: 5,
  C2: 6,
  JLPT_N3: 4,
  JLPT_N2: 5,
  JLPT_N1: 6,
};

function atomicWrite(filePath: string, content: string): void {
  const abs = resolve(filePath);
  mkdirSync(dirname(abs), { recursive: true, mode: 0o700 });
  const tmp = `${abs}.${process.pid}.${Date.now()}.tmp`;
  writeFileSync(tmp, content, { encoding: 'utf8', mode: 0o600 });
  renameSync(tmp, abs);
}

export function loadVocabVault(vaultPath: string): VocabVault {
  const abs = resolve(vaultPath);
  if (!existsSync(abs)) return { schemaVersion: 1, entries: [] };
  const parsed = JSON.parse(readFileSync(abs, 'utf8')) as Partial<VocabVault>;
  return { schemaVersion: 1, entries: Array.isArray(parsed.entries) ? parsed.entries : [] };
}

export function saveVocabVault(vaultPath: string, vault: VocabVault): void {
  atomicWrite(vaultPath, JSON.stringify(vault, null, 2) + '\n');
}

export function extractDocVocab(input: {
  text: string;
  language: VocabLanguage;
  bookTitle: string;
  chapter?: string;
  maxCandidates?: number;
}): {
  candidates: Array<{
    lemma: string;
    surface: string;
    level: CefrLevel;
    frequency: number;
    sentence: string;
  }>;
} {
  const sentences = input.text
    .replace(/\r\n/g, '\n')
    .split(/(?<=[.!?。！？])\s+|\n+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 6);

  const map = new Map<string, { surface: string; level: CefrLevel; frequency: number; sentence: string }>();

  for (const sent of sentences) {
    const tokens =
      input.language === 'ja'
        ? sent.match(/[\u4e00-\u9fff]{2,6}/g) ?? []
        : sent.match(/[A-Za-zÀ-ÖØ-öø-ÿ]{3,24}/g) ?? [];
    for (const rawTok of tokens) {
      const lemma = input.language === 'en' ? lemmatizeEnglish(rawTok) : rawTok.toLowerCase();
      if (input.language === 'en' && EN_BASIC_STOP.has(lemma)) continue;
      const existing = map.get(lemma);
      if (existing) {
        existing.frequency += 1;
      } else {
        map.set(lemma, {
          surface: rawTok,
          level: estimateCefrLevel(lemma, input.language),
          frequency: 1,
          sentence: sent.slice(0, 220),
        });
      }
    }
  }

  const maxCandidates = Math.min(Math.max(input.maxCandidates ?? 30, 1), 100);
  const candidates = Array.from(map.entries())
    .map(([lemma, info]) => ({ lemma, ...info }))
    .sort((a, b) => LEVEL_RANK[b.level] - LEVEL_RANK[a.level] || b.frequency - a.frequency)
    .slice(0, maxCandidates);

  return { candidates };
}

export function filterVocabByLevel(input: {
  words: Array<{ lemma: string; surface?: string; sentence?: string }>;
  language: VocabLanguage;
  minLevel: CefrLevel;
  examPreset?: 'ielts' | 'kaoyan' | 'jlpt_n1' | 'custom';
}): {
  filtered: Array<{ lemma: string; surface: string; level: CefrLevel; sentence: string }>;
  excludedCount: number;
} {
  let minRank = LEVEL_RANK[input.minLevel];
  if (input.examPreset === 'ielts') minRank = Math.max(minRank, LEVEL_RANK.B2);
  if (input.examPreset === 'kaoyan') minRank = Math.max(minRank, LEVEL_RANK.B2);
  if (input.examPreset === 'jlpt_n1') minRank = Math.max(minRank, LEVEL_RANK.JLPT_N1);

  const filtered: Array<{ lemma: string; surface: string; level: CefrLevel; sentence: string }> = [];
  let excludedCount = 0;

  for (const w of input.words) {
    const lemma = input.language === 'en' ? lemmatizeEnglish(w.lemma) : w.lemma.trim().toLowerCase();
    const level = estimateCefrLevel(lemma, input.language);
    if (LEVEL_RANK[level] >= minRank) {
      filtered.push({
        lemma,
        surface: w.surface ?? w.lemma,
        level,
        sentence: w.sentence ?? '',
      });
    } else {
      excludedCount += 1;
    }
  }

  return { filtered, excludedCount };
}

export function saveVocabContext(input: {
  vaultPath: string;
  word: string;
  language: VocabLanguage;
  gloss: string;
  bookTitle: string;
  chapter: string;
  sentence: string;
  level?: CefrLevel;
}): { entry: VocabEntry; updated: boolean; totalEntries: number } {
  if (!input.bookTitle.trim() || !input.sentence.trim()) {
    throw new Error('Mandatory provenance required: bookTitle and sentence must be non-empty.');
  }
  const vault = loadVocabVault(input.vaultPath);
  const lemma = input.language === 'en' ? lemmatizeEnglish(input.word) : input.word.trim().toLowerCase();
  const today = new Date().toISOString().slice(0, 10);

  const existing = vault.entries.find((e) => e.lemma === lemma && e.language === input.language);
  if (existing) {
    existing.gloss = input.gloss.trim();
    existing.provenance = {
      bookTitle: input.bookTitle.trim(),
      chapter: input.chapter.trim(),
      sentence: input.sentence.trim(),
    };
    saveVocabVault(input.vaultPath, vault);
    return { entry: existing, updated: true, totalEntries: vault.entries.length };
  }

  const entry: VocabEntry = {
    id: `voc_${randomUUID().slice(0, 8)}`,
    lemma,
    surface: input.word.trim(),
    language: input.language,
    level: input.level ?? estimateCefrLevel(lemma, input.language),
    gloss: input.gloss.trim(),
    provenance: {
      bookTitle: input.bookTitle.trim(),
      chapter: input.chapter.trim(),
      sentence: input.sentence.trim(),
    },
    easeFactor: 2.5,
    intervalDays: 1,
    repetitions: 0,
    nextReviewDate: today,
    createdAt: new Date().toISOString(),
  };
  vault.entries.push(entry);
  saveVocabVault(input.vaultPath, vault);
  return { entry, updated: false, totalEntries: vault.entries.length };
}

export function reviewDueVocab(input: {
  vaultPath: string;
  referenceDate?: string;
  gradeUpdates?: Array<{ id: string; quality: number }>;
  limit?: number;
}): { dueItems: VocabEntry[]; gradedCount: number; totalDue: number } {
  const vault = loadVocabVault(input.vaultPath);
  const refDate = input.referenceDate ?? new Date().toISOString().slice(0, 10);
  const refMs = Date.parse(`${refDate}T00:00:00Z`);
  let gradedCount = 0;

  if (input.gradeUpdates && input.gradeUpdates.length > 0) {
    for (const g of input.gradeUpdates) {
      const entry = vault.entries.find((e) => e.id === g.id);
      if (!entry) continue;
      const q = Math.min(5, Math.max(0, Math.round(g.quality)));
      if (q < 3) {
        entry.repetitions = 0;
        entry.intervalDays = 1;
      } else {
        entry.repetitions += 1;
        if (entry.repetitions === 1) entry.intervalDays = 1;
        else if (entry.repetitions === 2) entry.intervalDays = 6;
        else entry.intervalDays = Math.round(entry.intervalDays * entry.easeFactor);
        entry.easeFactor = Math.max(1.3, Number((entry.easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))).toFixed(2)));
      }
      entry.nextReviewDate = new Date(refMs + entry.intervalDays * 86_400_000).toISOString().slice(0, 10);
      gradedCount += 1;
    }
    if (gradedCount > 0) saveVocabVault(input.vaultPath, vault);
  }

  const due = vault.entries
    .filter((e) => e.nextReviewDate <= refDate)
    .sort((a, b) => a.nextReviewDate.localeCompare(b.nextReviewDate));
  const limit = Math.min(Math.max(input.limit ?? 20, 1), 100);
  return { dueItems: due.slice(0, limit), gradedCount, totalDue: due.length };
}

export function exportVocabAnkiTsv(input: {
  vaultPath: string;
  outputPath?: string;
  format?: 'anki_tsv' | 'eudic_txt';
  language?: VocabLanguage;
}): { exportedCount: number; format: string; outputPath: string | null; preview: string } {
  const vault = loadVocabVault(input.vaultPath);
  const fmt = input.format ?? 'anki_tsv';
  const items = vault.entries.filter((e) => !input.language || e.language === input.language);

  const lines: string[] = [];
  if (fmt === 'eudic_txt') {
    for (const e of items) {
      lines.push(`${e.lemma}\t${e.gloss} | [${e.provenance.bookTitle}] ${e.provenance.sentence}`);
    }
  } else {
    for (const e of items) {
      const clean = (s: string) => s.replace(/[\t\r\n]+/g, ' ').trim();
      const source = `${e.provenance.bookTitle}${e.provenance.chapter ? ` - ${e.provenance.chapter}` : ''}`;
      lines.push(
        [
          clean(e.lemma),
          clean(e.gloss),
          clean(e.provenance.sentence),
          clean(source),
          `${e.language} ${e.level}`,
        ].join('\t'),
      );
    }
  }

  const body = lines.join('\n') + (lines.length ? '\n' : '');
  let out: string | null = null;
  if (input.outputPath) {
    out = resolve(input.outputPath);
    atomicWrite(out, body);
  }
  return {
    exportedCount: items.length,
    format: fmt,
    outputPath: out,
    preview: body.slice(0, 1800),
  };
}
