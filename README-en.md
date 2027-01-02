<div align="center">

# dsh-read-vocab

**Multi-language contextual vocabulary extractor and spaced-repetition plugin for DeepSeek Harness: supports EN/JA/DE/FR reading extraction, English lemmatization, CEFR/IELTS/Kaoyan/JLPT filtering, mandatory book/chapter/sentence provenance, SM-2 review scheduling, and Anki/Eudic export.**

[简体中文](README.md) | **English** | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.3` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Market Details](docs/MARKET-en.md)

</div>

`dsh-read-vocab` (Cordis row ID `perrylink-read-vocab`) is built for intensive foreign-language readers and IELTS/Kaoyan/JLPT learners. Every saved entry requires **book title + chapter + source sentence** provenance, merges English inflections via lemmatization, schedules offline SM-2 reviews, and exports 5-column Anki TSV or Eudic files.

## Quick Start

1. Install the plugin in your DSH workspace:

```bash
dsh plugin --profile <name> add dsh-read-vocab
```

2. Verify `perrylink-read-vocab` is mounted in your profile:

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-read-vocab'
```

3. Try your first prompt:

> Extract B2/IELTS and higher vocabulary from this English economics passage with lemmatization, save each word with its source sentence into my local vocabulary bank, and export an Anki TSV deck file.

Uninstall with `dsh plugin --profile <name> remove dsh-read-vocab`. You can also browse and install via the PerryLink catalog source in DSH Desktop Market.

## Core Capabilities

- **Mandatory Context Provenance**: `vocab_save_context` enforces non-empty `bookTitle` and `sentence` so every flashcard preserves real reading context.
- **Multi-Language + Lemmatization + Exam Presets**: Supports `en / ja / de / fr`, merges English inflections (`mitigating -> mitigate`), and ships `ielts`, `kaoyan`, and `jlpt_n1` filter presets.
- **Built-In SM-2 Spaced Repetition**: `vocab_review_due` lists due cards and updates `easeFactor` and next review dates from 0–5 recall scores.
- **Dual-Format Export**: `vocab_export_anki_csv` exports 5-column Anki TSV (`lemma`, `gloss`, `sentence`, `source`, `tags`) or Eudic (`eudic_txt`) files.

## Commands, Tools & UI

Registers 5 core tools with no standalone Web UI:

| Tool | Risk Level | Purpose |
| :--- | :--- | :--- |
| `vocab_extract_doc` | R0 (read-only) | Extracts candidate EN/JA/DE/FR vocabulary with lemmatization and source sentences |
| `vocab_filter_cefr` | R0 (read-only) | Filters candidates by CEFR (A1–C2), Kaoyan, IELTS, or JLPT level |
| `vocab_save_context` | R1 (local write) | Idempotently saves lemmas with mandatory book title, chapter, and source sentence |
| `vocab_review_due` | R1 (optional status write) | Lists today's due cards and applies SM-2 recall scores (0–5) |
| `vocab_export_anki_csv` | R1 (local write) | Exports Anki TSV or Eudic import files with full context and provenance |

## Configuration

No extra configuration keys are required. Mounting is handled automatically by `cordis.patch.yml`:

```yaml
- insert:
    - id: perrylink-read-vocab
      name: 'dsh-read-vocab'
```

## Security Boundaries & Compatibility

- **Dual-Axis Privacy Boundary**: Axis 1 Execution Isolation is `Plugin Local-Only` (local storage, SM-2, and export with zero cloud accounts or AnkiConnect ports). Axis 2 End-to-End Data Boundary is `Egress: Unknown (Host-Managed)`.
- **Heuristics & Interop**: Built-in difficulty heuristics cover general reading; override `level` manually for medical/legal terms. Pairs with `dsh-ebook-desk` and `dsh-ingest`.
- **Compatibility**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` PTC default mode); Node.js `^24.22.3 || >=26.13.1`; zero native dependencies.

## Development & License

```bash
pnpm install
pnpm run check
```

Released under the [Apache-2.0](LICENSE) license.
