<div align="center">

# dsh-read-vocab

**Многоязычный плагин контекстного извлечения лексики и интервального повторения для DeepSeek Harness: поддержка EN/JA/DE/FR, английская лемматизация, фильтры CEFR/IELTS/JLPT, обязательная привязка к книге/главе/фразе, алгоритм SM-2 и экспорт в Anki/Eudic.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | **Русский**

`v0.1.3` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Market Details](docs/MARKET-en.md)

</div>

`dsh-read-vocab` (ID строки Cordis `perrylink-read-vocab`) требует для каждой записи название книги, главу и оригинальное предложение, лемматизирует английский, планирует повторения офлайн по SM-2 и экспортирует Anki TSV (5 столбцов) или Eudic.

## Быстрый старт

1. Установите плагин в рабочую область DSH:

```bash
dsh plugin --profile <name> add dsh-read-vocab
```

2. Проверьте, что `perrylink-read-vocab` подключён в профиле:

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-read-vocab'
```

3. Первый запрос для проверки:

> Извлеки лексику уровня B2/IELTS и выше из этой английской статьи с лемматизацией, сохрани слова с исходными фразами в локальный словарь и экспортируй файл Anki TSV.

Удаление: `dsh plugin --profile <name> remove dsh-read-vocab`.

## Основные возможности

- **Обязательный контекст**: `vocab_save_context` требует непустые `bookTitle` и `sentence`.
- **Мультиязычность + лемматизация + пресеты**: Поддержка `en / ja / de / fr` и фильтров `ielts`, `kaoyan`, `jlpt_n1`.
- **Встроенный SM-2**: `vocab_review_due` обновляет интервалы повторений по оценкам 0–5.
- **Двойной экспорт**: Генерирует Anki TSV или Eudic (`eudic_txt`) полностью офлайн.

## Команды, инструменты и интерфейс

Регистрирует 5 основных инструментов без отдельного Web UI:

| Инструмент | Риск | Назначение |
| :--- | :--- | :--- |
| `vocab_extract_doc` | R0 (только чтение) | Извлекает слова EN/JA/DE/FR с лемматизацией и исходной фразой |
| `vocab_filter_cefr` | R0 (только чтение) | Фильтрует по CEFR (A1–C2), IELTS, Kaoyan или JLPT |
| `vocab_save_context` | R1 (локальная запись) | Идемпотентно сохраняет леммы с книгой, главой и предложением |
| `vocab_review_due` | R1 (опц. статус) | Выдаёт карточки на сегодня и применяет оценки SM-2 (0–5) |
| `vocab_export_anki_csv` | R1 (локальная запись) | Экспортирует файлы Anki TSV или Eudic с полным контекстом |

## Конфигурация

Дополнительные ключи конфигурации не требуются. Подключение выполняется автоматически через `cordis.patch.yml`:

```yaml
- insert:
    - id: perrylink-read-vocab
      name: 'dsh-read-vocab'
```

## Границы безопасности и совместимость

- **Двухосевая граница приватности**: Изоляция — `Plugin Local-Only` (без облачных аккаунтов и портов AnkiConnect); сквозная граница — `Egress: Unknown (Host-Managed)`.
- **Взаимодействие**: Работает в связке с `dsh-ebook-desk` и `dsh-ingest`; для узких терминов задавайте `level` вручную.
- **Совместимость**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`; Node.js `^24.22.3 || >=26.13.1`; без нативных зависимостей.

## Разработка и лицензия

```bash
pnpm install
pnpm run check
```

Распространяется под лицензией [Apache-2.0](LICENSE).
