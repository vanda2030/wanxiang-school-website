# 万祥中文学校 · Wan Xiang Chinese School

គេហទំព័រសាលារៀនភាសាចិនវ៉ាន់ដា សាងសង់ដោយ **Google Apps Script** (Web App)
មិនត្រូវការម៉ាស៊ីនមេ ឬ Hosting ផ្ទាល់ខ្លួន។

🌐 គេហទំព័រ៖ https://script.google.com/macros/s/AKfycbwvNisxXg-s-Rtf-noQ6IFoiBygd0qg6eqjjxOJRwTvlr0RRcJrGsIsGP_s9oHByOAv/exec
🔧 ផ្ទាំងគ្រប់គ្រង៖ បន្ថែម `?admin=1` ពីក្រោយតំណខាងលើ

## លក្ខណៈពិសេស
- ទំព័រសាធារណៈ៖ អំពីសាលា កម្មវិធីសិក្សា ការចុះឈ្មោះ ម៉ោងសិក្សា FAQ ព័ត៌មាន ព្រឹត្តិការណ៍ វិចិត្រសាល
- ផ្ទាំងគ្រប់គ្រង៖ កែមាតិកាដោយមិនប៉ះកូដ, ផ្ទុករូបភាពទៅ Google Drive, ចូលដោយគណនីម្ចាស់ ឬពាក្យសម្ងាត់
- ទម្រង់សួរព័ត៌មាន៖ ផ្ញើអ៊ីមែលជូនម្ចាស់ + កត់ត្រាក្នុង Google Sheet (ជាជម្រើស) + ការពារ spam

## រចនាសម្ព័ន្ធ
```
.
├── src/
│   ├── Code.gs          # Backend (doGet, ផ្ទុកទិន្នន័យ, auth, ទម្រង់ទំនាក់ទំនង)
│   ├── Index.html       # ទំព័រសាធារណៈ
│   ├── Admin.html       # ផ្ទាំងគ្រប់គ្រង
│   └── appsscript.json  # Manifest របស់ Apps Script
├── docs/CHANGELOG.md
├── index.html           # ទំព័របញ្ជូនបន្តសម្រាប់ GitHub Pages (redirect ទៅ Apps Script)
├── .nojekyll
├── .clasp.json.example
├── .gitignore
└── README.md
```

## របៀបដាក់ឱ្យដំណើរការ

### វិធីទី ១៖ Copy/Paste (ងាយបំផុត)
1. បើក https://script.google.com → **New project**
2. បង្កើតឯកសារឱ្យត្រូវនឹង `src/`៖ `Code.gs`, `Index` (HTML), `Admin` (HTML) រួច paste មាតិកា
3. **Project Settings** → ធីក *Show "appsscript.json" manifest file* → paste មាតិកា `src/appsscript.json`
4. **Deploy → New deployment → Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
5. ចម្លងតំណ `/exec` ដែលបានមក

### វិធីទី ២៖ ប្រើ [clasp](https://github.com/google/clasp)
```bash
npm i -g @google/clasp
clasp login
cp .clasp.json.example .clasp.json   # កែ scriptId
clasp push
clasp deploy
```

## GitHub Pages
GitHub Pages បម្រើបានតែឯកសារ static ប៉ុណ្ណោះ ដូច្នេះ `index.html` នៅ root គ្រាន់តែបញ្ជូនអ្នកទស្សនាទៅគេហទំព័រពិតលើ Apps Script។
កូដពិតនៅក្នុង `src/` ហើយដំណើរការលើ Apps Script តែប៉ុណ្ណោះ។

## ការកំណត់ដំបូង
| ធាតុ | ទីតាំង | ការពិពណ៌នា |
|---|---|---|
| ព័ត៌មានសាលា | `SCHOOL` ក្នុង `Code.gs` | ឈ្មោះ ឡូហ្គោ កម្មវិធី ទំនាក់ទំនង ។ល។ |
| `SHEET_ID` | `Code.gs` | (ជាជម្រើស) Google Sheet សម្រាប់ News / Events / Inquiries |
| `NOTIFY_EMAIL` | `Code.gs` ឬផ្ទាំងគ្រប់គ្រង | អ៊ីមែលទទួលសារ (ទទេ = អ៊ីមែលម្ចាស់) |
| ពាក្យសម្ងាត់អ្នកគ្រប់គ្រង | Run `setAdminPasswordFromEditor` | ពាក្យសម្ងាត់ចេញក្នុង **Execution log** |

> ម្ចាស់គម្រោង (គណនី Google ដែល deploy) ចូលផ្ទាំងគ្រប់គ្រងបានដោយស្វ័យប្រវត្តិ។
> អ្នកផ្សេងចូលដោយពាក្យសម្ងាត់។

## សុវត្ថិភាព
- ទិន្នន័យ និងពាក្យសម្ងាត់ (hash) ទុកក្នុង Script Properties / Google Drive មិនមែនក្នុង repo ទេ
- **កុំ** ដាក់ពាក្យសម្ងាត់ ឬ Script ID ពិតក្នុង commit
- បន្ទាប់ពីកែកូដ ត្រូវ **Deploy → Manage deployments → Edit → New version** ទើបការកែមានប្រសិទ្ធភាព

## អាជ្ញាបណ្ណ
មិនទាន់កំណត់ · បន្ថែមឯកសារ `LICENSE` តាមការចង់បាន
