# dsh-read-vocab

[简体中文](README.md) | English

> Context-aware vocabulary extractor with CEFR level filtering, SM-2 spaced repetition scheduling, and Anki CSV export (`perrylink-read-vocab`).

<!-- automd:compat -->
- **DSH Compatibility**: `>=0.4.0-rc.1 <0.5.0-0`
- **Node.js**: `>=24.9.0 <25 || >=26.13.1`
- **Data Flow**: 100% local reading & vocabulary deck store; zero external APIs required
- **License**: Apache-2.0
<!-- /automd:compat -->

## Overview

`dsh-read-vocab` turns real articles, papers, and ebooks you read into a personal spaced-repetition vocabulary deck. It extracts candidate words alongside their original source sentences, filters by CEFR difficulty band (A1–C2), schedules reviews locally, and exports clean Anki-ready CSV decks.

## Quick Start

Install the plugin in DeepSeek Harness:

```bash
dsh plugin add dsh-read-vocab
```

Or configure it in `cordis.patch.yml`:

```yaml
plugins:
  perrylink-read-vocab:
    vocabDir: ~/.dsh/read-vocab
    defaultMinCefr: B2
```

**First prompt to try**:

> Extract B2–C2 vocabulary from `paper-intro.md` with original context sentences, save them to my local deck, list cards due today, and export an Anki-ready CSV.

## Core Capabilities

- **Document Vocabulary Extraction**: Tokenizes and lemmatizes English documents while preserving original context sentences (`vocab_extract_doc`).
- **CEFR Band Filtering**: Filters out basic words and highlights target B1/B2/C1/C2 vocabulary (`vocab_filter_cefr`).
- **Context Card Storage**: Persists headwords, definitions, source quotes, and mastery states locally (`vocab_save_context`).
- **Due Review Queue**: Surfaces cards scheduled for spaced-repetition review (`vocab_review_due`).
- **Anki CSV Export**: Exports UTF-8 CSV decks formatted for direct Anki import with tags and context (`vocab_export_anki_csv`).

## How It Works

1. Extract vocabulary and context from any local text via `vocab_extract_doc`.
2. Filter to your target difficulty band with `vocab_filter_cefr`.
3. Save selected words (`vocab_save_context`), review due items (`vocab_review_due`), or export to Anki (`vocab_export_anki_csv`).

## Tools

| Tool | Purpose | Side Effects |
| --- | --- | --- |
| `vocab_extract_doc` | Extract candidate vocabulary and surrounding sentences from a document | Read-only |
| `vocab_filter_cefr` | Filter extracted terms by CEFR proficiency bands (A1–C2) | Read-only |
| `vocab_save_context` | Save vocabulary entries with context sentences to the local deck | Writes local vocab store |
| `vocab_review_due` | List vocabulary cards due for spaced-repetition review | Read-only |
| `vocab_export_anki_csv` | Export saved vocabulary cards to an Anki-compatible UTF-8 CSV file | Writes CSV file |

## Configuration

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `vocabDir` | `string` | `~/.dsh/read-vocab` | Local directory for vocabulary deck storage |
| `defaultMinCefr` | `'A1' \| 'A2' \| 'B1' \| 'B2' \| 'C1' \| 'C2'` | `'B2'` | Minimum CEFR level included by default |

## Security & Privacy Boundaries

- **100% Offline Deck**: Reading passages and learning history never leave your machine.
- **Standard CSV Portability**: Decks export cleanly to Anki or any spreadsheet without vendor lock-in.

## Compatibility

Tested against DeepSeek Harness `0.4.0-rc.1`, `@deepseek-ai/cordis` `4.2.x`, and Node.js `24.9+`.

## FAQ

**Does it require an Anki desktop plugin or AnkiConnect?**
No. It exports standard UTF-8 CSV files that import directly into Anki desktop or AnkiMobile without running background listeners.

## Ecosystem

Part of the **PerryLink DSH Plugin Ecosystem**. Pairs with `dsh-ebook-desk` and `dsh-read-inbox`.

## Development & License

```bash
pnpm install
pnpm run check
```

Licensed under the **Apache-2.0** License.

<!-- automd:footer -->
