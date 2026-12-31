{
const $ = s => document.querySelector(s), panel = $('#panel'), desk = $('#desk'), tools = $('#tools'), bar = $('#bar');
const KEY = 'arabex-cv-1', UIKEY = 'arabex-cv-help';
const ACCENTS = [['#0f4fc4', 'Blue', 'നീല'], ['#17294d', 'Navy', 'കടും നീല'], ['#0b6350', 'Green', 'പച്ച'], ['#86203f', 'Maroon', 'മെറൂൺ'], ['#8a4b12', 'Copper', 'ചെമ്പ്']];
const NAMES_D = { strip: ['Gulf strip', 'ഗൾഫ് സ്ട്രിപ്പ്'], side: ['Side panel', 'സൈഡ് പാനൽ'], classic: ['Classic', 'ക്ലാസിക്'], plain: ['Plain', 'പ്ലെയിൻ'] };
let ui = 'en', step = 'you', lang = 'en', seeing = false, busy = false, clearing = false;
const t = (en, ml) => ui === 'ml' ? ml : en;
const B = (en = '', ar = '') => ({ en, ar });

const blank = purpose => ({ v: 1, purpose, both: true, design: purpose === 'study' ? 'classic' : 'strip', accent: purpose === 'study' ? '#17294d' : '#0f4fc4', gender: 'm', name: B(), title: B(), phone: '', email: '', location: B(), nation: B(), visa: '', notice: '', licences: [], level: '', field: B(), juz: '', dob: '', marital: '', summary: B(), exp: [], edu: [], cert: [], skills: [], langs: [], refs: [], photo: '', photoOn: true });
const newExp = () => ({ title: B(), company: B(), place: B(), m1: '', y1: '', m2: '', y2: '', now: false, lines: [] });
const newOf = { exp: newExp, edu: () => ({ title: B(), place: B(), grade: B(), year: '', now: false }), cert: () => ({ title: B(), place: B(), year: '' }), refs: () => ({ name: B(), role: B(), contact: '' }), langs: () => ({ name: B(), level: '' }) };
const jl = (id, i, n = '') => { const l = JOBS.find(j => j.id === id).lines[i]; return { en: l[0], ar: l[1], num: l[0].includes('#'), n }; };
const sk = s => B(s, arabicFor(s));
const SAMPLE = {
  ...blank('job'), name: B('Muhammed Rashid', 'محمد راشد'), title: B('Accountant', 'محاسب'), phone: '+971 50 555 0123', email: 'rashid@example.com', location: B('Dubai, UAE', 'دبي، الإمارات العربية المتحدة'), nation: B('Indian', 'هندي'), visa: 'transferable', notice: 'm1', licences: ['uae', 'ind'],
  summary: B('Accountant with 5 years of experience, including 3 years in the Gulf. Main skills: Tally, Microsoft Excel and VAT returns. Can join in 1 month.', 'محاسب بخبرة 5 سنوات، منها 3 سنوات في دول الخليج. المهارات الأساسية: برنامج تالي (Tally)، مايكروسوفت إكسل، إقرارات ضريبة القيمة المضافة. الالتحاق بالعمل: خلال شهر.'),
  exp: [
    { title: B('Accountant', 'محاسب'), company: B('Example Trading LLC', 'شركة المثال للتجارة'), place: B('Dubai, UAE', 'دبي، الإمارات العربية المتحدة'), m1: '1', y1: '2024', m2: '', y2: '', now: true, lines: [jl('accountant', 2), jl('accountant', 3, '45'), jl('accountant', 1), jl('accountant', 4)] },
    { title: B('Junior Accountant', 'محاسب مبتدئ'), company: B('Sample Stores', 'متاجر النموذج'), place: B('Kannur, India', 'كانور، الهند'), m1: '6', y1: '2021', m2: '11', y2: '2023', now: false, lines: [jl('accountant', 0), jl('store', 3)] }],
  edu: [{ title: B('Bachelor of Commerce', 'بكالوريوس تجارة'), place: B('Kannur University', 'جامعة كانور'), grade: B('First Class', 'جيد جدًا'), year: '2021', now: false }, { title: B('Plus Two, Commerce', 'الثانوية العامة، القسم التجاري'), place: B('Kannur, India', 'كانور، الهند'), grade: B(), year: '2018', now: false }],
  skills: ['Tally', 'Microsoft Excel', 'VAT returns', 'Bank reconciliation', 'Payroll', 'Teamwork'].map(sk),
  langs: [['English', 'fluent'], ['Malayalam', 'native'], ['Hindi', 'good'], ['Arabic', 'basic']].map(([n, level]) => ({ name: sk(n), level })),
};

let d = null;                       // the person's own details; null until they start
const shown = () => d || SAMPLE;
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); return true; } catch { return false; } }, del(k) { try { localStorage.removeItem(k); } catch {} } };

// Accepts only the fields this page knows, so an old or damaged file cannot break it.
function clean(x) {
  if (!x || typeof x !== 'object' || x.v !== 1) return null;
  const str = (v, n = 2000) => typeof v === 'string' || typeof v === 'number' ? String(v).slice(0, n) : '';
  const bi = v => { v = v && typeof v === 'object' ? v : {}; const o = B(str(v.en), str(v.ar)); if (v.m) o.m = true; if (v.num) { o.num = true; o.n = str(v.n, 8); } return o; };
  const arr = v => Array.isArray(v) ? v.slice(0, 40) : [], o = blank(x.purpose === 'study' ? 'study' : 'job'), k = (g, v) => PICK[g][v] ? v : '';
  for (const p of ['name', 'title', 'location', 'nation', 'field', 'summary']) o[p] = bi(x[p]);
  for (const p of ['phone', 'email', 'juz']) o[p] = str(x[p], 200);
  o.dob = /^\d{4}-\d\d-\d\d$/.test(x.dob) ? x.dob : '';
  o.both = x.both !== false; o.gender = x.gender === 'f' ? 'f' : 'm'; o.photoOn = x.photoOn !== false;
  if (DESIGNS[x.design]) o.design = x.design;
  if (ACCENTS.some(a => a[0] === x.accent)) o.accent = x.accent;
  o.visa = k('visa', x.visa); o.notice = k('notice', x.notice); o.level = k('level', x.level); o.marital = k('marital', x.marital);
  o.licences = arr(x.licences).filter(l => PICK.licence[l]);
  o.photo = /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(x.photo) ? x.photo : '';
  o.exp = arr(x.exp).map(e => ({ title: bi(e.title), company: bi(e.company), place: bi(e.place), m1: str(e.m1, 2), y1: str(e.y1, 4), m2: str(e.m2, 2), y2: str(e.y2, 4), now: !!e.now, lines: arr(e.lines).map(bi) }));
  o.edu = arr(x.edu).map(e => ({ title: bi(e.title), place: bi(e.place), grade: bi(e.grade), year: str(e.year, 4), now: !!e.now }));
  o.cert = arr(x.cert).map(e => ({ title: bi(e.title), place: bi(e.place), year: str(e.year, 4) }));
  o.refs = arr(x.refs).map(e => ({ name: bi(e.name), role: bi(e.role), contact: str(e.contact, 200) }));
  o.skills = arr(x.skills).map(bi); o.langs = arr(x.langs).map(e => ({ name: bi(e.name), level: k('fluency', e.level) }));
  return o;
}

let warned = false;
function save() {
  if (!d || d.example) return;
  if (!store.set(KEY, JSON.stringify(d)) && !warned) { warned = true; toast(t('This browser is not saving your details. Finish and download before you close the page.', 'ഈ ബ്രൗസറിൽ വിവരങ്ങൾ സേവ് ആകുന്നില്ല. പേജ് അടയ്ക്കുന്നതിന് മുമ്പ് ഡൗൺലോഡ് ചെയ്യുക.')); }
}
const get = p => p.split('.').reduce((o, k) => o && o[k], d);
const put = (p, v) => { const k = p.split('.'), last = k.pop(); k.reduce((o, x) => o[x], d)[last] = v; };
const id = p => 'f-' + p.replace(/\./g, '-');

let toastTimer;
function toast(msg, undo) {
  const el = $('#toast'); el.textContent = msg;
  if (undo) { const b = document.createElement('button'); b.type = 'button'; b.textContent = t('Undo', 'തിരിച്ചെടുക്കുക'); b.onclick = () => { undo(); el.classList.remove('on'); }; el.append(b); }
  el.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('on'), undo ? 7000 : 4500);
}
function undoable(msg, fn) { const before = JSON.stringify(d); fn(); save(); draw(); toast(msg, () => { d = JSON.parse(before); save(); draw(); }); }

/* ---------- Form pieces ---------- */
const lab = (p, l) => `<label for="${id(p)}">${l}</label>`, small = h => h ? `<small>${h}</small>` : '';
const one = (p, l, o = {}) => `<div class="f">${lab(p, l)}<input id="${id(p)}" data-p="${p}" value="${esc(get(p))}" type="${o.type || 'text'}" ${o.attr || ''}>${small(o.help)}</div>`;
const needAr = v => (v.en || '').trim() && !(v.ar || '').trim();
const arTag = v => needAr(v) ? t('Needs Arabic', 'അറബി വേണം') : t('Arabic', 'അറബി');
function arBox(p, kind, area) {
  if (!d.both) return '';
  const v = get(p), tag = area ? 'textarea' : 'input';
  return `<div class="ar ${needAr(v) ? 'need' : ''}"><${tag} id="${id(p)}-ar" data-ar="${p}" data-kind="${kind || ''}" lang="ar" dir="rtl" aria-label="${esc(t('Arabic for the field above', 'മുകളിലെ വിവരം അറബിയിൽ'))}" ${area ? `>${esc(v.ar)}</textarea>` : `value="${esc(v.ar)}">`}<span>${arTag(v)}</span></div>`;
}
function two(p, l, o = {}) {
  const v = get(p), at = `id="${id(p)}" data-en="${p}" data-kind="${o.kind || ''}" ${o.attr || ''}`;
  return `<div class="f">${l ? lab(p, l) : ''}${o.area ? `<textarea ${at}>${esc(v.en)}</textarea>` : `<input ${at} value="${esc(v.en)}" ${o.list ? `list="l-${o.list}"` : ''} autocomplete="${o.auto || 'off'}">`}${arBox(p, o.kind, o.area)}${small(o.help)}</div>`;
}
const sel = (p, l, g, help) => `<div class="f">${lab(p, l)}<select id="${id(p)}" data-p="${p}"><option value="">${t('Choose', 'തിരഞ്ഞെടുക്കുക')}</option>${Object.entries(PICK[g]).map(([k, x]) => `<option value="${k}" ${get(p) === k ? 'selected' : ''}>${ui === 'ml' ? `${x[0]} (${x[3]})` : x[0]}</option>`).join('')}</select>${small(help)}</div>`;
const tick = (p, l) => `<label class="tick"><input type="checkbox" id="${id(p)}" data-p="${p}" ${get(p) ? 'checked' : ''}>${l}</label>`;
const act = (a, l, c = 'btn alt', x = '') => `<button type="button" class="${c}" data-a="${a}" ${x}>${l}</button>`;
const lists = () => Object.entries(LISTS).map(([k, v]) => `<datalist id="l-${k}">${v.map(x => `<option value="${esc(x)}">`).join('')}</datalist>`).join('');
function when(p, m, y, l) {
  const months = MONTHS[0].map((n, i) => `<option value="${i + 1}" ${+get(`${p}.${m}`) === i + 1 ? 'selected' : ''}>${n}</option>`).join('');
  return `<fieldset class="f"><legend class="lab">${l}</legend><div class="when"><select id="${id(p + '.' + m)}" data-p="${p}.${m}" aria-label="${l}, ${t('month', 'മാസം')}"><option value="">${t('Month', 'മാസം')}</option>${months}</select><input id="${id(p + '.' + y)}" data-p="${p}.${y}" value="${esc(get(`${p}.${y}`))}" inputmode="numeric" maxlength="4" placeholder="${t('Year', 'വർഷം')}" aria-label="${l}, ${t('year', 'വർഷം')}"></div></fieldset>`;
}
const itemTop = (k, i, title) => `<header><h3>${title}</h3><div class="row">${i ? act('up', t('Move up', 'മുകളിലേക്ക്'), 'sm', `data-k="${k}" data-i="${i}"`) : ''}${act('del', t('Remove', 'ഒഴിവാക്കുക'), 'sm', `data-k="${k}" data-i="${i}"`)}</div></header>`;

const STEPS = () => [['you', t('You', 'നിങ്ങൾ')], ['details', t('Details', 'വിവരങ്ങൾ')], ['work', t('Work', 'ജോലി')], ['study', t('Study', 'പഠനം')], ['skills', t('Skills', 'കഴിവുകൾ')], ['check', t('Check', 'പരിശോധന')]];
const study = () => d.purpose === 'study';

const VIEWS = {
  you: () => `<h2>${t('Who is this CV for?', 'ഈ CV ആരുടേതാണ്?')}</h2><p class="lead">${t('Write your name exactly as it is on your passport.', 'പാസ്‌പോർട്ടിലുള്ളതുപോലെ തന്നെ പേര് എഴുതുക.')}</p>
    <div class="f"><span class="lab">${t('I need it for', 'ഇത് എന്തിനാണ്')}</span><div class="seg">${[['job', t('A job', 'ജോലിക്ക്')], ['study', t('A scholarship', 'സ്കോളർഷിപ്പിന്')]].map(([k, l]) => `<button type="button" id="p-${k}" data-a="purpose" data-v="${k}" aria-pressed="${d.purpose === k}">${l}</button>`).join('')}</div></div>
    ${tick('both', t('Make an Arabic CV too', 'അറബി CV-യും ഉണ്ടാക്കുക'))}
    ${d.both ? `<div class="f"><span class="lab">${t('Arabic wording', 'അറബി രൂപം')}</span><div class="seg">${[['m', t('For a man', 'പുരുഷൻ')], ['f', t('For a woman', 'സ്ത്രീ')]].map(([k, l]) => `<button type="button" id="g-${k}" data-a="gender" data-v="${k}" aria-pressed="${d.gender === k}">${l}</button>`).join('')}</div>${small(t('Arabic job titles change with this. We fill in Arabic for common words; an orange box means you need to add it.', 'അറബിയിൽ ജോലിപ്പേര് ഇതനുസരിച്ച് മാറും. സാധാരണ വാക്കുകളുടെ അറബി ഞങ്ങൾ ചേർക്കും. ഓറഞ്ച് കളം കണ്ടാൽ അറബി നിങ്ങൾ ചേർക്കണം.'))}</div>` : ''}
    ${two('name', t('Full name', 'മുഴുവൻ പേര്'), { kind: 'name', auto: 'name', help: d.both ? t('Check the Arabic spelling against your visa or iqama.', 'അറബി പേര് വിസയിലോ ഇഖാമയിലോ ഉള്ളതുമായി ഒത്തുനോക്കുക.') : '' })}
    ${two('title', study() ? t('What you are now', 'ഇപ്പോൾ നിങ്ങൾ ആരാണ്') : t('Job you want', 'നിങ്ങൾക്ക് വേണ്ട ജോലി'), { kind: 'job', list: 'jobs', help: study() ? t('For example: BA Arabic graduate', 'ഉദാഹരണം: BA Arabic graduate') : t('Pick from the list to get ready-made lines later.', 'ലിസ്റ്റിൽ നിന്ന് തിരഞ്ഞെടുത്താൽ റെഡിമെയ്ഡ് വാചകങ്ങൾ കിട്ടും.') })}
    <div class="two keep1">${one('phone', t('Phone with country code', 'ഫോൺ, രാജ്യ കോഡ് സഹിതം'), { type: 'tel', attr: 'autocomplete="tel" placeholder="+91"' })}${one('email', t('Email', 'ഇമെയിൽ'), { type: 'email', attr: 'autocomplete="email"' })}</div>
    ${two('location', t('Where you live now', 'ഇപ്പോൾ താമസിക്കുന്ന സ്ഥലം'), { list: 'places', help: t('City and country are enough. Leave out the full address.', 'നഗരവും രാജ്യവും മതി. മുഴുവൻ വിലാസം വേണ്ട.') })}
    <div class="photo">${d.photo ? `<img src="${esc(d.photo)}" alt="${t('Your photo', 'നിങ്ങളുടെ ഫോട്ടോ')}">` : '<div class="ph"></div>'}<div class="grow"><label class="lab" for="photo">${t('Photo (optional)', 'ഫോട്ടോ (നിർബന്ധമില്ല)')}</label><input type="file" id="photo" accept="image/*">${small(t('A plain passport-style photo.', 'പാസ്‌പോർട്ട് രീതിയിലുള്ള ഫോട്ടോ.'))}</div></div>
    ${raw ? `<div class="two"><label class="f"><span class="lab">${t('Zoom', 'വലുപ്പം')}</span><input type="range" id="pz" min="1" max="2.5" step=".05" value="${raw.z}"></label><label class="f"><span class="lab">${t('Up and down', 'മുകളിലേക്കും താഴേക്കും')}</span><input type="range" id="py" min="0" max="1" step=".02" value="${raw.y}"></label></div>` : ''}
    ${d.photo ? `<div class="row">${tick('photoOn', t('Show photo on the CV', 'CV-യിൽ ഫോട്ടോ കാണിക്കുക'))}${act('nophoto', t('Delete photo', 'ഫോട്ടോ നീക്കുക'), 'link')}</div>` : ''}`,

  details: () => study() ? `<h2>${t('What the university looks for', 'യൂണിവേഴ്സിറ്റി നോക്കുന്നത്')}</h2><p class="lead">${t('These go at the top of your CV.', 'ഇവ CV-യുടെ മുകളിൽ വരും.')}</p>
    ${two('nation', t('Nationality', 'പൗരത്വം'), { kind: 'nation', list: 'nations' })}
    ${sel('level', t('Applying for', 'അപേക്ഷിക്കുന്ന കോഴ്സ്'), 'level')}
    ${two('field', t('Field of study', 'പഠന വിഷയം'), { list: 'fields' })}
    <div class="two">${one('dob', t('Date of birth', 'ജനനത്തീയതി'), { type: 'date' })}${one('juz', t('Quran memorised (juz)', 'മനഃപാഠമാക്കിയ ഖുർആൻ (ജുസ്അ്)'), { attr: 'inputmode="numeric" maxlength="2"' })}</div>
    ${small(t('Saudi public universities set age limits, so date of birth helps here.', 'സൗദി പൊതു സർവകലാശാലകൾക്ക് പ്രായപരിധി ഉള്ളതിനാൽ ജനനത്തീയതി ഉപകരിക്കും.'))}
    <br>${sel('marital', t('Marital status (optional)', 'വൈവാഹിക നില (നിർബന്ധമില്ല)'), 'marital')}`
  : `<h2>${t('What Gulf recruiters look for first', 'ഗൾഫിലെ റിക്രൂട്ടർ ആദ്യം നോക്കുന്നത്')}</h2><p class="lead">${t('These go in the strip at the top, so nobody has to call and ask.', 'ഇവ മുകളിലെ സ്ട്രിപ്പിൽ വരും. വിളിച്ച് ചോദിക്കേണ്ടി വരില്ല.')}</p>
    ${two('nation', t('Nationality', 'പൗരത്വം'), { kind: 'nation', list: 'nations' })}
    ${sel('visa', t('Visa status', 'വിസ നില'), 'visa', t('If you are outside the Gulf, choose “Needs employment visa” or leave it empty.', 'ഗൾഫിന് പുറത്താണെങ്കിൽ “Needs employment visa” തിരഞ്ഞെടുക്കുക, അല്ലെങ്കിൽ ഒഴിച്ചിടുക.'))}
    ${sel('notice', t('When you can join', 'എപ്പോൾ ജോയിൻ ചെയ്യാം'), 'notice')}
    <div class="f"><span class="lab">${t('Driving licence', 'ഡ്രൈവിങ് ലൈസൻസ്')}</span><div class="chips">${Object.entries(PICK.licence).map(([k, x]) => `<button type="button" class="chip" id="lic-${k}" data-a="lic" data-v="${k}" aria-pressed="${d.licences.includes(k)}">${x[ui === 'ml' ? 3 : 0]}</button>`).join('')}</div></div>
    <div class="two keep1">${one('dob', t('Date of birth (optional)', 'ജനനത്തീയതി (നിർബന്ധമില്ല)'), { type: 'date' })}${sel('marital', t('Marital status (optional)', 'വൈവാഹിക നില (നിർബന്ധമില്ല)'), 'marital')}</div>
    ${small(t('Fill in these two only if the job advert asks for them.', 'പരസ്യത്തിൽ ചോദിച്ചിട്ടുണ്ടെങ്കിൽ മാത്രം ഇവ രണ്ടും പൂരിപ്പിക്കുക.'))}`,

  work: () => `<h2>${t('Where have you worked?', 'എവിടെയെല്ലാം ജോലി ചെയ്തു?')}</h2><p class="lead">${t('Start with your latest job. No work yet? Go on to Study.', 'ഏറ്റവും പുതിയ ജോലി ആദ്യം. ജോലി ചെയ്തിട്ടില്ലെങ്കിൽ പഠനത്തിലേക്ക് പോകുക.')}</p>
    ${d.exp.map((e, i) => `<section class="item">${itemTop('exp', i, esc(e.title.en) || t('Job', 'ജോലി') + ' ' + (i + 1))}
      ${two(`exp.${i}.title`, t('Job title', 'ജോലിപ്പേര്'), { kind: 'job', list: 'jobs' })}${two(`exp.${i}.company`, t('Company', 'കമ്പനി'))}${two(`exp.${i}.place`, t('City and country', 'നഗരവും രാജ്യവും'), { list: 'places' })}
      <div class="two">${when(`exp.${i}`, 'm1', 'y1', t('From', 'മുതൽ'))}${e.now ? `<div class="f"><span class="lab">${t('To', 'വരെ')}</span><p style="padding:10px 0">${t('Present', 'ഇപ്പോഴും')}</p></div>` : when(`exp.${i}`, 'm2', 'y2', t('To', 'വരെ'))}</div>
      ${tick(`exp.${i}.now`, t('I still work here', 'ഇപ്പോഴും ഇവിടെ ജോലി ചെയ്യുന്നു'))}
      <span class="lab">${t('What you did', 'ചെയ്ത ജോലികൾ')}</span>
      <ul class="lines">${e.lines.map((l, n) => { const p = `exp.${i}.lines.${n}`; return `<li><div class="top"><div style="flex:1">${two(p, '', { area: true, attr: `aria-label="${t('Work line', 'ജോലി വിവരം')} ${n + 1}"` }).replace('class="f"', '')}</div>${act('delline', t('Remove', 'നീക്കുക'), 'sm', `data-i="${i}" data-n="${n}"`)}</div>${l.num ? `<div class="num ${l.n ? '' : 'need'}"><label for="${id(p + '.n')}">${t('Your number for #', '#-ന് പകരം നിങ്ങളുടെ എണ്ണം')}</label><input id="${id(p + '.n')}" data-p="${p}.n" inputmode="numeric" maxlength="6" value="${esc(l.n)}"></div>` : ''}</li>`; }).join('')}</ul>
      <div data-ideas="${i}">${ideas(e, i)}</div>
      ${act('addline', t('Write my own line', 'സ്വന്തമായി എഴുതുക'), 'link', `data-i="${i}"`)}</section>`).join('')}
    ${act('add', d.exp.length ? t('Add another job', 'മറ്റൊരു ജോലി ചേർക്കുക') : t('Add a job', 'ജോലി ചേർക്കുക'), 'btn alt', 'data-k="exp"')}`,

  study: () => `<h2>${t('What have you studied?', 'എന്തെല്ലാം പഠിച്ചു?')}</h2><p class="lead">${t('Highest or latest first.', 'ഉയർന്നതോ ഏറ്റവും പുതിയതോ ആദ്യം.')}</p>
    ${d.edu.map((e, i) => `<section class="item">${itemTop('edu', i, esc(e.title.en) || t('Course', 'കോഴ്സ്') + ' ' + (i + 1))}${two(`edu.${i}.title`, t('Degree or class', 'ഡിഗ്രി അല്ലെങ്കിൽ ക്ലാസ്'), { list: 'degrees' })}${two(`edu.${i}.place`, t('College, school or university', 'കോളേജ്, സ്കൂൾ, യൂണിവേഴ്സിറ്റി'))}${two(`edu.${i}.grade`, t('Marks or grade (optional)', 'മാർക്ക് അല്ലെങ്കിൽ ഗ്രേഡ് (നിർബന്ധമില്ല)'))}${tick(`edu.${i}.now`, t('I am still studying', 'ഇപ്പോഴും പഠിക്കുന്നു'))}${e.now ? '' : one(`edu.${i}.year`, t('Year finished', 'പൂർത്തിയാക്കിയ വർഷം'), { attr: 'inputmode="numeric" maxlength="4"' })}</section>`).join('')}
    ${act('add', t('Add a course', 'കോഴ്സ് ചേർക്കുക'), 'btn alt', 'data-k="edu"')}
    <h3 style="margin-top:32px">${t('Certificates and training', 'സർട്ടിഫിക്കറ്റുകളും പരിശീലനവും')}</h3><p class="lead">${study() ? t('Arabic courses, tajweed, ijazah, competitions, IELTS.', 'അറബി കോഴ്സ്, തജ്‌വീദ്, ഇജാസ, മത്സരങ്ങൾ, IELTS.') : t('Safety cards, trade tests, computer courses, licences to practise.', 'സേഫ്റ്റി കാർഡ്, ട്രേഡ് ടെസ്റ്റ്, കമ്പ്യൂട്ടർ കോഴ്സ്, പ്രൊഫഷണൽ ലൈസൻസ്.')}</p>
    ${d.cert.map((e, i) => `<section class="item">${itemTop('cert', i, esc(e.title.en) || t('Certificate', 'സർട്ടിഫിക്കറ്റ്') + ' ' + (i + 1))}${two(`cert.${i}.title`, t('Name of certificate', 'സർട്ടിഫിക്കറ്റിന്റെ പേര്'))}${two(`cert.${i}.place`, t('Given by', 'നൽകിയ സ്ഥാപനം'))}${one(`cert.${i}.year`, t('Year', 'വർഷം'), { attr: 'inputmode="numeric" maxlength="4"' })}</section>`).join('')}
    ${act('add', t('Add a certificate', 'സർട്ടിഫിക്കറ്റ് ചേർക്കുക'), 'btn alt', 'data-k="cert"')}`,

  skills: () => { const have = new Set(d.skills.map(s => s.en.toLowerCase())), sug = [...new Set([...jobsOf().flatMap(j => j.skills), ...(study() ? ['Arabic language', 'Research', 'Writing', 'Public speaking', 'Volunteering', 'Time management'] : ['Microsoft Office', 'Communication', 'Teamwork', 'Problem solving', 'Time management'])])].filter(s => !have.has(s.toLowerCase()));
    return `<h2>${t('What are you good at?', 'എന്തിലാണ് മികവ്?')}</h2><p class="lead">${t('Tap the ones that are true. Six to ten is plenty.', 'ശരിയായവ മാത്രം തൊടുക. ആറ് മുതൽ പത്ത് വരെ മതി.')}</p>
    <div class="chips">${sug.map(s => `<button type="button" class="chip" data-a="skill" data-v="${esc(s)}">${esc(s)}</button>`).join('')}</div>
    <ul class="lines">${d.skills.map((s, i) => `<li><div class="top"><div style="flex:1">${two(`skills.${i}`, '', { list: 'skills', attr: `aria-label="${t('Skill', 'കഴിവ്')} ${i + 1}"` }).replace('class="f"', '')}</div>${act('del', t('Remove', 'നീക്കുക'), 'sm', `data-k="skills" data-i="${i}"`)}</div></li>`).join('')}</ul>
    ${act('addskill', t('Write my own skill', 'സ്വന്തമായി എഴുതുക'), 'link')}
    <h3 style="margin:28px 0 10px">${t('Languages', 'ഭാഷകൾ')}</h3>
    ${d.langs.map((l, i) => `<section class="item">${itemTop('langs', i, esc(l.name.en) || t('Language', 'ഭാഷ') + ' ' + (i + 1))}${two(`langs.${i}.name`, t('Language', 'ഭാഷ'), { list: 'langs' })}${sel(`langs.${i}.level`, t('How well', 'എത്ര നന്നായി'), 'fluency')}</section>`).join('')}
    <div class="chips" style="margin-top:12px">${['English', 'Arabic', 'Malayalam', 'Hindi', 'Urdu', 'Tamil'].filter(x => !d.langs.some(l => l.name.en === x)).map(x => `<button type="button" class="chip" data-a="lang" data-v="${x}">${x}</button>`).join('')}${act('add', t('Other language', 'മറ്റൊരു ഭാഷ'), 'chip', 'data-k="langs"')}</div>
    <h3 style="margin:28px 0 6px">${study() ? t('People who recommend you', 'ശുപാർശ ചെയ്യുന്നവർ') : t('References (optional)', 'റഫറൻസ് (നിർബന്ധമില്ല)')}</h3><p class="lead">${t('Ask them before you add their number.', 'നമ്പർ ചേർക്കുന്നതിന് മുമ്പ് അവരോട് ചോദിക്കുക.')}</p>
    ${d.refs.map((r, i) => `<section class="item">${itemTop('refs', i, esc(r.name.en) || t('Person', 'വ്യക്തി') + ' ' + (i + 1))}${two(`refs.${i}.name`, t('Name', 'പേര്'), { kind: 'name' })}${two(`refs.${i}.role`, t('Position and place', 'പദവിയും സ്ഥാപനവും'))}${one(`refs.${i}.contact`, t('Phone or email', 'ഫോൺ അല്ലെങ്കിൽ ഇമെയിൽ'))}</section>`).join('')}
    ${act('add', t('Add a person', 'വ്യക്തിയെ ചേർക്കുക'), 'btn alt', 'data-k="refs"')}`; },

  check: () => { return `<h2>${t('Check, then download', 'പരിശോധിച്ച് ഡൗൺലോഡ് ചെയ്യുക')}</h2><p class="lead">${t('First, a short profile at the top of your CV.', 'ആദ്യം, CV-യുടെ മുകളിൽ ഒരു ചെറിയ പരിചയക്കുറിപ്പ്.')}</p>
    ${two('summary', t('Profile', 'പരിചയക്കുറിപ്പ്'), { area: true })}
    ${act('write', t('Write it from my details', 'എന്റെ വിവരങ്ങളിൽ നിന്ന് എഴുതുക'))}
    <h3 style="margin:30px 0 6px">${t('Before you send it', 'അയക്കുന്നതിന് മുമ്പ്')}</h3>
    <div id="checks">${checkList()}</div>
    <div class="dl">${act('pdf', t('Download English CV', 'ഇംഗ്ലീഷ് CV ഡൗൺലോഡ്'), 'btn', 'data-v="en" id="dl-en"')}${d.both ? act('pdf', t('Download Arabic CV', 'അറബി CV ഡൗൺലോഡ്'), 'btn', 'data-v="ar" id="dl-ar"') : ''}</div>
    <div class="row">${canShare() ? act('share', t('Share the PDF', 'PDF പങ്കിടുക'), 'btn alt') : ''}${act('copy', t('Copy as text for job websites', 'ജോബ് വെബ്സൈറ്റുകൾക്കായി ടെക്സ്റ്റ് പകർത്തുക'), 'link')}</div>
    <div class="foot"><p>${t('Your details are saved only in this browser. They are never sent to us.', 'നിങ്ങളുടെ വിവരങ്ങൾ ഈ ബ്രൗസറിൽ മാത്രമാണ് സേവ് ചെയ്യുന്നത്. ഞങ്ങൾക്ക് അയക്കുന്നില്ല.')}</p>
    <div class="row">${act('backup', t('Save my details as a file', 'വിവരങ്ങൾ ഫയലായി സൂക്ഷിക്കുക'), 'link')}<label class="link" style="cursor:pointer;display:inline-flex;align-items:center">${t('Open a saved file', 'സേവ് ചെയ്ത ഫയൽ തുറക്കുക')}<input type="file" id="restore" accept=".json,application/json" style="position:absolute;opacity:0;width:1px;min-height:1px;height:1px;padding:0"></label>${act('clear', t('Delete everything', 'എല്ലാം മായ്ക്കുക'), 'link')}</div>
    ${clearing ? `<div class="ask"><p>${t('This removes all your details from this browser. Save them as a file first if you may need them again.', 'ഈ ബ്രൗസറിൽ നിന്ന് എല്ലാ വിവരങ്ങളും മായും. വീണ്ടും വേണ്ടിവരുമെങ്കിൽ ആദ്യം ഫയലായി സൂക്ഷിക്കുക.')}</p><div class="row">${act('clearyes', t('Delete everything', 'എല്ലാം മായ്ക്കുക'), 'btn')}${act('clearno', t('Keep my details', 'മായ്ക്കേണ്ട'), 'link')}</div></div>` : ''}</div>`; },
};

const findJob = s => { const k = (s || '').trim().toLowerCase(); return k && (JOBS.find(j => j.en.toLowerCase() === k || (j.en_f || '').toLowerCase() === k) || JOBS.find(j => k.includes(j.en.toLowerCase()))); };
const jobsOf = () => [...new Set([d.title.en, ...d.exp.map(e => e.title.en)].map(findJob).filter(Boolean))];
function ideas(e, i) {
  const j = findJob(e.title.en) || findJob(d.title.en); if (!j) return `<p class="hint" style="margin-bottom:8px">${t('Choose a job title from the list to see ready-made lines.', 'റെഡിമെയ്ഡ് വാചകങ്ങൾ കാണാൻ ലിസ്റ്റിൽ നിന്ന് ജോലിപ്പേര് തിരഞ്ഞെടുക്കുക.')}</p>`;
  const have = new Set(e.lines.map(l => l.en));
  return `<div class="ideas"><h3>${t('Tap what you really did', 'ശരിക്കും ചെയ്തത് മാത്രം തൊടുക')}</h3>${j.lines.map((l, n) => `<button type="button" class="idea" data-a="idea" data-i="${i}" data-j="${j.id}" data-n="${n}" ${have.has(l[0]) ? 'disabled' : ''}>${esc(l[0])}${ui === 'ml' ? `<em lang="ml">${esc(l[2])}</em>` : ''}</button>`).join('')}</div>`;
}

/* ---------- Checks ---------- */
function checkList() {
  const list = checks();
  return list.length ? `<ul class="checks">${list.map(c => `<li class="${c[0]}"><span>${c[1]}</span>${c[2] ? act('goto', t('Fix', 'ശരിയാക്കുക'), 'link', `data-v="${c[2]}" data-f="${c[3] || ''}"`) : '<span></span>'}</li>`).join('')}</ul>` : `<p class="good">${t('Nothing is missing. Read it once more, then send it.', 'ഒന്നും വിട്ടുപോയിട്ടില്ല. ഒരിക്കൽ കൂടി വായിച്ച് അയക്കുക.')}</p>`;
}
function everyField() {
  const out = [], bi = (p, s, l) => { const v = get(p); if (v) out.push({ p, s, l, v }); };
  bi('name', 'you', t('Name', 'പേര്')); bi('title', 'you', study() ? t('What you are now', 'ഇപ്പോൾ നിങ്ങൾ ആരാണ്') : t('Job you want', 'വേണ്ട ജോലി')); bi('location', 'you', t('Where you live', 'താമസസ്ഥലം')); bi('nation', 'details', t('Nationality', 'പൗരത്വം'));
  if (study()) bi('field', 'details', t('Field of study', 'പഠന വിഷയം'));
  d.exp.forEach((e, i) => { ['title', 'company', 'place'].forEach(k => bi(`exp.${i}.${k}`, 'work', t('Work', 'ജോലി'))); e.lines.forEach((_, n) => bi(`exp.${i}.lines.${n}`, 'work', t('Work', 'ജോലി'))); });
  d.edu.forEach((_, i) => ['title', 'place', 'grade'].forEach(k => bi(`edu.${i}.${k}`, 'study', t('Study', 'പഠനം'))));
  d.cert.forEach((_, i) => ['title', 'place'].forEach(k => bi(`cert.${i}.${k}`, 'study', t('Certificates', 'സർട്ടിഫിക്കറ്റ്'))));
  d.skills.forEach((_, i) => bi(`skills.${i}`, 'skills', t('Skills', 'കഴിവുകൾ'))); d.langs.forEach((_, i) => bi(`langs.${i}.name`, 'skills', t('Languages', 'ഭാഷകൾ')));
  d.refs.forEach((_, i) => ['name', 'role'].forEach(k => bi(`refs.${i}.${k}`, 'skills', t('References', 'റഫറൻസ്')))); bi('summary', 'check', t('Profile', 'പരിചയക്കുറിപ്പ്'));
  return out;
}
function checks() {
  const o = [], add = (k, en, ml, s, f) => o.push([k, t(en, ml), s, f]), all = everyField();
  if (!d.name.en.trim()) add('must', 'Your name is missing.', 'പേര് ചേർത്തിട്ടില്ല.', 'you', 'name');
  if (!d.title.en.trim()) add('must', study() ? 'Say what you are now, such as “BA Arabic graduate”.' : 'Add the job you want.', study() ? 'ഇപ്പോൾ നിങ്ങൾ ആരാണെന്ന് ചേർക്കുക.' : 'വേണ്ട ജോലി ചേർക്കുക.', 'you', 'title');
  if (!d.phone.trim()) add('must', 'Your phone number is missing.', 'ഫോൺ നമ്പർ ചേർത്തിട്ടില്ല.', 'you', 'phone');
  else if (!/^\s*(\+|00)/.test(d.phone)) add('must', 'Your phone number needs a country code, such as +91 or +971.', 'ഫോൺ നമ്പറിന് രാജ്യ കോഡ് വേണം, ഉദാ: +91, +971.', 'you', 'phone');
  if (d.email.trim() && !/^\S+@\S+\.\S{2,}$/.test(d.email.trim())) add('must', 'The email address looks wrong.', 'ഇമെയിൽ വിലാസം ശരിയല്ലെന്ന് തോന്നുന്നു.', 'you', 'email');
  if (!d.email.trim()) add('warn', 'Add an email address. Many employers reply by email.', 'ഇമെയിൽ ചേർക്കുക. പല കമ്പനികളും ഇമെയിലിലാണ് മറുപടി തരുന്നത്.', 'you', 'email');
  const nums = all.filter(x => x.v.num && !String(x.v.n || '').trim());
  if (nums.length) add('must', `${nums.length} work ${nums.length > 1 ? 'lines need' : 'line needs'} your number.`, `${nums.length} വാചകത്തിൽ നിങ്ങളുടെ എണ്ണം ചേർക്കണം.`, 'work', nums[0].p + '.n');
  const ml = all.find(x => /[\u0d00-\u0d7f]/.test(x.v.en + x.v.ar));
  if (ml) add('must', 'There is Malayalam text in the CV. Write that part in English or Arabic.', 'CV-യിൽ മലയാളം വാക്കുകളുണ്ട്. ആ ഭാഗം ഇംഗ്ലീഷിലോ അറബിയിലോ എഴുതുക.', ml.s, ml.p);
  const secret = all.find(x => /\b[A-Z]\d{7}\b|\b[12]\d{9}\b|\b784-?\d{4}-?\d{7}-?\d\b/.test(x.v.en + ' ' + x.v.ar));
  if (secret) add('must', 'This looks like a passport or ID number. Take it out; give it only after an offer.', 'ഇത് പാസ്‌പോർട്ട് അല്ലെങ്കിൽ ID നമ്പർ പോലെ തോന്നുന്നു. അത് ഒഴിവാക്കുക; ജോലി ഉറപ്പായ ശേഷം മാത്രം നൽകുക.', secret.s, secret.p);
  if (d.both) { const no = all.filter(x => needAr(x.v)); if (no.length) add('warn', `${no.length} ${no.length > 1 ? 'fields need' : 'field needs'} Arabic: ${[...new Set(no.map(x => x.l))].join(', ')}.`, `${no.length} കളത്തിൽ അറബി വേണം: ${[...new Set(no.map(x => x.l))].join(', ')}.`, no[0].s, no[0].p + '-ar'); }
  d.exp.forEach((e, i) => {
    const a = monthNo(e.y1, e.m1), b = e.now ? nowM() : monthNo(e.y2, e.m2), n = esc(e.title.en) || i + 1;
    if (!a || !b) add('warn', `Add the dates for ${n}.`, `${n}: തീയതികൾ ചേർക്കുക.`, 'work', `exp.${i}.${a ? 'y2' : 'y1'}`);
    else if (a > b) add('must', `The dates for ${n} are the wrong way round or in the future.`, `${n}: തീയതികൾ തെറ്റാണ്.`, 'work', `exp.${i}.y1`);
    if (!e.lines.some(l => l.en.trim())) add('warn', `Say what you did as ${n}.`, `${n}: ചെയ്ത ജോലികൾ ചേർക്കുക.`, 'work', `exp.${i}.title`);
  });
  if (!d.edu.length) add('warn', 'Add your education, even if it is only school.', 'വിദ്യാഭ്യാസം ചേർക്കുക, സ്കൂൾ മാത്രമാണെങ്കിലും.', 'study');
  if (!d.summary.en.trim()) add('warn', 'The profile is empty. Use the button above to write it.', 'പരിചയക്കുറിപ്പ് ഒഴിഞ്ഞുകിടക്കുന്നു. മുകളിലെ ബട്ടൺ ഉപയോഗിക്കുക.');
  if (study() && d.dob && d.level) {
    const b = new Date(d.dob + 'T00:00'), n = new Date(), age = n.getFullYear() - b.getFullYear() - (n < new Date(n.getFullYear(), b.getMonth(), b.getDate()) ? 1 : 0), max = { master: 30, phd: 35, bachelor: 25, arabic: 25 }[d.level], min = { bachelor: 17, arabic: 17 }[d.level] || 0;
    if (max && (age > max || age < min)) add('warn', `You are ${age}. Saudi public universities usually accept ${min ? `ages ${min} to ${max}` : `up to age ${max}`} for this level. Check the rule before you apply.`, `നിങ്ങൾക്ക് ${age} വയസ്സ്. ഈ കോഴ്സിന് സൗദി പൊതു സർവകലാശാലകളിൽ സാധാരണ പരിധി ${min ? `${min} മുതൽ ` : ''}${max} വയസ്സാണ്. അപേക്ഷിക്കുന്നതിന് മുമ്പ് നിയമം നോക്കുക.`, 'details', 'dob');
  }
  const pages = buildCV(d, 'en').pages.length;
  if (pages > 2) add('warn', `Your CV is ${pages} pages. Try to keep it to two.`, `CV ${pages} പേജുണ്ട്. രണ്ട് പേജിൽ ഒതുക്കുക.`, 'work');
  if (d.design === 'side') add('tip', 'Applying on a job website? Choose the Plain design. Some websites cannot read side panels.', 'ജോബ് വെബ്സൈറ്റ് വഴി അപേക്ഷിക്കുമ്പോൾ Plain ഡിസൈൻ എടുക്കുക. ചില സൈറ്റുകൾക്ക് സൈഡ് പാനൽ വായിക്കാനാവില്ല.');
  return o;
}

function writeSummary() {
  const s = d.summary, f = d.gender === 'f', sk = d.skills.filter(x => x.en).slice(0, 3), T = d.title.en.trim(), Ta = d.title.ar.trim(), e = d.edu.find(x => x.title.en);
  let en = [], ar = [], arOk = !!Ta || !T;
  if (study()) {
    if (T) { en.push(T + '.'); ar.push(Ta + '.'); }
    if (d.level) { const l = PICK.level[d.level], fe = d.field.en.trim(); en.push(`Applying for ${d.level === 'phd' || d.level === 'diploma' ? 'a ' : d.level === 'arabic' ? 'an ' : 'a '}${l[0]}${fe ? ' in ' + fe : ''}.`); ar.push(`${f ? 'متقدمة' : 'متقدم'} إلى ${l[1]}${fe ? ' في تخصص ' + d.field.ar : ''}.`); if (fe && !d.field.ar) arOk = false; }
    if (+d.juz >= 30) { en.push('Memorised the complete Quran.'); ar.push(`${f ? 'حافظة' : 'حافظ'} للقرآن الكريم كاملًا.`); }
    if (e && !T.includes(e.title.en)) { en.push(`${e.now ? 'Studying' : 'Completed'} ${e.title.en}${e.place.en ? ' at ' + e.place.en : ''}.`); ar.push(`${e.now ? 'يدرس' : 'المؤهل'}: ${e.title.ar}${e.place.ar ? '، ' + e.place.ar : ''}.`.replace('يدرس', 'الدراسة الحالية')); if (!e.title.ar) arOk = false; }
  } else {
    if (!T) { toast(t('Add the job you want first.', 'ആദ്യം വേണ്ട ജോലി ചേർക്കുക.')); return; }
    const m = expMonths(d.exp), g = expMonths(d.exp, inGulf);
    if (m >= 12) { en.push(`${T} with ${yearsText(m, 0)} of experience${g >= 12 && g < m ? `, including ${yearsText(g, 0)} in the Gulf` : g >= 12 ? ' in the Gulf' : ''}.`); ar.push(`${Ta} بخبرة ${yearsText(m, 1)}${g >= 12 && g < m ? `، منها ${yearsText(g, 1)} في دول الخليج` : g >= 12 ? ' في دول الخليج' : ''}.`); }
    else if (m) { en.push(`${T} with practical work experience.`); ar.push(`${Ta} بخبرة عملية.`); }
    else { en.push(`${T}, ready to start work${e ? `, with ${e.title.en}` : ''}.`); ar.push(`${Ta}، ${f ? 'مستعدة' : 'مستعد'} لبدء العمل${e && e.title.ar ? `، المؤهل: ${e.title.ar}` : ''}.`); }
  }
  if (sk.length) { const n = sk.map(x => x.en); en.push(`Main skills: ${n.length > 1 ? n.slice(0, -1).join(', ') + ' and ' + n[n.length - 1] : n[0]}.`); const a = sk.map(x => x.ar).filter(Boolean); if (a.length) ar.push(`المهارات الأساسية: ${a.join('، ')}.`); }
  if (!study() && d.notice) { const n = PICK.notice[d.notice]; en.push(`Can join ${n[0][0].toLowerCase() + n[0].slice(1)}.`); ar.push(`الالتحاق بالعمل: ${n[1]}.`); }
  if (!en.length) { toast(t('Fill in your details first.', 'ആദ്യം വിവരങ്ങൾ പൂരിപ്പിക്കുക.')); return; }
  undoable(t('Profile written. Change anything you like.', 'പരിചയക്കുറിപ്പ് എഴുതി. ഇഷ്ടം പോലെ മാറ്റാം.'), () => { s.en = en.join(' '); s.ar = arOk ? ar.join(' ') : ''; delete s.m; });
}

/* ---------- Photo ---------- */
let raw = null;
function crop() {
  const { img, z, y } = raw, c = document.createElement('canvas'); c.width = 480; c.height = 600;
  const s = Math.min(img.width / 4, img.height / 5) / z, w = s * 4, h = s * 5, g = c.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, 480, 600);
  g.drawImage(img, (img.width - w) / 2, (img.height - h) * y, w, h, 0, 0, 480, 600);
  d.photo = c.toDataURL('image/jpeg', .86); d.photoOn = true;
}
async function readPhoto(file) {
  try { const url = URL.createObjectURL(file), img = new Image(); img.src = url; await img.decode(); URL.revokeObjectURL(url); raw = { img, z: 1, y: .2 }; crop(); save(); draw(); }
  catch { toast(t('That photo could not be opened. Try a JPG or PNG.', 'ആ ഫോട്ടോ തുറക്കാനായില്ല. JPG അല്ലെങ്കിൽ PNG ശ്രമിക്കുക.')); }
}

/* ---------- Saving files ---------- */
let dlApi = null; const hosted = !!(window.claude && window.claude.use);
if (hosted) window.claude.use('downloads').then(x => { dlApi = x; }, () => {});
async function saveFile(name, blob) {
  if (hosted) { if (!dlApi) dlApi = await window.claude.use('downloads'); if (!dlApi) throw new Error('nodl'); await dlApi.save({ filename: name, data: blob }); return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
const canShare = () => { try { return !hosted && navigator.canShare && navigator.canShare({ files: [new File(['x'], 'cv.pdf', { type: 'application/pdf' })] }); } catch { return false; } };
const fileName = l => `${(shown().name.en || 'My').trim().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'My'}-CV-${l === 'ar' ? 'Arabic' : 'English'}.pdf`;
let ready = null;    // the last PDF made, so sharing can start straight from the tap
async function pdf(l, how) {
  if (busy) return; busy = true; const b = document.querySelectorAll('[data-a=pdf],[data-a=share]'); b.forEach(x => x.disabled = true);
  try {
    const key = l + JSON.stringify(shown());
    if (!ready || ready.key !== key) { toast(t('Making your PDF…', 'PDF തയ്യാറാക്കുന്നു…')); await fonts(); ready = { key, blob: new Blob([await makePDF(shown(), l)], { type: 'application/pdf' }) }; }
    if (how === 'share') {
      try { await navigator.share({ files: [new File([ready.blob], fileName(l), { type: 'application/pdf' })] }); }
      catch (e) { if (e.name === 'NotAllowedError') toast(t('The PDF is ready. Tap Share again.', 'PDF റെഡിയായി. വീണ്ടും Share തൊടുക.')); else if (e.name !== 'AbortError') throw e; }
    } else { await saveFile(fileName(l), ready.blob); toast(t('PDF saved.', 'PDF സേവ് ചെയ്തു.')); }
  } catch (e) {
    console.error(e);
    toast(e.message === 'nodl' ? t('Downloads are blocked here. Open the page in Chrome or Safari.', 'ഇവിടെ ഡൗൺലോഡ് അനുവദിക്കുന്നില്ല. Chrome അല്ലെങ്കിൽ Safari-യിൽ തുറക്കുക.') : t('The PDF was not saved. Check your connection and try again.', 'PDF സേവ് ആയില്ല. ഇന്റർനെറ്റ് നോക്കി വീണ്ടും ശ്രമിക്കുക.'));
  }
  busy = false; b.forEach(x => x.disabled = false);
}

/* ---------- Drawing the screen ---------- */
const CREDIT = '<p class="credit" lang="en" dir="ltr">Designed by <a href="https://arabexinternational.com/techsolutions/" target="_blank" rel="noopener">Arabex Tech Solutions <span aria-hidden="true">↗</span></a></p>';
let loaded = {};
function fonts() {
  const fam = shown().design === 'classic' ? 'CVSerif' : 'CVSans';
  return loaded[fam] = loaded[fam] || Promise.all((fam === 'CVSerif' ? [400, 700] : [400, 600, 700]).map(w => document.fonts.load(`${w} 20px ${fam}`, 'aب'))).then(() => widths.clear());
}
const svgs = (l, first) => { const r = buildCV(shown(), l); return (first ? r.pages.slice(0, 1) : r.pages).map((p, i) => pageSVG(p, r.font, `${l === 'ar' ? 'Arabic' : 'English'} CV, page ${i + 1}`)); };
async function preview() {
  await fonts();
  if (!d) { desk.innerHTML = `<div class="fan"><button type="button" class="a" data-a="example" aria-label="${t('English example', 'ഇംഗ്ലീഷ് ഉദാഹരണം')}">${svgs('en', 1)}</button><button type="button" class="b" data-a="example" aria-label="${t('Arabic example', 'അറബി ഉദാഹരണം')}">${svgs('ar', 1)}</button></div>`; return; }
  if (!d.both) lang = 'en';
  const miss = lang === 'ar' && buildCV(d, 'ar').missing;
  desk.innerHTML = (miss ? `<p class="note">${t('Orange lines still need Arabic. They show in English for now.', 'ഓറഞ്ച് വരയുള്ളവയ്ക്ക് അറബി വേണം. ഇപ്പോൾ ഇംഗ്ലീഷിൽ കാണിക്കുന്നു.')}</p>` : '') + `<div class="pages">${svgs(lang).join('')}</div>`;
}
let pt; const later = () => { clearTimeout(pt); pt = setTimeout(preview, 140); };

function drawTools() {
  if (!d) { tools.innerHTML = ''; return; }
  tools.innerHTML = `${d.both ? `<div class="seg" role="group" aria-label="${t('CV language', 'CV ഭാഷ')}"><button type="button" data-a="lang2" data-v="en" aria-pressed="${lang === 'en'}">English</button><button type="button" data-a="lang2" data-v="ar" aria-pressed="${lang === 'ar'}" lang="ar">العربية</button></div>` : ''}
    <div class="designs" role="group" aria-label="${t('Design', 'ഡിസൈൻ')}">${Object.keys(DESIGNS).map(k => `<button type="button" data-a="design" data-v="${k}" aria-pressed="${d.design === k}">${NAMES_D[k][ui === 'ml' ? 1 : 0]}</button>`).join('')}</div>
    ${d.design === 'plain' ? '' : `<div class="dots" role="group" aria-label="${t('Colour', 'നിറം')}">${ACCENTS.map(a => `<button type="button" data-a="accent" data-v="${a[0]}" aria-pressed="${d.accent === a[0]}" aria-label="${ui === 'ml' ? a[2] : a[1]}"><i style="background:${a[0]}"></i></button>`).join('')}</div>`}`;
}
function drawBar() {
  bar.innerHTML = d ? `${act('see', seeing ? t('Back to the form', 'ഫോമിലേക്ക്') : t('See my CV', 'CV കാണുക'), 'btn alt')}${seeing ? act('pdf', lang === 'ar' ? t('Download Arabic CV', 'അറബി CV ഡൗൺലോഡ്') : t('Download English CV', 'ഇംഗ്ലീഷ് CV ഡൗൺലോഡ്'), 'btn', `data-v="${lang}"`) : step === 'check' ? act('see', t('Choose a design', 'ഡിസൈൻ തിരഞ്ഞെടുക്കുക'), 'btn') : act('next', t('Next', 'അടുത്തത്'), 'btn')}` : '';
}
function draw() {
  document.documentElement.lang = ui; document.title = d ? 'Arabex CV Maker' : t('Arabex CV Maker: free CV in English and Arabic for Gulf jobs', 'Arabex CV Maker: ഗൾഫ് ജോലിക്ക് സൗജന്യ CV');
  $('#ui-en').setAttribute('aria-pressed', ui === 'en'); $('#ui-ml').setAttribute('aria-pressed', ui === 'ml');
  document.body.classList.toggle('welcome', !d); document.body.classList.toggle('see', !!d && seeing);
  const focus = document.activeElement && document.activeElement.id;
  if (!d) panel.innerHTML = `<h1>${t('Fill it in once. Get your CV in English and Arabic.', 'ഒരിക്കൽ പൂരിപ്പിക്കുക. ഇംഗ്ലീഷിലും അറബിയിലും CV നേടുക.')}</h1><p class="lead" style="margin-top:12px">${t('A free CV maker for Gulf jobs and Arab university scholarships.', 'ഗൾഫ് ജോലിക്കും അറബ് യൂണിവേഴ്സിറ്റി സ്കോളർഷിപ്പിനും ഒരു സൗജന്യ CV മേക്കർ.')}</p>
    <div class="go"><button type="button" data-a="start" data-v="job">${t('I want a job', 'എനിക്ക് ജോലി വേണം')}<span>${t('With visa status, joining date and driving licence at the top', 'വിസ നില, ജോയിനിങ് തീയതി, ലൈസൻസ് എന്നിവ മുകളിൽ')}</span></button><button type="button" data-a="start" data-v="study">${t('I want a scholarship', 'എനിക്ക് സ്കോളർഷിപ്പ് വേണം')}<span>${t('With studies, Quran and recommendations first', 'പഠനം, ഖുർആൻ, ശുപാർശ എന്നിവ ആദ്യം')}</span></button></div>
    ${act('example', t('Look around with the example first', 'ആദ്യം ഉദാഹരണം നോക്കാം'), 'link')}
    <ul class="facts"><li><b>${t('Ready-made lines for 18 jobs', '18 ജോലികൾക്ക് റെഡിമെയ്ഡ് വാചകങ്ങൾ')}</b><span>${t('Tap what you did. It is written in both languages.', 'ചെയ്ത ജോലി തൊട്ടാൽ മതി. രണ്ട് ഭാഷയിലും എഴുതപ്പെടും.')}</span></li><li><b>${t('Help in Malayalam', 'മലയാളത്തിൽ സഹായം')}</b><span>${t('Switch at the top. The CV itself stays in English and Arabic.', 'മുകളിൽ ഭാഷ മാറ്റാം. CV ഇംഗ്ലീഷിലും അറബിയിലും തന്നെ.')}</span></li><li><b>${t('Your details stay with you', 'വിവരങ്ങൾ നിങ്ങളുടെ കൈയിൽ')}</b><span>${t('No sign-up. Everything is kept in your own browser.', 'അക്കൗണ്ട് വേണ്ട. എല്ലാം നിങ്ങളുടെ ബ്രൗസറിൽ മാത്രം.')}</span></li></ul>`;
  else {
    const S = STEPS(), i = S.findIndex(s => s[0] === step);
    panel.innerHTML = `${d.example ? `<div class="ask"><p>${t('This is a made-up example. Change anything to see how it works.', 'ഇതൊരു സാങ്കൽപ്പിക ഉദാഹരണമാണ്. എന്തും മാറ്റിനോക്കാം.')}</p>${act('home', t('Start my own CV', 'എന്റെ CV തുടങ്ങുക'), 'link')}</div>` : ''}<nav class="steps" aria-label="${t('Steps', 'ഘട്ടങ്ങൾ')}">${S.map(s => `<button type="button" data-a="step" data-v="${s[0]}" ${s[0] === step ? 'aria-current="step"' : ''}>${s[1]}</button>`).join('')}</nav>${VIEWS[step]()}
      ${i < S.length - 1 ? `<div class="nextrow">${i ? act('back', t('Back', 'പിന്നോട്ട്'), 'link') : '<span></span>'}${act('next', t('Next: ', 'അടുത്തത്: ') + S[i + 1][1], 'btn')}</div>` : ''}${lists()}`;
  }
  panel.insertAdjacentHTML('beforeend', CREDIT);
  if (focus) { const e = document.getElementById(focus); if (e) e.focus({ preventScroll: true }); }
  const on = panel.querySelector('.steps [aria-current]'); if (on) on.parentNode.scrollLeft = on.offsetLeft - 70;
  drawTools(); drawBar(); later();
}
function go(s, f) {
  step = s; seeing = false; $('#toast').classList.remove('on'); draw();
  if (matchMedia('(max-width:860px)').matches) scrollTo(0, 0); else panel.scrollTop = 0;
  if (f) { const e = document.getElementById(id(f)); if (e) { e.scrollIntoView({ block: 'center' }); e.focus(); } }
}
const refreshArabic = () => { const fem = d.gender === 'f'; const re = (v, k) => { if (v && !v.m) { const a = arabicFor(v.en, k, fem); if (a) v.ar = a; } }; re(d.title, 'job'); re(d.nation, 'nation'); d.exp.forEach(e => re(e.title, 'job')); };

/* ---------- Events ---------- */
const ACT = {
  start: b => { d = blank(b.v); step = 'you'; if (b.v === 'job') d.exp.push(newExp()); d.edu.push(newOf.edu()); save(); go('you'); },
  example: () => { d = JSON.parse(JSON.stringify(SAMPLE)); d.example = true; seeing = false; go('you'); },
  home: () => { d = null; seeing = false; draw(); panel.scrollTop = 0; scrollTo(0, 0); },
  step: b => go(b.v), next: () => { const S = STEPS(); go(S[Math.min(S.length - 1, S.findIndex(s => s[0] === step) + 1)][0]); }, back: () => { const S = STEPS(); go(S[Math.max(0, S.findIndex(s => s[0] === step) - 1)][0]); },
  goto: b => go(b.v, b.f),
  purpose: b => { d.purpose = b.v; save(); draw(); }, gender: b => { d.gender = b.v; refreshArabic(); save(); draw(); },
  design: b => { d.design = b.v; save(); draw(); }, accent: b => { d.accent = b.v; save(); draw(); }, lang2: b => { lang = b.v; draw(); },
  lic: b => { d.licences = d.licences.includes(b.v) ? d.licences.filter(x => x !== b.v) : [...d.licences, b.v]; save(); draw(); },
  add: b => { d[b.k].push(newOf[b.k]()); save(); draw(); const s = panel.querySelectorAll(`#f-${b.k}-${d[b.k].length - 1}-${b.k === 'langs' || b.k === 'refs' ? 'name' : 'title'}`)[0]; if (s) { s.scrollIntoView({ block: 'center' }); s.focus(); } },
  del: b => undoable(t('Removed.', 'ഒഴിവാക്കി.'), () => d[b.k].splice(+b.i, 1)),
  up: b => { const a = d[b.k], i = +b.i; [a[i - 1], a[i]] = [a[i], a[i - 1]]; save(); draw(); },
  delline: b => undoable(t('Removed.', 'ഒഴിവാക്കി.'), () => d.exp[b.i].lines.splice(+b.n, 1)),
  addline: b => { d.exp[b.i].lines.push(B()); save(); draw(); const e = document.getElementById(`f-exp-${b.i}-lines-${d.exp[b.i].lines.length - 1}`); if (e) e.focus(); },
  idea: b => { const l = jl(b.j, +b.n); d.exp[b.i].lines.push(l); save(); draw(); if (l.num) { const e = document.getElementById(`f-exp-${b.i}-lines-${d.exp[b.i].lines.length - 1}-n`); if (e) e.focus(); } },
  skill: b => { d.skills.push(sk(b.v)); save(); draw(); }, addskill: () => { d.skills.push(B()); save(); draw(); const e = document.getElementById(`f-skills-${d.skills.length - 1}`); if (e) e.focus(); },
  lang: b => { d.langs.push({ name: sk(b.v), level: '' }); save(); draw(); const e = document.getElementById(`f-langs-${d.langs.length - 1}-level`); if (e) e.focus(); },
  nophoto: () => undoable(t('Photo deleted.', 'ഫോട്ടോ നീക്കി.'), () => { d.photo = ''; raw = null; }),
  write: writeSummary, see: () => { seeing = !seeing; $('#toast').classList.remove('on'); draw(); scrollTo(0, 0); },
  pdf: b => pdf(b.v), share: () => pdf(lang, 'share'),
  copy: async () => { try { await navigator.clipboard.writeText(plainText(d, lang)); toast(lang === 'ar' ? t('Arabic text copied.', 'അറബി ടെക്സ്റ്റ് പകർത്തി.') : t('English text copied.', 'ഇംഗ്ലീഷ് ടെക്സ്റ്റ് പകർത്തി.')); } catch { toast(t('Copying is blocked in this browser.', 'ഈ ബ്രൗസറിൽ പകർത്താൻ അനുവാദമില്ല.')); } },
  backup: async () => { try { await saveFile('my-cv-details.json', new Blob([JSON.stringify(d)], { type: 'application/json' })); toast(t('File saved. It holds your personal details, so keep it private.', 'ഫയൽ സേവ് ചെയ്തു. സ്വകാര്യ വിവരങ്ങളുള്ളതിനാൽ സൂക്ഷിച്ചുവെക്കുക.')); } catch { toast(t('The file was not saved.', 'ഫയൽ സേവ് ആയില്ല.')); } },
  clear: () => { clearing = true; draw(); }, clearno: () => { clearing = false; draw(); },
  clearyes: () => { clearing = false; store.del(KEY); d = null; raw = null; ready = null; seeing = false; draw(); scrollTo(0, 0); toast(t('Your details are deleted from this browser.', 'ഈ ബ്രൗസറിൽ നിന്ന് വിവരങ്ങൾ മായ്ച്ചു.')); },
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (b && ACT[b.dataset.a]) ACT[b.dataset.a](b.dataset);
});
$('#ui-en').onclick = () => { ui = 'en'; store.set(UIKEY, ui); draw(); };
$('#ui-ml').onclick = () => { ui = 'ml'; store.set(UIKEY, ui); draw(); };

panel.addEventListener('input', e => {
  const el = e.target, x = el.dataset;
  if (el.id === 'pz' || el.id === 'py') { raw[el.id[1]] = +el.value; crop(); panel.querySelector('.photo img').src = d.photo; save(); later(); return; }
  if (x.p) put(x.p, el.type === 'checkbox' ? el.checked : el.value);
  else if (x.en) {
    const v = get(x.en); v.en = el.value; v.num = /exp\.\d+\.lines/.test(x.en) && v.en.includes('#'); if (!v.num) delete v.num;
    if (!v.m) { v.ar = arabicFor(v.en, x.kind, d.gender === 'f'); const a = document.getElementById(id(x.en) + '-ar'); if (a) a.value = v.ar; }
    mark(x.en);
  } else if (x.ar) { const v = get(x.ar); v.ar = el.value; v.m = !!el.value.trim(); if (!v.m) delete v.m; mark(x.ar); }
  else return;
  const n = el.closest('.num'); if (n) n.classList.toggle('need', !el.value.trim());
  save(); later();
});
function mark(p) { const a = document.getElementById(id(p) + '-ar'); if (!a) return; const v = get(p), w = a.parentNode; w.classList.toggle('need', !!needAr(v)); w.querySelector('span').textContent = arTag(v); }
// Redraw after choices that change which fields show. Waits a moment so a tapped button still gets its click.
panel.addEventListener('change', e => {
  const el = e.target, x = el.dataset;
  if (el.id === 'photo' && el.files[0]) return void readPhoto(el.files[0]);
  if (el.id === 'restore' && el.files[0]) return void el.files[0].text().then(s => { const n = clean(JSON.parse(s)); if (!n) throw 0; const before = d; d = n; save(); go('you'); toast(t('Your details are back.', 'വിവരങ്ങൾ തിരികെ കിട്ടി.'), () => { d = before; save(); draw(); }); }).catch(() => toast(t('That file is not from this CV maker.', 'ആ ഫയൽ ഈ CV മേക്കറിന്റേതല്ല.')));
  if (el.type === 'checkbox') setTimeout(draw, 160);
  else if (x.en && step === 'work') panel.querySelectorAll('[data-ideas]').forEach(w => { const h = ideas(d.exp[w.dataset.ideas], +w.dataset.ideas), n = document.createElement('div'); n.innerHTML = h; if (n.innerHTML !== w.innerHTML) w.innerHTML = h; });
  else if (step === 'check') { const w = $('#checks'), n = document.createElement('div'); n.innerHTML = checkList(); if (n.innerHTML !== w.innerHTML) w.innerHTML = n.innerHTML; }
});

/* ---------- Start ---------- */
ui = store.get(UIKEY) === 'ml' || (!store.get(UIKEY) && /^ml/i.test(navigator.language || '')) ? 'ml' : 'en';
try { d = clean(JSON.parse(store.get(KEY))); } catch { d = null; }
draw();
window.__cv = { get d() { return d; }, SAMPLE, makePDF, buildCV, plainText, clean };
}
