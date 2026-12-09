# សាលារៀនភាសាចិនវ៉ាន់ដា · 万祥中文学校 · Wan Xiang Chinese School

គេហទំព័រសាលា សរសេរដោយ **Google Apps Script** (Code.gs + HTML) ដំណើរការលើ Google Apps Script Web App។

🔗 គេហទំព័រ៖ https://script.google.com/macros/s/AKfycbykChQRj-antlLKU9icKY89GE2PYUVWxk4vn67sbTq2rUeZcasc7yoTI1jhf4TfQYZO/exec

## រចនាសម្ព័ន្ធ

```
wanxiang-school-website/
├── src/
│   ├── Code.gs          # Back-end: ទិន្នន័យសាលា (SCHOOL), ទម្រង់ចុះឈ្មោះ, Admin API
│   ├── Index.html       # ទំព័រសាធារណៈ
│   ├── Admin.html       # ផ្ទាំងគ្រប់គ្រង (Admin)
│   └── appsscript.json  # Manifest របស់ Apps Script
├── docs/
│   ├── logo-meaning.docx   # អត្ថន័យនិមិត្តសញ្ញា
│   └── activity-plan.docx  # ផែនការសកម្មភាព
└── assets/logo.jpeg
```

## របៀបដាក់ឱ្យដំណើរការ

1. បើក https://script.google.com → New project
2. បង្កើតឯកសារឈ្មោះ `Code` (.gs), `Index` (HTML), `Admin` (HTML) រួចចម្លងខ្លឹមសារពីថត `src/`
3. កែព័ត៌មានសាលាក្នុង `SCHOOL` នៅ `Code.gs` (អាសយដ្ឋាន លេខទូរស័ព្ទ ឡូហ្គោ …)
4. Deploy → New deployment → **Web app** (Execute as: Me · Access: Anyone)
5. កំណត់ពាក្យសម្ងាត់ Admin៖ ដាក់ក្នុង `NEW_PASSWORD` របស់អនុគមន៍ `setAdminPasswordFromEditor` ក្នុង editor រួច Run **មួយដង** ហើយលុបវាចេញវិញ

### ប្រើ clasp (ជម្រើស)

```bash
npm i -g @google/clasp
clasp login
clasp clone <SCRIPT_ID> --rootDir src   # ឬ clasp create --type webapp --rootDir src
clasp push
```

## សុវត្ថិភាព

- **កុំ** commit ពាក្យសម្ងាត់ Admin, `SHEET_ID` ឬអ៊ីមែលឯកជន ទៅ repo សាធារណៈ
- ពាក្យសម្ងាត់ និង token ត្រូវបានរក្សាក្នុង Script Properties មិនមែនក្នុងកូដទេ
- `.clasp.json` ត្រូវបានដាក់ក្នុង `.gitignore`
