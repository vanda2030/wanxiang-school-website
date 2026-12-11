# 万祥中文学校 · Wan Xiang Chinese School

គេហទំព័រសាលារៀនភាសាចិនវ៉ាន់ដា · **Static website** ដំណើរការលើ **GitHub Pages** ដោយឥតគិតថ្លៃ
(HTML + CSS + JavaScript សុទ្ធ មិនប្រើ Apps Script ទៀតទេ)

> កំណែថ្មី៖ រចនាបថ UI ស្អាតជាងមុន · ពណ៌កាតខុសៗគ្នា · Logo ស្អាត · លេខទូរស័ព្ទ/អ៊ីមែល/Telegram លើកុំព្យូទ័រមិនលោតប្រអប់ព្រមានទៀត

🌐 https://vanda2030.github.io/wanxiang-school-website/

## រចនាសម្ព័ន្ធ
```
.
├── index.html            # ទំព័រគេហទំព័រ (រចនាបថ + កូដបង្ហាញ)
├── site.js               # ✏️ មាតិកាទាំងអស់ (ព័ត៌មានសាលា កម្មវិធី ព័ត៌មាន ព្រឹត្តិការណ៍ ។ល។)
├── config.js             # ✏️ ការកំណត់ទម្រង់ចុះឈ្មោះ (FORM_ENDPOINT)
├── .nojekyll
└── .gitignore
```

## របៀបកែមាតិកា
1. បើក `site.js` នៅក្នុង GitHub → ចុចរូបខ្មៅដៃ ✏️
2. កែអត្ថបទ លេខទូរស័ព្ទ អាសយដ្ឋាន ព័ត៌មាន (`news`) ព្រឹត្តិការណ៍ (`events`) ។ល។
3. ចុច **Commit changes** រង់ចាំ ១–២ នាទី គេហទំព័រនឹងប្តូរ

ចំណាំ៖
- តំណរូបភាព/ផែនទី ត្រូវចាប់ផ្តើមដោយ `https://`
- ត្រូវរក្សាសញ្ញា `,` `"` `{ }` `[ ]` ឱ្យត្រឹមត្រូវ
- រូបភាព៖ ដាក់ឯកសារក្នុង repo (ឧ. ថត `images/`) រួចប្រើ `"img": "images/class1.jpg"` ឬប្រើតំណ Google Drive

## ទម្រង់ចុះឈ្មោះ (ត្រូវកំណត់ម្តង)
GitHub Pages គ្មានម៉ាស៊ីនមេ ដូច្នេះត្រូវប្រើសេវាទទួលទម្រង់៖
1. ចុះឈ្មោះឥតគិតថ្លៃនៅ [Formspree](https://formspree.io) → **New form** → ដាក់អ៊ីមែលរបស់អ្នកទទួលសារ
2. ចម្លង URL (ឧ. `https://formspree.io/f/abcdwxyz`)
3. ដាក់ក្នុង `config.js`៖
   ```js
   window.SITE_CONFIG = { FORM_ENDPOINT: 'https://formspree.io/f/abcdwxyz' };
   ```

បើមិនទាន់កំណត់៖ ប្រសិនបើ `site.js` មាន `email` ទម្រង់នឹងបើកកម្មវិធីអ៊ីមែល បើមិនមានទេ នឹងបង្ហាញលេខទូរស័ព្ទសាលា។

## បើក GitHub Pages
Settings → Pages → **Deploy from a branch** → `main` → `/ (root)` → Save

## ការផ្លាស់ប្តូរពី Apps Script
| មុន (Apps Script) | ឥឡូវ (Static) |
|---|---|
| ផ្ទាំងគ្រប់គ្រង `?admin=1` | កែ `site.js` ក្នុង GitHub |
| ផ្ទុករូបទៅ Google Drive | ដាក់រូបក្នុង repo ឬប្រើតំណ Drive |
| ទម្រង់ផ្ញើអ៊ីមែលតាម `MailApp` | Formspree (`config.js`) |
| តំណ `script.google.com/...` + របារព្រមាន Google | តំណ `github.io` គ្មានរបារព្រមាន |

## អាជ្ញាបណ្ណ
មិនទាន់កំណត់ · បន្ថែមឯកសារ `LICENSE` តាមការចង់បាន


## កែសម្រួល Logo
បើ logo មានរង្វង់ខ្មៅជុំវិញ សូមកែតម្លៃ `--logo-zoom` (ឧ. `1.5` → `1.7`) ក្នុង `index.html` ត្រង់ `.crest.logo{...}`

## ចំណាំ
- លេខទូរស័ព្ទក្នុង `site.js` ត្រូវប្តូរពី `0XX XXX XXX` ទៅលេខពិត
- លើកុំព្យូទ័រ ចុចលេខ/អ៊ីមែលនឹង copy · លើទូរស័ព្ទនឹងហៅ/ផ្ញើអ៊ីមែលធម្មតា
- Telegram លើកុំព្យូទ័របើក Telegram Web · លើទូរស័ព្ទបើកកម្មវិធី

## Icon លើ tab (favicon)
ឯកសារ `icon-32.png`, `icon-192.png`, `icon-512.png`, `favicon.png`, `apple-touch-icon.png` ត្រូវនៅ root នៃ repo។
Apps Script (`Code.gs` → `WEB_FAVICON_URL_`) ប្រើ `icon-192.png` ដូចគ្នា។
