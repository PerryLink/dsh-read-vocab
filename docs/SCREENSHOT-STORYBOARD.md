# dsh-read-vocab 实拍截图分镜草案

> 本文件仅记录实拍规划；在 `docs/screenshots/` 下生成真实 `1440×900` PNG 前，**严禁**在 11 语 README 中插入占位 `<img>` 路径。

## 拍摄目录与规格

- 本机落盘目录：`C:\dshcap\dsh-read-vocab\`
- 分辨率与比例：`1440×900`（PNG，使用公版或合成外文段落样例）

## 3 图分镜计划

1. `01-extract-and-filter.png` — 调用 `vocab_extract_doc` 与 `vocab_filter_cefr`，展示英文词形还原与 B2/雅思难度筛选结果。
2. `02-save-and-sm2-review.png` — 调用 `vocab_save_context` 与 `vocab_review_due`，展示强制书名/章节/原句入库与 SM-2 评分调度更新。
3. `03-anki-tsv-export.png` — 调用 `vocab_export_anki_csv` 后展示生成的 5 列 Anki TSV（含原句与出处）预览。
