<div align="center">

# dsh-read-vocab

**Extractor de vocabulario contextual multilingüe y repaso espaciado para DeepSeek Harness: admite textos EN/JA/DE/FR, lematización inglesa, filtros CEFR/IELTS/JLPT, procedencia obligatoria de libro/capítulo/oración, programación SM-2 y exportación Anki/Eudic.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | **Español** | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.2` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Market Details](docs/MARKET-en.md)

</div>

`dsh-read-vocab` (ID de fila Cordis `perrylink-read-vocab`) exige vincular cada palabra a libro, capítulo y oración original, aplica lematización inglesa, gestiona repasos offline con SM-2 y exporta archivos Anki TSV de 5 columnas o formato Eudic.

## Inicio rápido

1. Instala el plugin en tu espacio de trabajo DSH:

```bash
dsh plugin --profile <name> add dsh-read-vocab
```

2. Verifica que `perrylink-read-vocab` esté montado en tu perfil:

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-read-vocab'
```

3. Prueba tu primer prompt:

> Extrae vocabulario B2/IELTS o superior de este texto en inglés con lematización, guarda cada término con su oración original en mi banco local y exporta un archivo Anki TSV.

Para desinstalar, ejecuta `dsh plugin --profile <name> remove dsh-read-vocab`.

## Capacidades principales

- **Procedencia contextual obligatoria**: `vocab_save_context` exige `bookTitle` y `sentence` no vacíos.
- **Multilingüe + lematización + presets de examen**: Soporta `en / ja / de / fr` con filtros `ielts`, `kaoyan` y `jlpt_n1`.
- **Repetición espaciada SM-2 integrada**: `vocab_review_due` actualiza intervalos con calificaciones 0–5.
- **Exportación dual**: Genera archivos Anki TSV o Eudic (`eudic_txt`) completamente offline.

## Comandos, herramientas e interfaz

Registra 5 herramientas principales sin Web UI independiente:

| Herramienta | Riesgo | Propósito |
| :--- | :--- | :--- |
| `vocab_extract_doc` | R0 (solo lectura) | Extrae candidatos EN/JA/DE/FR con lematización y oración de origen |
| `vocab_filter_cefr` | R0 (solo lectura) | Filtra por CEFR (A1–C2), IELTS, Kaoyan o JLPT |
| `vocab_save_context` | R1 (escritura local) | Guarda lemas idempotentemente con libro, capítulo y oración |
| `vocab_review_due` | R1 (estado opcional) | Lista tarjetas pendientes y aplica puntuaciones SM-2 (0–5) |
| `vocab_export_anki_csv` | R1 (escritura local) | Exporta archivos Anki TSV o Eudic con contexto completo |

## Configuración

No se requieren claves de configuración adicionales. `cordis.patch.yml` monta el plugin automáticamente:

```yaml
- insert:
    - id: perrylink-read-vocab
      name: 'dsh-read-vocab'
```

## Límites de seguridad y compatibilidad

- **Límite de privacidad de doble eje**: Aislamiento `Plugin Local-Only` (sin cuentas en la nube ni puertos AnkiConnect); frontera extremo a extremo `Egress: Unknown (Host-Managed)`.
- **Interoperabilidad**: Compatible con `dsh-ebook-desk` y `dsh-ingest`; ajusta `level` manualmente en terminología especializada.
- **Compatibilidad**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`; Node.js `^24.22.3 || >=26.13.1`; cero dependencias nativas.

## Desarrollo y licencia

```bash
pnpm install
pnpm run check
```

Publicado bajo la licencia [Apache-2.0](LICENSE).
