# dsh-read-vocab

[![npm version](https://img.shields.io/npm/v/dsh-read-vocab?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-read-vocab)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![dshfind downloads](https://dshfind.com/api/badge/PerryLink/dsh-read-vocab?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-read-vocab?ref=badge)

简体中文 | [English](README-en.md)

**面向 DeepSeek Harness 的多语种语境生词提取与复习插件：支持英/日/德/法原著精读提词、英语词形还原、CEFR/考研/雅思/JLPT 难度分级、强制书名/章节/原句溯源、SM-2 复习调度与 Anki/欧路词典直导。**

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式） · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · Zero native deps
<!-- /automd:compat -->

> **双轴隐私边界**：轴1 执行隔离：`Plugin Local-Only`（生词库、复习进度与导出文件全部保存在本地，零云账号绑定）；轴2 端到端数据边界：`Egress: Unknown (Host-Managed)`（抽取出的候选生词与原句会进入宿主 LLM 上下文，取决于宿主机模型端点）。

## 简介

`dsh-read-vocab`（Cordis 行 ID `perrylink-read-vocab`）面向外语原著精读者、考研/雅思/托福与 JLPT 备考人群。传统背词软件脱离原句、容易背完就忘。本插件强制要求每条生词入库都绑定**书名 + 章节 + 原文例句**三重出处锚点，支持从英文/日文/德文/法文段落自动提取高阶候选词、自动合并英语词形变化（如 `running -> run`、`studies -> study`），内置 SM-2 间隔重复算法管理每日到期卡片，并一键导出 Anki TSV 或欧路词典格式。

## 快速上手

1. 在 DSH 工作区安装插件：

```bash
dsh plugin --profile <name> add dsh-read-vocab
```

2. 确认 profile 中已挂载 `perrylink-read-vocab`：

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-read-vocab'
```

### 装完后第一句试试

> 从这段英文经济学文章里提取 B2/雅思及以上难度的生词并做词形还原，把带原句的生词存进我的本地生词本，然后导出一份 Anki TSV 卡片文件。

卸载请执行 `dsh plugin --profile <name> remove dsh-read-vocab`。


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **强制语境溯源**：`vocab_save_context` 强制校验非空 `bookTitle` 与 `sentence`，每张生词卡都保留真实阅读语境。
- **多语种 + 词形还原 + 考试预设**：支持 `en / ja / de / fr`，内置英语不规则与规则词形还原及 `ielts` / `kaoyan` / `jlpt_n1` 难度过滤预设。
- **内置 SM-2 间隔重复调度**：`vocab_review_due` 列出今日到期词卡，并按 0–5 记忆评分自动更新 `easeFactor` 与下次复习日期。
- **双格式无痛导出**：`vocab_export_anki_csv` 一键输出带完整出处的 Anki TSV 或欧路词典（`eudic_txt`）导入文件。

## 工作原理

`vocab_extract_doc` 分句并提取高阶候选词；`vocab_filter_cefr` 按 CEFR/JLPT 等级与考试预设筛除基础高频词；`vocab_save_context` 按 `(lemma, language)` 幂等原子写入本地词库；`vocab_review_due` 推进 SM-2 复习周期；`vocab_export_anki_csv` 生成制表符干净导出文件。

## 命令、工具与界面

插件注册 5 个核心工具，无独立 Web UI：

| 工具名 | 权限/风险 | 用途 |
| --- | --- | --- |
| `vocab_extract_doc` | R0（只读） | 从英/日/德/法文本提取候选生词、词形还原并附原句出处 |
| `vocab_filter_cefr` | R0（只读） | 按 CEFR（A1–C2）、考研、雅思或 JLPT 等级筛选目标生词 |
| `vocab_save_context` | R1（本地写入） | 将生词连同必填书名、章节与原句存入本地词库（幂等更新） |
| `vocab_review_due` | R1（可选状态写） | 获取今日待复习词卡并提交 SM-2 评分（0–5）更新复习间隔 |
| `vocab_export_anki_csv` | R1（本地写入） | 导出 Anki TSV 或欧路词典导入文件（含完整原句与出处） |

## 配置

```yaml
- insert:
    - id: perrylink-read-vocab
      name: 'dsh-read-vocab'
```

## 安全边界、权限与已知限制

- **零 AnkiConnect 端口依赖**：通过标准 TSV 导出与内置 SM-2 调度实现完全离线闭环，不强依赖桌面端 Anki 插件。
- **难度分级说明**：内置词频与构词启发式分层覆盖常见场景，专业医学/法律术语建议按需手动指定 `level`。

## 兼容性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式）
- **Node.js**：`^24.22.3 || >=26.13.1`
- **Peer Dependencies**：`@deepseek-ai/dsh-tools >=0.4.0-rc.1 <0.5.0-0`、`@deepseek-ai/cordis >=4.0.5 <5.0.0`

## FAQ

- **导出的 Anki 文件包含哪些字段？**
  默认包含 5 列制表符字段：`词元 (lemma)`、`释义 (gloss)`、`原句 (sentence)`、`出处 (书名 - 章节)`、`语种与难度标签`。
- **同一个词的不同时态（如 `mitigating` 和 `mitigated`）会重复建卡吗？**
  不会。英文会自动还原为原形 `mitigate` 后合并更新。
- **能否配合 `dsh-ebook-desk` 直接从 EPUB 章节提生词？**
  可以，用 `ebook_read_chapter` 读出章节文本后直接传给 `vocab_extract_doc` 即可。

## 生态与互操作

可与 `dsh-ebook-desk`（外文 EPUB 原著精读）及 `dsh-ingest`（外文 PDF 论文提取）无缝串联。

## 开发与许可证

```bash
pnpm install
pnpm run check
```

基于 Apache-2.0 许可证发布。

<!-- automd:footer -->
© PerryLink · Apache-2.0 · `dsh-read-vocab`
<!-- /automd:footer -->
