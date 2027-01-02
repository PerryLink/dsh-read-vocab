<div align="center">

# dsh-read-vocab

**DeepSeek Harness용 다국어 문맥 어휘 추출 및 복습 플러그인: 영/일/독/프 원서 어휘 추출, 영어 원형 복원, CEFR/IELTS/JLPT 필터, 도서명·장·원문 출처 강제 기록, SM-2 복습 스케줄링 및 Anki/Eudic 내보내기를 지원합니다.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | **한국어** | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.2` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Market Details](docs/MARKET-en.md)

</div>

`dsh-read-vocab`(Cordis 행 ID `perrylink-read-vocab`)는 모든 어휘 항목에 책 제목·장·원문 예문 출처를 강제하고, 영어 표제어 복원, 내장 SM-2 간격 반복 및 5열 Anki TSV / Eudic 내보내기를 오프라인으로 제공합니다.

## 빠른 시작

1. DSH 워크스페이스에 플러그인을 설치합니다:

```bash
dsh plugin --profile <name> add dsh-read-vocab
```

2. 프로필에 `perrylink-read-vocab`가 마운트되었는지 확인합니다:

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-read-vocab'
```

3. 설치 후 첫 프롬프트 예시:

> 이 영어 기사에서 B2/IELTS 이상 어휘를 원형 복원해 추출하고, 원문 예문과 함께 로컬 단어장에 저장한 뒤 Anki TSV 파일로 내보내 주세요.

제거는 `dsh plugin --profile <name> remove dsh-read-vocab`로 실행합니다.

## 핵심 기능

- **강제 문맥 출처**: `vocab_save_context`가 비어 있지 않은 `bookTitle`과 `sentence`를 검증합니다.
- **다국어 + 원형 복원 + 시험 프리셋**: `en / ja / de / fr` 지원, `ielts` / `kaoyan` / `jlpt_n1` 프리셋 내장.
- **내장 SM-2 간격 반복**: `vocab_review_due`로 오늘 복습할 카드를 조회하고 0–5 점수로 다음 복습일을 계산합니다.
- **이중 형식 내보내기**: Anki TSV 또는 Eudic(`eudic_txt`) 파일을 오프라인 생성합니다.

## 명령어, 도구 및 UI

별도 Web UI 없이 5개의 핵심 도구를 등록합니다:

| 도구 이름 | 위험도 | 용도 |
| :--- | :--- | :--- |
| `vocab_extract_doc` | R0 (읽기 전용) | 영/일/독/프 텍스트에서 후보 어휘 추출, 원형 복원 및 원문 첨부 |
| `vocab_filter_cefr` | R0 (읽기 전용) | CEFR(A1–C2), IELTS, Kaoyan, JLPT 기준 필터링 |
| `vocab_save_context` | R1 (로컬 쓰기) | 필수 도서명·장·원문과 함께 로컬 어휘장에 멱등 저장 |
| `vocab_review_due` | R1 (선택 상태 쓰기) | 오늘 복습 카드 조회 및 SM-2 점수(0–5) 반영 |
| `vocab_export_anki_csv` | R1 (로컬 쓰기) | 원문과 출처가 포함된 Anki TSV 또는 Eudic 파일 내보내기 |

## 설정

별도의 설정 키가 필요하지 않으며 `cordis.patch.yml`을 통해 자동 마운트됩니다:

```yaml
- insert:
    - id: perrylink-read-vocab
      name: 'dsh-read-vocab'
```

## 보안 경계 및 호환성

- **이중 축 프라이버시 경계**: 실행 격리는 `Plugin Local-Only`(클라우드 계정·AnkiConnect 포트 불필요), 종단 간 경계는 `Egress: Unknown (Host-Managed)`입니다.
- **연동**: `dsh-ebook-desk`, `dsh-ingest`와 연동 가능하며 전문 용어는 수동 `level` 지정을 권장합니다.
- **호환성**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1`, 네이티브 의존성 없음.

## 개발 및 라이선스

```bash
pnpm install
pnpm run check
```

[Apache-2.0](LICENSE) 라이선스로 배포됩니다.
