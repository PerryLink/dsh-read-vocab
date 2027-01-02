# dsh-read-vocab — Market Details

**Multi-Language Contextual Vocabulary**: Extracts EN/JA/DE/FR vocabulary from authentic texts with English lemmatization, CEFR/IELTS/Kaoyan/JLPT difficulty filters, mandatory book/chapter/sentence provenance, built-in SM-2 spaced repetition, and Anki TSV / Eudic export.

## Problem Solved

Isolated flashcard decks strip away real reading context, while manually logging book quotes is slow. `dsh-read-vocab` (Cordis row ID `perrylink-read-vocab`) enforces non-empty `bookTitle` and `sentence` provenance for every saved lemma, schedules reviews offline with SM-2, and exports clean 5-column Anki TSV or Eudic files with zero AnkiConnect dependency.

## Registered Tools

| Tool | Risk Level | Purpose |
| :--- | :---: | :--- |
| `vocab_extract_doc` | R0 (read-only) | Extracts candidate EN/JA/DE/FR vocabulary with lemmatization and source sentences |
| `vocab_filter_cefr` | R0 (read-only) | Filters candidates by CEFR (A1–C2), IELTS, Kaoyan, or JLPT presets |
| `vocab_save_context` | R1 (local write) | Saves lemmas idempotently with required book title, chapter, and source sentence |
| `vocab_review_due` | R1 (optional status write) | Lists due flashcards and applies SM-2 ratings (0–5) to schedule next intervals |
| `vocab_export_anki_csv` | R1 (local write) | Exports 5-column Anki TSV or Eudic (`eudic_txt`) import files |

## Security & Privacy Boundaries

- **Execution Isolation (Plugin Local-Only)**: Vocabulary storage, SM-2 progress, and exports stay completely local with zero cloud accounts or AnkiConnect ports.
- **End-to-End Data Boundary (Host-Managed)**: Extracted lemmas and context sentences enter the host LLM context according to your host model endpoint.
- **Difficulty Heuristics**: Built-in frequency/morphology tiers cover general reading; override `level` manually for specialized medical or legal terminology.

## Compatibility & Interop

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **Ecosystem**: Pairs cleanly with `dsh-ebook-desk` and `dsh-ingest`.
- **License**: [Apache-2.0](../LICENSE)
