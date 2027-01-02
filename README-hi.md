<div align="center">

# dsh-read-vocab

**DeepSeek Harness के लिए बहुभाषी संदर्भ शब्दावली निष्कर्षण और पुनरावृत्ति प्लगइन: EN/JA/DE/FR पाठ से शब्द निष्कर्षण, अंग्रेज़ी लेमेटाइज़ेशन, CEFR/IELTS/JLPT फ़िल्टर, अनिवार्य पुस्तक/अध्याय/वाक्य स्रोत, SM-2 शेड्यूलिंग और Anki/Eudic एक्सपोर्ट।**

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | **हिन्दी** | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

`v0.1.2` · DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^24.22.3 || >=26.13.1` · [Apache-2.0](LICENSE) · [Market Details](docs/MARKET-en.md)

</div>

`dsh-read-vocab` (Cordis पंक्ति ID `perrylink-read-vocab`) प्रत्येक शब्द प्रविष्टि के लिए पुस्तक, अध्याय और मूल वाक्य का संदर्भ अनिवार्य बनाता है, ऑफ़लाइन SM-2 पुनरावृत्ति प्रबंधित करता है और 5-कॉलम Anki TSV या Eudic फ़ाइलें एक्सपोर्ट करता है।

## त्वरित शुरुआत

1. अपने DSH वर्कस्पेस में प्लगइन इंस्टॉल करें:

```bash
dsh plugin --profile <name> add dsh-read-vocab
```

2. पुष्टि करें कि प्रोफ़ाइल में `perrylink-read-vocab` माउंट है:

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-read-vocab'
```

3. इंस्टॉल के बाद पहला प्रॉम्प्ट आज़माएँ:

> इस अंग्रेज़ी लेख से B2/IELTS और उच्च स्तर के शब्दों को लेमेटाइज़ कर निकालें, मूल वाक्य सहित लोकल शब्दकोश में सहेजें और Anki TSV फ़ाइल एक्सपोर्ट करें।

अनइंस्टॉल करने के लिए `dsh plugin --profile <name> remove dsh-read-vocab` चलाएँ।

## मुख्य क्षमताएँ

- **अनिवार्य संदर्भ स्रोत**: `vocab_save_context` गैर-रिक्त `bookTitle` और `sentence` की जांच करता है।
- **बहुभाषी + लेमेटाइज़ेशन + परीक्षा प्रीसेट**: `en / ja / de / fr` समर्थन व `ielts` / `kaoyan` / `jlpt_n1` प्रीसेट।
- **अंतर्निहित SM-2 शेड्यूलिंग**: `vocab_review_due` 0–5 स्कोर से अगली पुनरावृत्ति तिथि तय करता है।
- **दोहरा एक्सपोर्ट**: Anki TSV या Eudic (`eudic_txt`) फ़ाइलें ऑफ़लाइन बनाता है।

## कमांड, टूल्स और UI

यह प्लगइन बिना अलग Web UI के 5 मुख्य टूल पंजीकृत करता है:

| टूल नाम | जोखिम | उद्देश्य |
| :--- | :--- | :--- |
| `vocab_extract_doc` | R0 (केवल पठन) | EN/JA/DE/FR पाठ से शब्दावली, मूल रूप और वाक्य निकालता है |
| `vocab_filter_cefr` | R0 (केवल पठन) | CEFR (A1–C2), IELTS, Kaoyan या JLPT स्तर से फ़िल्टर करता है |
| `vocab_save_context` | R1 (लोकल लेखन) | अनिवार्य पुस्तक, अध्याय और वाक्य के साथ लोकल संग्रह में सहेजता है |
| `vocab_review_due` | R1 (वैकल्पिक स्थिति लेखन) | आज के कार्ड सूचीबद्ध कर SM-2 स्कोर (0–5) लागू करता है |
| `vocab_export_anki_csv` | R1 (लोकल लेखन) | पूर्ण संदर्भ सहित Anki TSV या Eudic फ़ाइल एक्सपोर्ट करता है |

## कॉन्फ़िगरेशन

किसी अतिरिक्त कॉन्फ़िगरेशन कुंजी की आवश्यकता नहीं है। `cordis.patch.yml` इसे स्वचालित रूप से माउंट करता है:

```yaml
- insert:
    - id: perrylink-read-vocab
      name: 'dsh-read-vocab'
```

## सुरक्षा सीमाएँ और संगतता

- **दोहरी गोपनीयता सीमा**: निष्पादन अलगाव `Plugin Local-Only` (शून्य क्लाउड खाता और शून्य AnkiConnect पोर्ट निर्भरता); एंड-टू-एंड सीमा `Egress: Unknown (Host-Managed)`।
- **इंटरऑप**: `dsh-ebook-desk` और `dsh-ingest` के साथ संगत।
- **संगतता**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`; Node.js `^24.22.3 || >=26.13.1`; शून्य नेटिव निर्भरता।

## विकास और लाइसेंस

```bash
pnpm install
pnpm run check
```

[Apache-2.0](LICENSE) लाइसेंस के तहत जारी।
