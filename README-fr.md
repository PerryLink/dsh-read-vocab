<div align="center">

# dsh-read-vocab

**Extracteur de vocabulaire contextuel multilingue et révision espacée pour DeepSeek Harness : prend en charge EN/JA/DE/FR, lemmatisation anglaise, filtres CEFR/IELTS/JLPT, provenance obligatoire livre/chapitre/phrase, planification SM-2 et export Anki/Eudic.**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | **Français** | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.3` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Market Details](docs/MARKET-en.md)

</div>

`dsh-read-vocab` (ID Cordis `perrylink-read-vocab`) impose l'association livre + chapitre + phrase source pour chaque mot enregistré, lemmatise l'anglais, planifie les révisions hors ligne avec SM-2 et exporte en Anki TSV (5 colonnes) ou Eudic.

## Démarrage rapide

1. Installez le plugin dans votre espace de travail DSH :

```bash
dsh plugin --profile <name> add dsh-read-vocab
```

2. Vérifiez que `perrylink-read-vocab` est monté dans votre profil :

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-read-vocab'
```

3. Premier essai :

> Extrais le vocabulaire B2/IELTS et supérieur de cet article anglais avec lemmatisation, enregistre chaque mot avec sa phrase source dans ma base locale et exporte un fichier Anki TSV.

Pour désinstaller : `dsh plugin --profile <name> remove dsh-read-vocab`.

## Capacités clés

- **Provenance contextuelle obligatoire** : `vocab_save_context` impose `bookTitle` et `sentence` non vides.
- **Multilingue + lemmatisation + préréglages** : Prend en charge `en / ja / de / fr` avec filtres `ielts`, `kaoyan`, `jlpt_n1`.
- **Répétition espacée SM-2 intégrée** : `vocab_review_due` ajuste les intervalles à partir de notes 0–5.
- **Double export** : Génère des fichiers Anki TSV ou Eudic (`eudic_txt`) hors ligne.

## Commandes, outils et interface

Enregistre 5 outils principaux sans interface Web dédiée :

| Outil | Risque | Rôle |
| :--- | :--- | :--- |
| `vocab_extract_doc` | R0 (lecture seule) | Extrait les candidats EN/JA/DE/FR avec lemmatisation et phrase source |
| `vocab_filter_cefr` | R0 (lecture seule) | Filtre par CEFR (A1–C2), IELTS, Kaoyan ou JLPT |
| `vocab_save_context` | R1 (écriture locale) | Enregistre les lemmes de manière idempotente avec livre, chapitre et phrase |
| `vocab_review_due` | R1 (statut optionnel) | Liste les cartes du jour et applique les scores SM-2 (0–5) |
| `vocab_export_anki_csv` | R1 (écriture locale) | Exporte les fichiers Anki TSV ou Eudic avec contexte complet |

## Configuration

Aucune clé de configuration supplémentaire n'est requise. Le montage est géré automatiquement par `cordis.patch.yml` :

```yaml
- insert:
    - id: perrylink-read-vocab
      name: 'dsh-read-vocab'
```

## Limites de sécurité et compatibilité

- **Double axe de confidentialité** : Isolation `Plugin Local-Only` (aucun compte cloud ni port AnkiConnect) ; frontière de bout en bout `Egress: Unknown (Host-Managed)`.
- **Interopérabilité** : Compatible avec `dsh-ebook-desk` et `dsh-ingest` ; précisez `level` manuellement pour les termes spécialisés.
- **Compatibilité** : DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` ; Node.js `^24.22.3 || >=26.13.1` ; zéro dépendance native.

## Développement et licence

```bash
pnpm install
pnpm run check
```

Distribué sous licence [Apache-2.0](LICENSE).
