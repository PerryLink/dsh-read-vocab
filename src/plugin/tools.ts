import { defineTool } from '@deepseek-ai/dsh-tools'
import {
  exportVocabAnkiTsv,
  extractDocVocab,
  filterVocabByLevel,
  reviewDueVocab,
  saveVocabContext,
} from '../core/engine.js'

const MAX_OUTPUT_BYTES = 7800

function boundedJson(payload: unknown): string {
  const text = JSON.stringify(payload, null, 2)
  if (Buffer.byteLength(text, 'utf8') <= MAX_OUTPUT_BYTES) return text
  return `${text.slice(0, MAX_OUTPUT_BYTES - 80)}\n... [truncated to <=8KB]`
}

function text(value: string): { type: 'text'; text: string }[] {
  return [{ type: 'text', text: value }]
}

const LANG = { type: 'string', enum: ['en', 'ja', 'de', 'fr'] } as const
const LEVEL = { type: 'string', enum: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2', 'JLPT_N3', 'JLPT_N2', 'JLPT_N1'] } as const

export function createReadVocabTools() {
  const extractTool = defineTool({
    name: 'vocab_extract_doc',
    description:
      'Extract candidate vocabulary with English lemmatization and original sentence context from EN/JA/DE/FR reading passages.',
    parameters: {
      text: { type: 'string', required: true, description: 'Reading passage text' },
      language: { ...LANG, default: 'en' },
      bookTitle: { type: 'string', required: true },
      chapter: { type: 'string' },
      maxCandidates: { type: 'integer', default: 30 },
    },
    output: {
      schema: { type: 'string' },
      render: (_args, value) => text(value),
    },
    isConcurrencySafe: () => true,
    async execute(args) {
      return boundedJson(extractDocVocab({ ...args, language: args.language ?? 'en', maxCandidates: args.maxCandidates ?? 30 }))
    },
  })

  const filterTool = defineTool({
    name: 'vocab_filter_cefr',
    description: 'Filter vocabulary candidates by CEFR / IELTS / Kaoyan / JLPT difficulty tier.',
    parameters: {
      words: {
        type: 'array',
        required: true,
        items: {
          type: 'object',
          additionalProperties: false,
          properties: {
            lemma: { type: 'string', required: true },
            surface: { type: 'string' },
            sentence: { type: 'string' },
          },
        },
      },
      language: { ...LANG, default: 'en' },
      minLevel: { ...LEVEL, default: 'B2' },
      examPreset: { type: 'string', enum: ['ielts', 'kaoyan', 'jlpt_n1', 'custom'] },
    },
    output: {
      schema: { type: 'string' },
      render: (_args, value) => text(value),
    },
    isConcurrencySafe: () => true,
    async execute(args) {
      return boundedJson(filterVocabByLevel({ ...args, language: args.language ?? 'en', minLevel: args.minLevel ?? 'B2' }))
    },
  })

  const saveTool = defineTool({
    name: 'vocab_save_context',
    description:
      'Save a vocabulary item into the local vault with mandatory book, chapter, and original sentence provenance.',
    parameters: {
      vaultPath: { type: 'string', required: true, description: 'Local vocabulary vault path' },
      word: { type: 'string', required: true },
      language: { ...LANG, default: 'en' },
      gloss: { type: 'string', required: true },
      bookTitle: { type: 'string', required: true },
      chapter: { type: 'string', default: '' },
      sentence: { type: 'string', required: true },
      level: LEVEL,
    },
    output: {
      schema: { type: 'string' },
      render: (_args, value) => text(value),
    },
    async execute(args) {
      return boundedJson(saveVocabContext({ ...args, language: args.language ?? 'en', chapter: args.chapter ?? '' }))
    },
  })

  const reviewTool = defineTool({
    name: 'vocab_review_due',
    description: 'List due vocabulary cards for today and apply SM-2 spaced repetition grade updates (0..5).',
    parameters: {
      vaultPath: { type: 'string', required: true },
      referenceDate: { type: 'string' },
      gradeUpdates: {
        type: 'array',
        items: {
          type: 'object',
          additionalProperties: false,
          properties: {
            id: { type: 'string', required: true },
            quality: { type: 'integer', required: true, description: 'SM-2 grade 0..5' },
          },
        },
      },
      limit: { type: 'integer', default: 20 },
    },
    output: {
      schema: { type: 'string' },
      render: (_args, value) => text(value),
    },
    isConcurrencySafe: (args) => !args.gradeUpdates || args.gradeUpdates.length === 0,
    async execute(args) {
      return boundedJson(reviewDueVocab({ ...args, limit: args.limit ?? 20 }))
    },
  })

  const exportTool = defineTool({
    name: 'vocab_export_anki_csv',
    description: 'Export vocabulary vault to Anki TSV or Eudic (欧路词典) import format with full context provenance.',
    parameters: {
      vaultPath: { type: 'string', required: true },
      outputPath: { type: 'string' },
      format: { type: 'string', enum: ['anki_tsv', 'eudic_txt'], default: 'anki_tsv' },
      language: LANG,
    },
    output: {
      schema: { type: 'string' },
      render: (_args, value) => text(value),
    },
    isConcurrencySafe: (args) => !args.outputPath,
    async execute(args) {
      return boundedJson(exportVocabAnkiTsv({ ...args, format: args.format ?? 'anki_tsv' }))
    },
  })

  return [extractTool, filterTool, saveTool, reviewTool, exportTool]
}
