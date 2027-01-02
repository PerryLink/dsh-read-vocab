<div align="center">

# dsh-read-vocab

**面向 DeepSeek Harness 的多語種語境生詞擷取與複習外掛：支援英/日/德/法原著精讀提詞、英語詞形還原、CEFR/考研/雅思/JLPT 難度分級、強制書名/章節/原句溯源、SM-2 複習排程與 Anki/歐路詞典匯出。**

[简体中文](README.md) | [English](README-en.md) | **繁體中文** | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.3` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [市場詳情](docs/MARKET-zh.md)

</div>

`dsh-read-vocab`（Cordis 行 ID `perrylink-read-vocab`）強制每條生詞綁定書名、章節與原文例句，支援英/日/德/法候選詞擷取與英語詞形還原，內建 SM-2 間隔重複演算法，並一鍵匯出 Anki TSV 或歐路詞典檔案。

## 快速上手

1. 在 DSH 工作區安裝外掛：

```bash
dsh plugin --profile <name> add dsh-read-vocab
```

2. 確認 profile 已掛載 `perrylink-read-vocab`：

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-read-vocab'
```

3. 安裝後第一句試試：

> 從這段英文文章擷取 B2/雅思以上難度的生詞並做詞形還原，將附原句的生詞存入本地生詞本，再匯出一份 Anki TSV 卡片檔。

解除安裝請執行 `dsh plugin --profile <name> remove dsh-read-vocab`。

## 核心能力

- **強制語境溯源**：`vocab_save_context` 強制校驗非空 `bookTitle` 與 `sentence`。
- **多語種 + 詞形還原 + 考試預設**：支援 `en / ja / de / fr`，內建 `ielts` / `kaoyan` / `jlpt_n1` 過濾預設。
- **內建 SM-2 間隔重複排程**：`vocab_review_due` 依 0–5 記憶評分自動更新複習間隔。
- **雙格式匯出**：一鍵輸出 5 欄 Anki TSV 或歐路詞典（`eudic_txt`）匯入檔。

## 命令、工具與介面

外掛註冊 5 個核心工具，無獨立 Web UI：

| 工具名 | 權限/風險 | 用途 |
| :--- | :--- | :--- |
| `vocab_extract_doc` | R0（唯讀） | 從英/日/德/法文本擷取候選生詞、詞形還原並附原句 |
| `vocab_filter_cefr` | R0（唯讀） | 依 CEFR（A1–C2）、考研、雅思或 JLPT 等級篩選生詞 |
| `vocab_save_context` | R1（本地寫入） | 連同必填書名、章節與原句冪等寫入本地詞庫 |
| `vocab_review_due` | R1（可選狀態寫） | 取得今日待複習詞卡並提交 SM-2 評分（0–5） |
| `vocab_export_anki_csv` | R1（本地寫入） | 匯出 Anki TSV 或歐路詞典匯入檔（含完整原句與出處） |

## 配置

本外掛無需額外配置鍵，安裝後透過 `cordis.patch.yml` 自動掛載：

```yaml
- insert:
    - id: perrylink-read-vocab
      name: 'dsh-read-vocab'
```

## 安全邊界與相容性

- **雙軸隱私邊界**：執行隔離為 `Plugin Local-Only`（零雲帳號與 AnkiConnect 連接埠依賴）；端到端資料邊界為 `Egress: Unknown (Host-Managed)`。
- **互操作**：可與 `dsh-ebook-desk`、`dsh-ingest` 串聯使用；專業術語建議手動指定 `level`。
- **相容性**：DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`；Node.js `^24.22.3 || >=26.13.1`；零原生相依。

## 開發與授權條款

```bash
pnpm install
pnpm run check
```

採用 [Apache-2.0](LICENSE) 授權條款發布。
