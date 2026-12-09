# សាលារៀនភាសាចិនវ៉ាន់ដា · 万祥中文学校 · Wan Xiang Chinese School

គេហទំព័រសាលា សរសេរដោយ Google Apps Script។

🔗 គេហទំព័រ៖ https://script.google.com/macros/s/AKfycbxqAujFCCTckjatAd-7_dnHV55FeKXkRKOJ2UGk6XVaK5qP1bgmyNKjn8zgq8AZQ25O/exec

## ឯកសារ

| ឯកសារ | តួនាទី |
|---|---|
| `Code.gs` | Back-end៖ ព័ត៌មានសាលា (SCHOOL), ទម្រង់ចុះឈ្មោះ, Admin |
| `Home.html` | ទំព័រសាធារណៈ (ក្នុង Apps Script ត្រូវដាក់ឈ្មោះ `Home`) |
| `Admin.html` | ផ្ទាំងគ្រប់គ្រង |
| `appsscript.json` | Manifest របស់ Apps Script |
| `index.html` | ទំព័រសាធារណៈសម្រាប់ GitHub Pages (ដំណើរការខ្លួនឯង ទាញទិន្នន័យពី Apps Script API) |
| `logo.jpeg` | ឡូហ្គោសាលា |

## របៀបដាក់ឱ្យដំណើរការ

1. បើក https://script.google.com → New project
2. បង្កើតឯកសារ `Code` (.gs), `Home` (HTML), `Admin` (HTML) រួចចម្លងខ្លឹមសារ
3. កែព័ត៌មានក្នុង `SCHOOL` នៅ `Code.gs`
4. Deploy → New deployment → Web app (Execute as: Me · Access: Anyone)
5. ពាក្យសម្ងាត់ Admin៖ ដាក់ក្នុង `NEW_PASSWORD` នៃ `setAdminPasswordFromEditor` ក្នុង editor រួច Run មួយដង ហើយលុបវាចេញ

កុំ commit ពាក្យសម្ងាត់ Admin ឬ `SHEET_ID` ទៅ repo សាធារណៈ។
