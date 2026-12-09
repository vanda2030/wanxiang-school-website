/**
 * គេហទំព័រសាលារៀន - Apps Script
 * 1) កែព័ត៌មានសាលាខាងក្រោម (SCHOOL)
 * 2) (ជាជម្រើស) ដាក់ព័ត៌មាន/ព្រឹត្តិការណ៍ក្នុង Google Sheet ដើម្បីកែបានដោយមិនប៉ះកូដ
 */

const NOTIFY_EMAIL = ''; // អ៊ីមែលទទួលសារពីទម្រង់ចុះឈ្មោះ (ទុកទទេ = ផ្ញើទៅអ៊ីមែលម្ចាស់គណនី)
const SHEET_ID = ''; // បិទភ្ជាប់ ID របស់ Google Sheet នៅទីនេះ (ទុកទទេបើមិនប្រើ)

const SCHOOL = {
  name: 'សាលារៀនភាសាចិនវ៉ាន់ដា',
  nameZh: '万祥中文学校',
  nameEn: 'WAN XIANG CHINESE SCHOOL',
  logo: 'https://lh3.googleusercontent.com/d/15b4GsRH8uG2Zt6nK4INArybHCgdXdpyu=w256-rp',   // ឡូហ្គោ (Google Drive ត្រូវចែករំលែក «Anyone with the link»)
  motto: 'សីលធម៌ · បញ្ញា · វប្បធម៌ · ជោគជ័យ',
  about: 'សាលារៀនភាសាចិនវ៉ាន់ដា (万祥中文学校 · Wan Xiang Chinese School) បង្រៀនភាសាចិនសម្រាប់កុមារ យុវជន និងអ្នកត្រៀមប្រឡង HSK ដោយផ្តោតលើការស្តាប់ និយាយ អាន សរសេរ និងវប្បធម៌ចិន។ ឈ្មោះ «万祥» មានន័យថា សិរីមង្គល និងជោគជ័យឥតគណនា។ យើងចាប់ផ្តើមជាថ្នាក់តូចៗ ដើម្បីឱ្យសិស្សម្នាក់ៗទទួលបានការយកចិត្តទុកដាក់ពេញលេញ ក្នុងបរិយាកាសកក់ក្តៅ និងសប្បាយរីករាយ។',
  facts: [
    { label: 'ភាសាបង្រៀន', value: '中文 · ខ្មែរ' },
    { label: 'កម្រិតសិក្សា', value: 'កុមារ · ទូទៅ · HSK' },
    { label: 'បាវចនា', value: '厚德 · 睿智 · 弘文 · 致祥' }
  ],
  programs: [
    { icon: '🧒', title: 'ភាសាចិនកុមារ (少儿中文)', desc: 'អាយុ ៥–១២ ឆ្នាំ៖ ស្គាល់អក្សរ ភីនយីន សន្ទនាងាយៗ លេខ រាងកាយ សត្វ គ្រួសារ តាមរយៈចម្រៀង និងល្បែងសិក្សា។' },
    { icon: '📚', title: 'ភាសាចិនទូទៅ / យុវជន', desc: 'អាយុ ១៣ ឆ្នាំឡើង៖ ភីនយីន ការសរសេរ វេយ្យាករណ៍ និងការសន្ទនាប្រចាំថ្ងៃ។' },
    { icon: '🎯', title: 'ត្រៀម HSK (HSK 1–2 ឡើងទៅ)', desc: 'រៀនតាមកម្រិត HSK ជាមួយការអនុវត្តស្តាប់ និយាយ និងសរសេរអក្សរតាមលំដាប់ខ្ទង់ (Stroke order)។' },
    { icon: '✏️', title: 'ថ្នាក់គួរ / បំប៉នសិស្សសាលាចិន', desc: 'ជួយពន្យល់កិច្ចការផ្ទះ និងរៀនបន្ថែម សម្រាប់សិស្សដែលកំពុងរៀននៅសាលាចិន។' }
  ],
  // លេខស្ថិតិ (កែតម្លៃតាមពិត) · value ជាលេខ ហើយ suffix ជាជម្រើស ឧ. '+'
  stats: [
    { value: 3, suffix: '', label: 'ប្រភេទថ្នាក់' },
    { value: 12, suffix: '', label: 'សិស្សអតិបរមាក្នុងមួយថ្នាក់' },
    { value: 4, suffix: '', label: 'ពាក្យបាវចនា' }
  ],
  gallery: [
    { caption: 'សកម្មភាពក្នុងថ្នាក់រៀន', emoji: '📖', img: '' },
    { caption: 'រៀនអក្សរចិន', emoji: '🀄', img: '' },
    { caption: 'ចម្រៀង និងល្បែងសិក្សា', emoji: '🎵', img: '' },
    { caption: 'សន្ទនាគូ (Role-play)', emoji: '🗣️', img: '' }
  ],
  staff: [
    { name: 'គ្រូបង្រៀនភាសាចិន', role: 'ស្ថាបនិក និងគ្រូបង្រៀន' }
  ],
  portalUrl: '',
  mapEmbed: '',

  principal: {
    name: 'ឈ្មោះនាយក/គ្រូបង្រៀន',
    role: 'ស្ថាបនិក និងគ្រូបង្រៀន',
    photo: '',
    message: 'យើងប្តេជ្ញាបណ្តុះចំណេះដឹងភាសាចិន និងវប្បធម៌ ដោយផ្អែកលើសីលធម៌ បញ្ញា និងការខិតខំ ដើម្បីឱ្យសិស្សម្នាក់ៗមានទំនុកចិត្ត និងជោគជ័យ។ សូមអរគុណអាណាព្យាបាលដែលបានជឿទុកចិត្តលើយើង។'
  },
  vision: 'ក្លាយជាសាលាភាសាចិនដ៏គួរឱ្យទុកចិត្ត ដែលបំភ្លឺមាគ៌ាអនាគត និងនាំមកនូវភាពជោគជ័យ រុងរឿងដល់សិក្ខាកាមគ្រប់រូប។',
  mission: 'បណ្តុះចំណេះដឹងភាសាចិន និងវប្បធម៌ប្រកបដោយឧត្តមភាព គុណធម៌ និងសីលធម៌ ជាមួយការតាមដានការសិក្សា និងសហការជិតស្និទ្ធជាមួយអាណាព្យាបាល។',
  values: [
    { icon: '🙏', title: 'សីលធម៌ (厚德)', desc: 'បណ្តុះសីលធម៌ និងគុណធម៌ជាមូលដ្ឋានគ្រឹះ។' },
    { icon: '💡', title: 'បញ្ញា (睿智)', desc: 'អភិវឌ្ឍចំណេះដឹង និងបញ្ញាស្មារតីឱ្យភ្លឺស្វាង។' },
    { icon: '📜', title: 'វប្បធម៌ (弘文)', desc: 'ផ្សព្វផ្សាយ និងរៀនសូត្រភាសា វប្បធម៌ និងអក្សរសាស្ត្រ។' },
    { icon: '🌟', title: 'ជោគជ័យ (致祥)', desc: 'នាំមកនូវភាពរីកចម្រើន ឧត្តមភាព និងអនាគតដ៏រុងរឿង។' }
  ],
  facilities: [
    { icon: '🏠', title: 'បន្ទប់រៀនស្អាត', desc: 'ទទួលសិស្សបាន ៥–១២ នាក់ ត្រជាក់ និងមានពន្លឺគ្រប់គ្រាន់។' },
    { icon: '🖊️', title: 'ក្តារសរសេរ', desc: 'Whiteboard ទំហំធំ សម្រាប់សរសេរអក្សរចិន។' },
    { icon: '🔊', title: 'សម្ភារៈស្តាប់', desc: 'Speaker សម្រាប់ស្តាប់ និងចម្រៀងចិន។' },
    { icon: '📶', title: 'Wi-Fi', desc: 'សម្រាប់មេរៀន និងវីដេអូបន្ថែម។' }
  ],
  admission: {
    note: 'រៀនសាកល្បងឥតគិតថ្លៃ ១ សប្តាហ៍ សម្រាប់សិស្សដំបូង។ សម្រាប់តារាងម៉ោង និងថ្លៃសិក្សា សូមទាក់ទងមកយើងផ្ទាល់។',
    steps: [
      { title: 'ទាក់ទងយើង', desc: 'តាមទូរស័ព្ទ ឬ Telegram ដើម្បីសួរព័ត៌មាន។' },
      { title: 'រៀនសាកល្បងឥតគិតថ្លៃ', desc: 'មករៀនសាកល្បង ១ សប្តាហ៍។' },
      { title: 'ចុះឈ្មោះ', desc: 'ផ្តល់ឈ្មោះសិស្ស និងលេខទូរស័ព្ទអាណាព្យាបាល។' },
      { title: 'បង់ថ្លៃ និងចាប់ផ្តើមរៀន', desc: 'ទទួលបង្កាន់ដៃ និងកាលវិភាគសិក្សា។' }
    ],
    docs: ['ឈ្មោះសិស្ស និងអាយុ', 'លេខទូរស័ព្ទអាណាព្យាបាល']
  },
  hours: [
    { day: 'ច័ន្ទ – សុក្រ (កុមារ)', time: '១៧:០០ – ១៨:០០' },
    { day: 'ច័ន្ទ – សុក្រ (ទូទៅ/HSK)', time: '១៨:០០ – ១៩:០០ ឬ ១៩:៣០' },
    { day: 'សៅរ៍ – អាទិត្យ', time: 'ព្រឹក ឬរសៀល (ថ្នាក់កុមារ)' }
  ],
  faq: [
    { q: 'តើអាចចុះឈ្មោះសិស្សថ្មីនៅពេលណា?', a: 'សូមទាក់ទងយើងតាមទូរស័ព្ទ ឬ Telegram យើងនឹងប្រាប់កាលបរិច្ឆេទ និងកន្លែងទំនេរ។' },
    { q: 'តើមានរៀនសាកល្បងឥតគិតថ្លៃទេ?', a: 'មាន! សិស្សថ្មីអាចរៀនសាកល្បងឥតគិតថ្លៃ ១ សប្តាហ៍។' },
    { q: 'តើអាណាព្យាបាលតាមដានលទ្ធផលសិក្សាកូនបានដោយរបៀបណា?', a: 'យើងធ្វើតេស្តខ្លីៗចុងសប្តាហ៍ ឬចុងខែ ហើយផ្ញើលទ្ធផល ឬវីដេអូសិស្សនិយាយចិនតាម Telegram។' },
    { q: 'តើមានថ្លៃសិក្សាប៉ុន្មាន?', a: 'ថ្លៃសិក្សាខុសគ្នាតាមប្រភេទថ្នាក់ សូមទាក់ទងយើងដើម្បីទទួលព័ត៌មានលម្អិត។' }
  ],
  achievements: [],
  testimonials: [],
  address: 'សូមបំពេញអាសយដ្ឋានសាលា (កែក្នុង Code.gs → SCHOOL.address)',
  phone: '0XX XXX XXX',
  email: '',
  facebook: '',
  mapUrl: ''
};

const SAMPLE_NEWS = [
  { date: '', title: 'ការចុះឈ្មោះសិស្សថ្មី', body: 'សាលាកំពុងទទួលពាក្យចុះឈ្មោះសិស្សថ្មីសម្រាប់ឆ្នាំសិក្សាខាងមុខ។ សូមទាក់ទងការិយាល័យសាលា។' },
  { date: '', title: 'រៀនសាកល្បងឥតគិតថ្លៃ ១ សប្តាហ៍', body: 'សិស្សថ្មីអាចមករៀនសាកល្បងឥតគិតថ្លៃ ១ សប្តាហ៍។ សូមទាក់ទងយើងដើម្បីកក់កន្លែង។' },
  { date: '', title: 'កិច្ចប្រជុំអាណាព្យាបាល', body: 'សាលាសូមអញ្ជើញអាណាព្យាបាលចូលរួមកិច្ចប្រជុំបូកសរុបលទ្ធផលសិក្សា។' }
];
const SAMPLE_EVENTS = [
  { date: '', title: 'ការប្រឡងឆមាស' },
  { date: '', title: 'ថ្ងៃសម្រាកបុណ្យជាតិ' },
  { date: '', title: 'ទិវាកីឡាសាលា' }
];

function doGet(e) {
  const url = ScriptApp.getService().getUrl();
  // API សម្រាប់ GitHub Pages: ?api=site → ទិន្នន័យ JSON
  if (e && e.parameter && e.parameter.api === 'site') {
    return ContentService.createTextOutput(JSON.stringify(getSite()))
      .setMimeType(ContentService.MimeType.JSON);
  }
  if (e && e.parameter && e.parameter.admin) {
    const a = HtmlService.createTemplateFromFile('Admin');
    a.baseUrl = url;
    return a.evaluate().setTitle('គ្រប់គ្រងគេហទំព័រ')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1');
  }
  const t = HtmlService.createTemplateFromFile('Home');
  // ដាក់ទិន្នន័យចូលក្នុងទំព័រផ្ទាល់ ដើម្បីបង្ហាញភ្លាមៗ មិនបាច់រង់ចាំហៅម៉ាស៊ីនមេ
  t.dataJson = JSON.stringify(getSite()).replace(/</g, '\\u003c');
  t.adminUrl = url;
  t.isOwner = isOwner_();
  return t.evaluate()
    .setTitle(SCHOOL.name)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// ទទួលទម្រង់ចុះឈ្មោះពី GitHub Pages (fetch POST)
function doPost(e) {
  let out = { ok: false, error: 'សំណើមិនត្រឹមត្រូវ' };
  try {
    const b = JSON.parse(e.postData.contents);
    if (b && b.action === 'inquiry') out = submitInquiry(b.data || {});
  } catch (err) {}
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

// ទិន្នន័យសាធារណៈ = លំនាំដើមក្នុងកូដ (SCHOOL) + អ្វីដែលអ្នកគ្រប់គ្រងបានកែក្នុងគេហទំព័រ
function getSite() {
  const saved = loadContent_();
  const school = Object.assign({}, SCHOOL);
  Object.keys(saved).forEach(k => { if (k !== 'news' && k !== 'events') school[k] = saved[k]; });
  return {
    school: school,
    news: saved.news || readTab_('News', ['date', 'title', 'body'], SAMPLE_NEWS, 6),
    events: saved.events || readTab_('Events', ['date', 'title'], SAMPLE_EVENTS, 6)
  };
}

/* ===================== ការផ្ទុកទិន្នន័យ (Google Drive) ===================== */
const ALLOWED_KEYS_ = ['name','motto','about','address','phone','email','facebook','mapUrl','mapEmbed','portalUrl',
  'facts','stats','principal','vision','mission','values','programs','facilities','gallery','admission','hours',
  'faq','achievements','testimonials','staff','news','events'];
const URL_KEYS_ = ['facebook','mapUrl','mapEmbed','portalUrl','img','photo'];

function loadContent_() {
  const cache = CacheService.getScriptCache();
  try { const c = cache.get('content'); if (c) return JSON.parse(c); } catch (e) {}
  let obj = {};
  try {
    const id = PropertiesService.getScriptProperties().getProperty('DATA_FILE_ID');
    if (id) obj = JSON.parse(DriveApp.getFileById(id).getBlob().getDataAsString('UTF-8')) || {};
  } catch (e) { obj = {}; }
  try {
    const s = JSON.stringify(obj);
    if (Utilities.newBlob(s).getBytes().length < 95000) cache.put('content', s, 600);
  } catch (e) {}
  return obj;
}

function saveContent_(obj) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const p = PropertiesService.getScriptProperties();
    const json = JSON.stringify(obj);
    if (json.length > 400000) throw new Error('ទិន្នន័យធំពេក');
    let file = null;
    const id = p.getProperty('DATA_FILE_ID');
    if (id) { try { file = DriveApp.getFileById(id); } catch (e) { file = null; } }
    if (file) file.setContent(json);
    else p.setProperty('DATA_FILE_ID', DriveApp.createFile('school-site-data.json', json, MimeType.PLAIN_TEXT).getId());
    CacheService.getScriptCache().remove('content');
  } finally { lock.releaseLock(); }
}

function clean_(v, key, depth) {
  if (depth > 4) return null;
  if (typeof v === 'string') {
    let s = v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, 4000);
    if (URL_KEYS_.indexOf(key) > -1 && s && !/^https:\/\//i.test(s)) s = '';
    return s;
  }
  if (typeof v === 'number') return isFinite(v) ? v : 0;
  if (typeof v === 'boolean') return v;
  if (Array.isArray(v)) return v.slice(0, 100).map(x => clean_(x, key, depth + 1)).filter(x => x !== null);
  if (v && typeof v === 'object') {
    const o = {};
    Object.keys(v).slice(0, 40).forEach(k => {
      if (/^[A-Za-z]{1,20}$/.test(k)) { const c = clean_(v[k], k, depth + 1); if (c !== null) o[k] = c; }
    });
    return o;
  }
  return null;
}

/* ===================== ផ្នែកអ្នកគ្រប់គ្រង ===================== */
// ម្ចាស់គម្រោង (គណនី Google ដែលបង្កើត) ចូលបានដោយស្វ័យប្រវត្តិ · អ្នកផ្សេងប្រើពាក្យសម្ងាត់
function isOwner_() {
  try {
    const a = Session.getActiveUser().getEmail(), b = Session.getEffectiveUser().getEmail();
    return !!a && a === b;
  } catch (e) { return false; }
}
function pwHash_(pw, salt) {
  return Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, salt + '|' + pw, Utilities.Charset.UTF_8));
}
function auth_(pw) {
  if (isOwner_()) return 'owner';
  const p = PropertiesService.getScriptProperties(), cache = CacheService.getScriptCache();
  const fails = +(cache.get('pwfails') || 0);
  if (fails >= 8) throw new Error('ព្យាយាមច្រើនពេក សូមរង់ចាំ ១០ នាទី');
  pw = String(pw || '');
  const isTok = pw.indexOf('tk:') === 0;
  if (isTok) { if (tokenValid_(pw.slice(3))) return 'token'; }
  else {
    const h = p.getProperty('ADMIN_PW_HASH'), s = p.getProperty('ADMIN_PW_SALT');
    if (h && pw && pwHash_(pw, s) === h) return 'password';
  }
  cache.put('pwfails', String(fails + 1), 600);
  throw new Error(isTok ? 'ការចងចាំផុតកំណត់ សូមចូលម្តងទៀត' : 'ពាក្យសម្ងាត់មិនត្រឹមត្រូវ');
}

// "ចងចាំខ្ញុំ" · ផ្តល់ token ចៃដន្យ (មានសុពលភាព ៣០ ថ្ងៃ) ជំនួសការទុកពាក្យសម្ងាត់ក្នុង browser
function tokens_() {
  try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('ADMIN_TOKENS') || '[]'); }
  catch (e) { return []; }
}
function tokenValid_(t) {
  const h = pwHash_(String(t), 'tok'), now = Date.now();
  return tokens_().some(x => x.h === h && x.exp > now);
}
function adminLogin(pw, remember) {
  const who = auth_(pw);
  let token = '';
  if (remember && who !== 'owner') {
    token = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '');
    const now = Date.now();
    const list = tokens_().filter(x => x.exp > now).slice(-9);
    list.push({ h: pwHash_(token, 'tok'), exp: now + 30 * 24 * 3600 * 1000 });
    PropertiesService.getScriptProperties().setProperty('ADMIN_TOKENS', JSON.stringify(list));
  }
  return { token: token };
}
function adminLogout(pw) {
  pw = String(pw || '');
  if (pw.indexOf('tk:') === 0) {
    const h = pwHash_(pw.slice(3), 'tok');
    PropertiesService.getScriptProperties().setProperty('ADMIN_TOKENS', JSON.stringify(tokens_().filter(x => x.h !== h)));
  }
  return { ok: true };
}

function adminStatus() {
  return { owner: isOwner_(), hasPw: !!PropertiesService.getScriptProperties().getProperty('ADMIN_PW_HASH') };
}

function adminLoad(pw) {
  const who = auth_(pw), site = getSite();
  return {
    owner: who === 'owner',
    notifyEmail: PropertiesService.getScriptProperties().getProperty('NOTIFY_EMAIL') || '',
    data: Object.assign({}, site.school, { news: site.news, events: site.events })
  };
}

function adminSave(data, pw) {
  auth_(pw);
  const out = {};
  ALLOWED_KEYS_.forEach(k => { if (data && data[k] !== undefined) { const c = clean_(data[k], k, 0); if (c !== null) out[k] = c; } });
  saveContent_(out);
  return { ok: true };
}

function adminReset(pw) {
  auth_(pw);
  saveContent_({});
  return { ok: true };
}

function adminSetSecurity(opts, pw) {
  const who = auth_(pw), p = PropertiesService.getScriptProperties();
  if (opts.notifyEmail !== undefined) {
    const m = String(opts.notifyEmail || '').trim();
    if (m && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)) throw new Error('អ៊ីមែលមិនត្រឹមត្រូវ');
    if (m) p.setProperty('NOTIFY_EMAIL', m); else p.deleteProperty('NOTIFY_EMAIL');
  }
  if (opts.password) {
    if (who !== 'owner') throw new Error('មានតែម្ចាស់គម្រោងប៉ុណ្ណោះដែលប្តូរពាក្យសម្ងាត់បាន');
    if (String(opts.password).length < 6) throw new Error('ពាក្យសម្ងាត់ត្រូវមានយ៉ាងតិច ៦ តួ');
    const salt = Utilities.getUuid();
    p.setProperty('ADMIN_PW_SALT', salt);
    p.setProperty('ADMIN_PW_HASH', pwHash_(String(opts.password), salt));
    p.deleteProperty('ADMIN_TOKENS');
  }
  return { ok: true };
}

// ផ្ទុករូបភាពទៅ Google Drive (ថតឈ្មោះ "School Website Images") រួចត្រឡប់តំណសាធារណៈ
function adminUploadImage(dataUrl, pw) {
  auth_(pw);
  const m = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+\/=]+)$/.exec(String(dataUrl || ''));
  if (!m) throw new Error('ទម្រង់រូបភាពមិនត្រឹមត្រូវ');
  const bytes = Utilities.base64Decode(m[2]);
  if (bytes.length > 4 * 1024 * 1024) throw new Error('រូបភាពធំពេក (អតិបរមា ៤MB)');
  const ext = m[1] === 'image/png' ? 'png' : m[1] === 'image/webp' ? 'webp' : 'jpg';
  const blob = Utilities.newBlob(bytes, m[1], 'school-' + Date.now() + '.' + ext);
  const it = DriveApp.getFoldersByName('School Website Images');
  const folder = it.hasNext() ? it.next() : DriveApp.createFolder('School Website Images');
  const file = folder.createFile(blob);
  try { file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); }
  catch (e) { throw new Error('មិនអាចចែករំលែករូបជាសាធារណៈបាន (ប្រហែលគណនី Workspace ហាម)'); }
  return 'https://lh3.googleusercontent.com/d/' + file.getId() + '=w1400';
}

// ជម្រើសបម្រុង៖ បើចូលជាម្ចាស់មិនបាន គ្រាន់តែ Run function នេះម្តង (មិនចាំបាច់កែអ្វីទាំងអស់)
// ប្រព័ន្ធនឹងបង្កើតពាក្យសម្ងាត់ឱ្យ ហើយបង្ហាញក្នុង Execution log (ជួរ Info)
// បើចង់ប្រើពាក្យសម្ងាត់ផ្ទាល់ខ្លួន ដាក់វាក្នុង NEW_PASSWORD (យ៉ាងតិច ៦ តួ) មុន Run
function setAdminPasswordFromEditor() {
  const NEW_PASSWORD = ''; // ដាក់ពាក្យសម្ងាត់ (យ៉ាងតិច ៦ តួ) ក្នុង Apps Script editor តែប៉ុណ្ណោះ កុំ commit ទៅ GitHub
  const pw = NEW_PASSWORD.length >= 6 ? NEW_PASSWORD : 'Sch-' + Utilities.getUuid().replace(/-/g, '').slice(0, 8);
  const p = PropertiesService.getScriptProperties(), salt = Utilities.getUuid();
  p.setProperty('ADMIN_PW_SALT', salt);
  p.setProperty('ADMIN_PW_HASH', pwHash_(pw, salt));
  p.deleteProperty('ADMIN_TOKENS');
  Logger.log('ពាក្យសម្ងាត់អ្នកគ្រប់គ្រង៖ ' + pw);
}

// Sheet (ជាជម្រើស): ជួរទី១ជាក្បាលតារាង  (News: date | title | body)  (Events: date | title)
function readTab_(name, keys, fallback, limit) {
  try {
    if (!SHEET_ID) return fallback;
    const sh = SpreadsheetApp.openById(SHEET_ID).getSheetByName(name);
    if (!sh || sh.getLastRow() < 2) return fallback;
    const tz = Session.getScriptTimeZone();
    const rows = sh.getRange(2, 1, sh.getLastRow() - 1, keys.length).getValues()
      .filter(r => r[1])
      .map(r => {
        const o = {};
        keys.forEach((k, i) => {
          const v = r[i];
          o[k] = v instanceof Date ? Utilities.formatDate(v, tz, 'yyyy-MM-dd') : String(v);
        });
        return o;
      });
    rows.sort((a, b) => (b.date > a.date ? 1 : -1));
    return rows.slice(0, limit);
  } catch (e) {
    return fallback;
  }
}

// ទទួលទម្រង់ចុះឈ្មោះ/សួរព័ត៌មានពីគេហទំព័រ
function submitInquiry(f) {
  if (f.website) return { ok: true }; // honeypot ការពារ spam
  const clean = (v, n) => {
    let s = String(v || '').replace(/[\u0000-\u001f]+/g, ' ').trim().slice(0, n);
    return /^[=+\-@]/.test(s) ? "'" + s : s; // ការពារ formula injection ក្នុង Sheet
  };
  const name = clean(f.name, 80), phone = clean(f.phone, 30), level = clean(f.level, 80), msg = clean(f.msg, 800);
  if (!name || phone.replace(/[^0-9\u17E0-\u17E9]/g, '').length < 6) return { ok: false, error: 'សូមបំពេញឈ្មោះ និងលេខទូរស័ព្ទ' };

  const cache = CacheService.getScriptCache(), key = 'inq_' + phone;
  if (cache.get(key)) return { ok: false, error: 'អ្នកទើបតែផ្ញើរួច សូមរង់ចាំបន្តិច' };
  cache.put(key, '1', 60);

  let saved = false;
  try {
    if (SHEET_ID) {
      const ss = SpreadsheetApp.openById(SHEET_ID);
      const sh = ss.getSheetByName('Inquiries') || ss.insertSheet('Inquiries');
      if (sh.getLastRow() === 0) sh.appendRow(['ពេលវេលា', 'ឈ្មោះ', 'ទូរស័ព្ទ', 'កម្រិត', 'សារ']);
      sh.appendRow([new Date(), name, phone, level, msg]);
      saved = true;
    }
  } catch (e) {}
  try {
    const to = PropertiesService.getScriptProperties().getProperty('NOTIFY_EMAIL') || NOTIFY_EMAIL || Session.getEffectiveUser().getEmail();
    MailApp.sendEmail(to, 'សារថ្មីពីគេហទំព័រសាលា: ' + name,
      'ឈ្មោះ: ' + name + '\nទូរស័ព្ទ: ' + phone + '\nកម្រិត: ' + level + '\nសារ: ' + msg);
    saved = true;
  } catch (e) {}
  return saved ? { ok: true } : { ok: false, error: 'ផ្ញើមិនបាន សូមទូរស័ព្ទមកសាលាផ្ទាល់' };
}