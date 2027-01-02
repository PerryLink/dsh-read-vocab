<div align="center">

# dsh-read-vocab

**DeepSeek Harness 向け多言語文脈語彙抽出・復習プラグイン：英/日/独/仏原書からの語彙抽出、英語見出し語化、CEFR/IELTS/JLPT フィルタ、書名・章・例文の必須紐付け、SM-2 復習スケジュール、Anki/Eudic 出力を提供します。**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | **日本語** | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.2` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Market Details](docs/MARKET-en.md)

</div>

`dsh-read-vocab`（Cordis 行 ID `perrylink-read-vocab`）は、すべての語彙カードに書名・章・原文の出典を必須化し、英語見出し語化・SM-2 間隔反復・5 列 Anki TSV / Eudic 出力を完全オフラインで実現します。

## クイックスタート

1. DSH ワークスペースにプラグインをインストールします：

```bash
dsh plugin --profile <name> add dsh-read-vocab
```

2. プロファイルに `perrylink-read-vocab` が登録されていることを確認します：

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-read-vocab'
```

3. 最初のプロンプト例：

> この英文記事から B2/IELTS 以上の語彙を見出し語化して抽出し、出典例文付きでローカル語彙帳に保存して Anki TSV を出力してください。

アンインストールは `dsh plugin --profile <name> remove dsh-read-vocab` です。

## 主な機能

- **必須文脈トレーサビリティ**：`vocab_save_context` が非空の `bookTitle` と `sentence` を必須検証。
- **多言語＋見出し語化＋試験プリセット**：`en / ja / de / fr` 対応、`ielts` / `kaoyan` / `jlpt_n1` プリセット内蔵。
- **SM-2 間隔反復スケジューリング**：`vocab_review_due` が 0–5 評価から次回復習日を自動計算。
- **2 形式エクスポート**：Anki TSV（5 列）または Eudic（`eudic_txt`）をオフライン出力。

## コマンド・ツール・UI

独立した Web UI は持たず、5 つのツールを登録します：

| ツール名 | リスク | 用途 |
| :--- | :--- | :--- |
| `vocab_extract_doc` | R0（読取専用） | 英/日/独/仏テキストから語彙候補・見出し語・例文を抽出 |
| `vocab_filter_cefr` | R0（読取専用） | CEFR（A1–C2）、IELTS、Kaoyan、JLPT 基準で絞り込み |
| `vocab_save_context` | R1（ローカル書込） | 書名・章・例文付きでローカル語彙庫へ冪等保存 |
| `vocab_review_due` | R1（任意状態書込） | 本日の復習対象を取得し SM-2 スコア（0–5）を反映 |
| `vocab_export_anki_csv` | R1（ローカル書込） | 出典・例文付きで Anki TSV または Eudic 形式を出力 |

## 設定

追加の設定キーは不要です。`cordis.patch.yml` により自動でマウントされます：

```yaml
- insert:
    - id: perrylink-read-vocab
      name: 'dsh-read-vocab'
```

## セキュリティ境界と互換性

- **二軸プライバシー境界**：実行分離は `Plugin Local-Only`（クラウド不要・AnkiConnect ポート不要）、エンドツーエンド境界は `Egress: Unknown (Host-Managed)` です。
- **連携**：`dsh-ebook-desk`・`dsh-ingest` と連携可能。専門用語は手動で `level` 指定を推奨。
- **互換性**：DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`、Node.js `^24.22.3 || >=26.13.1`、ネイティブ依存なし。

## 開発とライセンス

```bash
pnpm install
pnpm run check
```

[Apache-2.0](LICENSE) ライセンスで公開されています。
