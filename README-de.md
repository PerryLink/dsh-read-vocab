<div align="center">

# dsh-read-vocab

**Mehrsprachiger Kontext-Vokabelextraktor und Spaced-Repetition-Plugin für DeepSeek Harness: unterstützt EN/JA/DE/FR, englische Lemmatisierung, CEFR/IELTS/JLPT-Filter, verpflichtende Buch-/Kapitel-/Satzquelle, SM-2-Zeitplanung und Anki/Eudic-Export.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | **Deutsch** | [Русский](README-ru.md)

`v0.1.3` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Market Details](docs/MARKET-en.md)

</div>

`dsh-read-vocab` (Cordis-Zeilen-ID `perrylink-read-vocab`) verlangt für jeden Eintrag Buchtitel, Kapitel und Originalsatz, lemmatisiert Englisch, plant Offline-Wiederholungen per SM-2 und exportiert 5-spaltige Anki-TSV- oder Eudic-Dateien.

## Schnellstart

1. Plugin im DSH-Workspace installieren:

```bash
dsh plugin --profile <name> add dsh-read-vocab
```

2. Prüfen, ob `perrylink-read-vocab` im Profil eingebunden ist:

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-read-vocab'
```

3. Erster Test-Prompt:

> Extrahiere B2/IELTS-Vokabular aus diesem englischen Text mit Lemmatisierung, speichere jedes Wort mit Originalsatz in meiner lokalen Wortbank und exportiere eine Anki-TSV-Datei.

Deinstallation: `dsh plugin --profile <name> remove dsh-read-vocab`.

## Kernfunktionen

- **Verpflichtende Kontextquelle**: `vocab_save_context` erzwingt nicht-leere `bookTitle` und `sentence`.
- **Mehrsprachig + Lemmatisierung + Prüfungs-Presets**: Unterstützt `en / ja / de / fr` mit `ielts`, `kaoyan`, `jlpt_n1`.
- **Integriertes SM-2**: `vocab_review_due` berechnet nächste Wiederholungstermine aus 0–5-Bewertungen.
- **Dual-Export**: Erzeugt Anki-TSV oder Eudic (`eudic_txt`) komplett offline.

## Befehle, Tools und UI

Registriert 5 Kern-Tools ohne eigene Web-UI:

| Tool | Risiko | Zweck |
| :--- | :--- | :--- |
| `vocab_extract_doc` | R0 (schreibgeschützt) | Extrahiert EN/JA/DE/FR-Kandidaten mit Lemmatisierung und Originalsatz |
| `vocab_filter_cefr` | R0 (schreibgeschützt) | Filtert nach CEFR (A1–C2), IELTS, Kaoyan oder JLPT |
| `vocab_save_context` | R1 (lokales Schreiben) | Speichert Lemmata idempotent mit Buch, Kapitel und Originalsatz |
| `vocab_review_due` | R1 (optionaler Status) | Listet fällige Karten und aktualisiert SM-2-Intervalle (0–5) |
| `vocab_export_anki_csv` | R1 (lokales Schreiben) | Exportiert Anki-TSV- oder Eudic-Dateien mit vollem Kontext |

## Konfiguration

Keine zusätzlichen Konfigurationsschlüssel erforderlich. Die Einbindung erfolgt automatisch über `cordis.patch.yml`:

```yaml
- insert:
    - id: perrylink-read-vocab
      name: 'dsh-read-vocab'
```

## Sicherheitsgrenzen und Kompatibilität

- **Zwei-Achsen-Datenschutzgrenze**: Ausführungsisolation `Plugin Local-Only` (kein Cloud-Konto, kein AnkiConnect-Port); Ende-zu-Ende-Grenze `Egress: Unknown (Host-Managed)`.
- **Interoperabilität**: Kompatibel mit `dsh-ebook-desk` und `dsh-ingest`; `level` für Fachbegriffe ggf. manuell angeben.
- **Kompatibilität**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`; Node.js `^24.22.3 || >=26.13.1`; keine nativen Abhängigkeiten.

## Entwicklung und Lizenz

```bash
pnpm install
pnpm run check
```

Veröffentlicht unter der [Apache-2.0](LICENSE)-Lizenz.
