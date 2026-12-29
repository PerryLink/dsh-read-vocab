import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
  exportVocabAnkiTsv,
  extractDocVocab,
  filterVocabByLevel,
  lemmatizeEnglish,
  reviewDueVocab,
  saveVocabContext,
} from '../dist/core/engine.js';
import { apply, inject, name } from '../dist/plugin/index.js';

test('read-vocab lemmatization, CEFR filter, mandatory provenance, SM-2 review & Anki export', () => {
  assert.equal(lemmatizeEnglish('running'), 'run');
  assert.equal(lemmatizeEnglish('studies'), 'study');

  const dir = mkdtempSync(join(tmpdir(), 'dsh-read-vocab-'));
  try {
    const vaultPath = join(dir, 'vocab.json');
    const extracted = extractDocVocab({
      text: 'Empirical evidence demonstrates that institutional resilience mitigates systemic fragility.',
      language: 'en',
      bookTitle: 'Institutional Economics',
      chapter: 'Ch 4',
    });
    assert.ok(extracted.candidates.length >= 4);

    const filtered = filterVocabByLevel({
      words: extracted.candidates,
      language: 'en',
      minLevel: 'B2',
      examPreset: 'ielts',
    });
    assert.ok(filtered.filtered.some((w) => w.lemma === 'resilience'));

    const saved = saveVocabContext({
      vaultPath,
      word: 'mitigating',
      language: 'en',
      gloss: '缓解，减轻',
      bookTitle: 'Institutional Economics',
      chapter: 'Ch 4',
      sentence: 'Institutional resilience mitigates systemic fragility.',
    });
    assert.equal(saved.entry.lemma, 'mitigate');

    const referenceDate = saved.entry.nextReviewDate;
    const due = reviewDueVocab({ vaultPath, referenceDate });
    assert.equal(due.totalDue, 1);

    const afterGrade = reviewDueVocab({
      vaultPath,
      referenceDate,
      gradeUpdates: [{ id: saved.entry.id, quality: 5 }],
    });
    assert.equal(afterGrade.gradedCount, 1);
    assert.equal(afterGrade.totalDue, 0);

    const tsvPath = join(dir, 'anki.tsv');
    const exported = exportVocabAnkiTsv({ vaultPath, outputPath: tsvPath, format: 'anki_tsv' });
    assert.equal(exported.exportedCount, 1);
    assert.ok(readFileSync(tsvPath, 'utf8').includes('Institutional Economics'));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('plugin entry registers 5 tools', () => {
  assert.equal(name, 'dsh-read-vocab');
  assert.deepEqual(inject, ['tools']);
  const registered = [];
  let cleanup;
  apply({
    fiber: { uid: 4, signal: { aborted: false } },
    tools: {
      register(t) {
        registered.push(t.name);
        return () => {};
      },
    },
    effect(fn) {
      cleanup = fn();
    },
  });
  assert.equal(registered.length, 5);
  cleanup();
});
