<div align="center">

# dsh-read-vocab

**面向 DeepSeek Harness 的多语种语境生词提取与复习插件：支持英/日/德/法原著精读提词、英语词形还原、CEFR/考研/雅思/JLPT 难度分级、强制书名/章节/原句溯源、SM-2 复习调度与 Anki/欧路词典直导。**

**简体中文** | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.3` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [市场详情](docs/MARKET-zh.md)

</div>

`dsh-read-vocab`（Cordis 行 ID `perrylink-read-vocab`）面向外语原著精读者与考研/雅思/托福/JLPT 备考人群。每条生词入库均强制绑定**书名 + 章节 + 原文例句**三重出处锚点，支持英/日/德/法候选提词与英语词形还原，内置 SM-2 间隔重复调度，并一键导出 5 列 Anki TSV 或欧路词典格式。

## 快速上手

1. 在 DSH 工作区安装插件：

```bash
dsh plugin --profile <name> add dsh-read-vocab
```

2. 确认 profile 中已挂载 `perrylink-read-vocab`：

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-read-vocab'
```

3. 装完后第一句试试：

> 从这段英文经济学文章里提取 B2/雅思及以上难度的生词并做词形还原，把带原句的生词存进我的本地生词本，然后导出一份 Anki TSV 卡片文件。

卸载请执行 `dsh plugin --profile <name> remove dsh-read-vocab`。也可在 DSH Desktop 内置市场中添加 PerryLink 社区目录源后浏览并确认安装。

## 核心能力

- **强制语境溯源**：`vocab_save_context` 强制校验非空 `bookTitle` 与 `sentence`，每张生词卡都保留真实阅读语境。
- **多语种 + 词形还原 + 考试预设**：支持 `en / ja / de / fr`，自动合并英语不规则与规则词形变化（如 `mitigating -> mitigate`），内置 `ielts` / `kaoyan` / `jlpt_n1` 过滤预设。
- **内置 SM-2 间隔重复调度**：`vocab_review_due` 列出今日到期词卡，并按 0–5 记忆评分更新 `easeFactor` 与下次复习日期。
- **双格式无痛导出**：`vocab_export_anki_csv` 输出 5 列 Anki TSV（词元、释义、原句、出处、语种难度标签）或欧路词典（`eudic_txt`）导入文件。

## 命令、工具与界面

插件注册 5 个核心工具，无独立 Web UI：

| 工具名 | 权限/风险 | 用途 |
| :--- | :--- | :--- |
| `vocab_extract_doc` | R0（只读） | 从英/日/德/法文本提取候选生词、词形还原并附原句出处 |
| `vocab_filter_cefr` | R0（只读） | 按 CEFR（A1–C2）、考研、雅思或 JLPT 等级筛选目标生词 |
| `vocab_save_context` | R1（本地写入） | 将生词连同必填书名、章节与原句存入本地词库（幂等更新） |
| `vocab_review_due` | R1（可选状态写） | 获取今日待复习词卡并提交 SM-2 评分（0–5）更新复习间隔 |
| `vocab_export_anki_csv` | R1（本地写入） | 导出 Anki TSV 或欧路词典导入文件（含完整原句与出处） |

## 配置

本插件无需额外配置键，安装后通过 `cordis.patch.yml` 自动挂载：

```yaml
- insert:
    - id: perrylink-read-vocab
      name: 'dsh-read-vocab'
```

## 安全边界与兼容性

- **双轴隐私边界**：轴 1 执行隔离为 `Plugin Local-Only`（生词库、复习进度与导出文件全在本地，零云账号绑定、零 AnkiConnect 端口依赖）；轴 2 端到端数据边界为 `Egress: Unknown (Host-Managed)`。
- **分级与互操作说明**：内置词频与构词启发式分层覆盖常见场景，专业医学/法律术语建议手动指定 `level`；可与 `dsh-ebook-desk`、`dsh-ingest` 无缝串联。
- **兼容性**：DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式）；Node.js `^24.22.3 || >=26.13.1`；零原生依赖。

## 开发与许可证

```bash
pnpm install
pnpm run check
```

基于 [Apache-2.0](LICENSE) 许可证发布。
