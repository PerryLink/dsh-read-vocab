<div align="center">

# dsh-read-vocab

**Extrator de vocabulário contextual multilíngue e revisão espaçada para DeepSeek Harness: suporta textos EN/JA/DE/FR, lematização em inglês, filtros CEFR/IELTS/JLPT, procedência obrigatória de livro/capítulo/frase, agendamento SM-2 e exportação Anki/Eudic.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | **Português** | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.2` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Market Details](docs/MARKET-en.md)

</div>

`dsh-read-vocab` (ID Cordis `perrylink-read-vocab`) exige livro, capítulo e frase original para cada palavra salva, aplica lematização em inglês, agenda revisões offline com SM-2 e exporta arquivos Anki TSV de 5 colunas ou formato Eudic.

## Início rápido

1. Instale o plugin no seu workspace DSH:

```bash
dsh plugin --profile <name> add dsh-read-vocab
```

2. Verifique se `perrylink-read-vocab` está montado no perfil:

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-read-vocab'
```

3. Experimente o primeiro comando:

> Extraia vocabulário B2/IELTS ou superior deste texto em inglês com lematização, salve cada palavra com sua frase original no meu banco local e exporte um arquivo Anki TSV.

Para desinstalar, execute `dsh plugin --profile <name> remove dsh-read-vocab`.

## Recursos principais

- **Procedência contextual obrigatória**: `vocab_save_context` exige `bookTitle` e `sentence` não vazios.
- **Multilíngue + lematização + presets de exame**: Suporta `en / ja / de / fr` com filtros `ielts`, `kaoyan` e `jlpt_n1`.
- **Repetição espaçada SM-2 nativa**: `vocab_review_due` atualiza intervalos com notas 0–5.
- **Exportação dupla**: Gera arquivos Anki TSV ou Eudic (`eudic_txt`) totalmente offline.

## Comandos, ferramentas e interface

Registra 5 ferramentas principais sem Web UI própria:

| Ferramenta | Risco | Finalidade |
| :--- | :--- | :--- |
| `vocab_extract_doc` | R0 (somente leitura) | Extrai candidatos EN/JA/DE/FR com lematização e frase de origem |
| `vocab_filter_cefr` | R0 (somente leitura) | Filtra por CEFR (A1–C2), IELTS, Kaoyan ou JLPT |
| `vocab_save_context` | R1 (escrita local) | Salva lemas de forma idempotente com livro, capítulo e frase |
| `vocab_review_due` | R1 (status opcional) | Lista cartões pendentes e aplica pontuações SM-2 (0–5) |
| `vocab_export_anki_csv` | R1 (escrita local) | Exporta arquivos Anki TSV ou Eudic com contexto completo |

## Configuração

Nenhuma chave adicional é necessária. A montagem é feita automaticamente via `cordis.patch.yml`:

```yaml
- insert:
    - id: perrylink-read-vocab
      name: 'dsh-read-vocab'
```

## Limites de segurança e compatibilidade

- **Fronteira de privacidade em dois eixos**: Isolamento `Plugin Local-Only` (sem conta na nuvem ou porta AnkiConnect); fronteira ponta a ponta `Egress: Unknown (Host-Managed)`.
- **Interoperabilidade**: Combina com `dsh-ebook-desk` e `dsh-ingest`; defina `level` manualmente para jargões técnicos.
- **Compatibilidade**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`; Node.js `^24.22.3 || >=26.13.1`; zero dependências nativas.

## Desenvolvimento e licença

```bash
pnpm install
pnpm run check
```

Distribuído sob a licença [Apache-2.0](LICENSE).
