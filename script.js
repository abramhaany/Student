'use strict';
/* ===== Helpers ===== */
const $ = (s, e = document) => e.querySelector(s);
const $$ = (s, e = document) => [...e.querySelectorAll(s)];
const KEY = 'smartStudentV1', SEM = ['fall', 'spring', 'summer'], PR = ['low', 'medium', 'high'];
const b = (en, ar) => ({ en, ar });
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const iso = d => { const x = new Date(d); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
const today = () => iso(new Date());
const add = n => { const d = new Date(); d.setDate(d.getDate() + n); return iso(d); };
const daysTo = d => Math.round((new Date(d + 'T00:00') - new Date(today() + 'T00:00')) / 864e5);
const toMin = h => +h.slice(0, 2) * 60 + +h.slice(3, 5);
const hrs = x => Math.max(0, (toMin(x.end) - toMin(x.start)) / 60);
const col = c => /^#[0-9a-f]{3,8}$/i.test(c) ? c : '#6366f1';
const icons = () => window.lucide && lucide.createIcons();

/* ===== Translations ===== */
const T = {
  en: { dashboard: 'Dashboard', subjects: 'Subjects', tasks: 'Tasks', exams: 'Exams', planner: 'Study Planner', notes: 'Notes', reports: 'Reports', settings: 'Settings',
    welcome: 'Welcome back', welcomeSub: "Here's your academic overview", totalSubjects: 'Total Subjects', pendingTasks: 'Pending Assignments', upcomingExams: 'Upcoming Exams', completedTasks: 'Completed Tasks', progress: 'Overall Progress',
    todayTasks: "Today's Tasks", deadlines: 'Upcoming Deadlines', recentNotes: 'Recent Notes', weeklyStudy: 'Weekly Study Hours', taskProgress: 'Task Completion',
    add: 'Add', edit: 'Edit', del: 'Delete', save: 'Save', cancel: 'Cancel', search: 'Search…', all: 'All', pending: 'Pending', completed: 'Completed', overdue: 'Overdue',
    high: 'High', medium: 'Medium', low: 'Low', priority: 'Priority', status: 'Status', due: 'Due Date', name: 'Name', code: 'Code', instructor: 'Instructor (optional)', semester: 'Semester', color: 'Color', desc: 'Description',
    title: 'Title', subject: 'Subject', date: 'Date', time: 'Time', loc: 'Location', fNotes: 'Notes', content: 'Content', start: 'Start time', end: 'End time',
    one_subjects: 'Subject', one_tasks: 'Task', one_exams: 'Exam', one_sessions: 'Study Session', one_notes: 'Note',
    added: 'Added successfully', updated: 'Updated successfully', deleted: 'Deleted successfully', required: 'This field is required', endErr: 'End time must be after start time',
    needSubject: 'Please add a subject first', confirmDel: 'Delete this item?', empty: 'Nothing here yet',
    d0: 'Saturday', d1: 'Sunday', d2: 'Monday', d3: 'Tuesday', d4: 'Wednesday', d5: 'Thursday', d6: 'Friday', today: 'Today', tomorrow: 'Tomorrow', inDays: 'in {n} days', none: 'No subject',
    sem_fall: 'Fall', sem_spring: 'Spring', sem_summer: 'Summer', language: 'Language', theme: 'Dark mode', displayName: 'Display name', notif: 'Enable notifications',
    resetDemo: 'Reset demo data', clearAll: 'Clear all data', confirmReset: 'Replace all data with the demo data?', confirmClear: 'Delete ALL application data?',
    completedPct: 'Completion rate', sessionsDone: 'Completed sessions', totalHours: 'Study hours', subjDist: 'Tasks by subject', monthly: 'Monthly productivity', hrs: 'Hours', doneTasks: 'Completed tasks',
    overdueMsg: 'You have {n} overdue task(s)', examMsg: 'Exam soon: {s}', dueMsg: 'Deadline soon: {s}', thisWeek: 'This week', student: 'Student', reminders: 'Reminders', one_reminders: 'Reminder', snooze: 'Snooze 10 min', markDone: 'Done', inMin: 'in {n} min', inHrs: 'in {n} h', remDue: 'Reminder time!', major: 'Field of study', majorPh: 'e.g. Computer Science', motTitle: 'Daily motivation', another: 'Another one',
    obTitle: 'Welcome to Smart Student 👋', obSub: 'Tell us about yourself so we can personalize your daily motivation.', obGo: 'Get started', obWelcome: 'Welcome, {n}!',
    quotes: [
      "{n}, every hour you invest in {m} today builds the professional you'll be tomorrow.",
      "Good to see you, {n}! Small steps in {m} every day beat last-minute cramming.",
      "{n}, you chose {m} for a reason. Remind yourself why, then open the book.",
      "Focus for just 25 minutes, {n}. Your future in {m} will thank you.",
      "Discipline beats motivation, {n}. Show up for {m} today, even when it's hard.",
      "{n}, the best {m} experts started exactly where you are now. Keep going.",
      "One task done today, {n}, is one worry less tomorrow. You've got this!",
      "Believe in yourself, {n}. Your effort in {m} is already making a difference.",
      "{n}, rest when you need to, but never quit. {m} is worth it.",
      "Today is a great day to learn something new about {m}, {n}!",
      "{n}, consistency is your superpower. Study {m} a little every day and watch the results.",
      "Your goals in {m} are closer than you think, {n}. Keep pushing!"
    ] },
  ar: { dashboard: 'لوحة التحكم', subjects: 'المواد', tasks: 'المهام', exams: 'الامتحانات', planner: 'خطة المذاكرة', notes: 'الملاحظات', reports: 'التقارير', settings: 'الإعدادات',
    welcome: 'أهلاً بعودتك', welcomeSub: 'إليك ملخص حياتك الدراسية', totalSubjects: 'إجمالي المواد', pendingTasks: 'الواجبات المعلقة', upcomingExams: 'الامتحانات القادمة', completedTasks: 'المهام المكتملة', progress: 'التقدم العام',
    todayTasks: 'مهام اليوم', deadlines: 'مواعيد التسليم القادمة', recentNotes: 'أحدث الملاحظات', weeklyStudy: 'ساعات المذاكرة الأسبوعية', taskProgress: 'إنجاز المهام',
    add: 'إضافة', edit: 'تعديل', del: 'حذف', save: 'حفظ', cancel: 'إلغاء', search: 'بحث…', all: 'الكل', pending: 'قيد الانتظار', completed: 'مكتملة', overdue: 'متأخرة',
    high: 'عالية', medium: 'متوسطة', low: 'منخفضة', priority: 'الأولوية', status: 'الحالة', due: 'تاريخ التسليم', name: 'الاسم', code: 'الرمز', instructor: 'المحاضر (اختياري)', semester: 'الفصل الدراسي', color: 'اللون', desc: 'الوصف',
    title: 'العنوان', subject: 'المادة', date: 'التاريخ', time: 'الوقت', loc: 'المكان', fNotes: 'ملاحظات', content: 'المحتوى', start: 'وقت البداية', end: 'وقت النهاية',
    one_subjects: 'مادة', one_tasks: 'مهمة', one_exams: 'امتحان', one_sessions: 'جلسة مذاكرة', one_notes: 'ملاحظة',
    added: 'تمت الإضافة بنجاح', updated: 'تم التحديث بنجاح', deleted: 'تم الحذف بنجاح', required: 'هذا الحقل مطلوب', endErr: 'يجب أن يكون وقت النهاية بعد وقت البداية',
    needSubject: 'من فضلك أضف مادة أولاً', confirmDel: 'هل تريد حذف هذا العنصر؟', empty: 'لا يوجد شيء هنا بعد',
    d0: 'السبت', d1: 'الأحد', d2: 'الاثنين', d3: 'الثلاثاء', d4: 'الأربعاء', d5: 'الخميس', d6: 'الجمعة', today: 'اليوم', tomorrow: 'غداً', inDays: 'بعد {n} يوم', none: 'بدون مادة',
    sem_fall: 'الخريف', sem_spring: 'الربيع', sem_summer: 'الصيف', language: 'اللغة', theme: 'الوضع الداكن', displayName: 'الاسم المعروض', notif: 'تفعيل الإشعارات',
    resetDemo: 'استعادة البيانات التجريبية', clearAll: 'مسح جميع البيانات', confirmReset: 'هل تريد استبدال كل البيانات بالبيانات التجريبية؟', confirmClear: 'هل تريد حذف جميع بيانات التطبيق؟',
    completedPct: 'نسبة الإنجاز', sessionsDone: 'الجلسات المكتملة', totalHours: 'ساعات المذاكرة', subjDist: 'المهام حسب المادة', monthly: 'الإنتاجية الشهرية', hrs: 'ساعات', doneTasks: 'المهام المكتملة',
    overdueMsg: 'لديك {n} مهمة متأخرة', examMsg: 'امتحان قريب: {s}', dueMsg: 'موعد تسليم قريب: {s}', thisWeek: 'هذا الأسبوع', student: 'طالب', reminders: 'التذكيرات', one_reminders: 'تذكير', snooze: 'غفوة ١٠ دقائق', markDone: 'تم', inMin: 'بعد {n} دقيقة', inHrs: 'بعد {n} ساعة', remDue: 'حان وقت التذكير!', major: 'مجال الدراسة', majorPh: 'مثال: علوم الحاسب', motTitle: 'تحفيز اليوم', another: 'رسالة أخرى',
    obTitle: 'مرحباً بك في الطالب الذكي 👋', obSub: 'عرّفنا بنفسك لنخصص لك رسائل التحفيز اليومية.', obGo: 'ابدأ', obWelcome: 'أهلاً بك يا {n}!',
    quotes: [
      "{n}، كل ساعة تستثمرها اليوم في {m} تبني المحترف الذي ستكونه غداً.",
      "سعيد برؤيتك يا {n}! خطوات صغيرة كل يوم في {m} أفضل من المذاكرة في اللحظة الأخيرة.",
      "اخترت {m} لسبب يا {n}. ذكّر نفسك به ثم افتح كتابك.",
      "ركّز ٢٥ دقيقة فقط يا {n}، ومستقبلك في {m} سيشكرك.",
      "الانضباط يتفوق على الحماس يا {n}. اجتهد في {m} اليوم حتى لو كان الأمر صعباً.",
      "كل خبراء {m} بدأوا من حيث أنت الآن يا {n}. استمر!",
      "إنجاز مهمة واحدة اليوم يا {n} يعني قلقاً أقل غداً. أنت قادر!",
      "ثق بنفسك يا {n}، فجهدك في {m} يصنع فرقاً بالفعل.",
      "استرح عند الحاجة يا {n}، لكن لا تستسلم أبداً. {m} تستحق.",
      "اليوم يوم رائع لتتعلم شيئاً جديداً في {m} يا {n}!",
      "الاستمرارية قوتك الخارقة يا {n}. ذاكر {m} قليلاً كل يوم وانتظر النتائج.",
      "أهدافك في {m} أقرب مما تتخيل يا {n}. واصل الدفع!"
    ] }
};
let S, lang = 'en', page = 'dashboard', charts = [], wk = 0, F = { q: '', st: 'all', pr: 'all', sj: 'all' };
const t = k => T[lang][k] ?? T.en[k] ?? k;
const L = v => (v && typeof v === 'object') ? (v[lang] || v.en) : v;   // supports {en,ar} demo values and plain strings

/* ===== Data ===== */
function seed() {
  const sub = [
    ['s1', b('Database', 'قواعد البيانات'), 'CS301', b('Dr. Ahmed Hassan', 'د. أحمد حسن'), '#6366f1', b('Relational model, SQL and normalization.', 'النموذج العلائقي ولغة SQL والتطبيع.')],
    ['s2', b('Web Programming', 'برمجة الويب'), 'CS312', b('Dr. Mona Samir', 'د. منى سمير'), '#06b6d4', b('HTML, CSS, JavaScript and web apps.', 'لغات HTML وCSS وJavaScript وتطبيقات الويب.')],
    ['s3', b('Operating Systems', 'نظم التشغيل'), 'CS321', b('Dr. Omar Khaled', 'د. عمر خالد'), '#f59e0b', b('Processes, memory and file systems.', 'العمليات والذاكرة وأنظمة الملفات.')],
    ['s4', b('Software Engineering', 'هندسة البرمجيات'), 'SE305', b('Dr. Laila Nabil', 'د. ليلى نبيل'), '#ec4899', b('Requirements, UML and agile methods.', 'تحليل المتطلبات ولغة UML والمنهجيات الرشيقة.')],
    ['s5', b('Data Structures', 'هياكل البيانات'), 'CS202', b('Dr. Youssef Adel', 'د. يوسف عادل'), '#22c55e', b('Lists, trees, graphs and complexity.', 'القوائم والأشجار والرسوم البيانية والتعقيد.')]
  ].map(([id, name, code, instructor, color, desc]) => ({ id, name, code, instructor, semester: 'fall', color, desc }));
  const tk = (id, subject, title, due, priority, status, desc) => ({ id, subject, title, due, priority, status, desc, ...(status === 'completed' ? { doneAt: due } : {}) });
  const ses = (id, subject, date, start, end, notes, done) => ({ id, subject, date, start, end, notes, done });
  return {
    settings: { lang: 'en', theme: 'light', name: '', major: '', semester: 'fall', notify: true }, subjects: sub,
    reminders: [
      { id: 'r1', title: b('Review database notes', 'راجع ملاحظات قواعد البيانات'), ...at(1), done: false, notified: false },
      { id: 'r2', title: b('Submit the ER diagram', 'سلّم واجب مخطط ER'), subject: 's1', ...at(180), done: false, notified: false }
    ],
    tasks: [
      tk('t1', 's1', b('ER diagram assignment', 'واجب مخطط الكيانات والعلاقات'), add(2), 'high', 'pending', b('Design an ER diagram for a library system.', 'تصميم مخطط ER لنظام مكتبة.')),
      tk('t2', 's2', b('Build a portfolio website', 'بناء موقع شخصي'), add(5), 'medium', 'pending', b('Responsive site with three pages.', 'موقع متجاوب من ثلاث صفحات.')),
      tk('t3', 's3', b('Process scheduling report', 'تقرير جدولة العمليات'), add(-1), 'high', 'pending', b('Compare FCFS, SJF and Round Robin.', 'مقارنة FCFS وSJF وRound Robin.')),
      tk('t4', 's4', b('UML use-case diagrams', 'مخططات حالات الاستخدام'), add(0), 'medium', 'pending', b('Draw use cases for the course project.', 'رسم حالات الاستخدام لمشروع المادة.')),
      tk('t5', 's5', b('Linked list lab', 'معمل القوائم المترابطة'), add(-3), 'low', 'completed', b('Implement a singly linked list.', 'تنفيذ قائمة مترابطة أحادية.')),
      tk('t6', 's1', b('SQL practice sheet', 'ورقة تدريب SQL'), add(-6), 'medium', 'completed', b('Joins and subqueries.', 'الربط والاستعلامات الفرعية.'))
    ],
    exams: [
      { id: 'e1', subject: 's1', date: add(6), time: '10:00', loc: b('Hall B2', 'قاعة ب٢'), notes: b('Chapters 1–5.', 'الفصول من ١ إلى ٥.') },
      { id: 'e2', subject: 's2', date: add(12), time: '12:00', loc: b('Lab 4', 'معمل ٤'), notes: b('Practical exam.', 'امتحان عملي.') },
      { id: 'e3', subject: 's5', date: add(20), time: '09:00', loc: b('Hall A1', 'قاعة أ١'), notes: b('Trees and graphs.', 'الأشجار والرسوم البيانية.') }
    ],
    sessions: [
      ses('p1', 's1', add(-1), '16:00', '18:00', b('Review normalization', 'مراجعة التطبيع'), true),
      ses('p2', 's2', add(0), '14:00', '16:30', b('Work on portfolio', 'العمل على الموقع الشخصي'), false),
      ses('p3', 's3', add(1), '18:00', '20:00', b('Scheduling algorithms', 'خوارزميات الجدولة'), false),
      ses('p4', 's5', add(2), '17:00', '19:00', b('Practice tree problems', 'حل مسائل الأشجار'), false)
    ],
    notes: [
      { id: 'n1', subject: 's1', title: b('Normalization forms', 'صيغ التطبيع'), content: b('1NF: atomic values. 2NF: no partial dependency. 3NF: no transitive dependency.', 'الصيغة الأولى: قيم ذرية. الثانية: لا اعتماد جزئي. الثالثة: لا اعتماد متعدٍّ.'), ts: Date.now() - 3e5 },
      { id: 'n2', subject: 's2', title: b('Flexbox vs Grid', 'Flexbox مقابل Grid'), content: b('Flexbox is one-dimensional; Grid is two-dimensional.', 'Flexbox أحادي البعد بينما Grid ثنائي الأبعاد.'), ts: Date.now() - 2e5 },
      { id: 'n3', subject: 's3', title: b('Deadlock conditions', 'شروط الجمود'), content: b('Mutual exclusion, hold and wait, no preemption, circular wait.', 'الاستبعاد المتبادل والاحتجاز والانتظار وعدم الاستباق والانتظار الدائري.'), ts: Date.now() - 1e5 }
    ]
  };
}
function load() {
  try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && Array.isArray(d.subjects)) { d.settings = { ...seed().settings, ...d.settings }; ['tasks', 'exams', 'sessions', 'notes', 'reminders'].forEach(k => d[k] = d[k] || []); return d; } } catch (e) { }
  const d = seed(); localStorage.setItem(KEY, JSON.stringify(d)); return d;
}
const save = () => localStorage.setItem(KEY, JSON.stringify(S));
const subj = id => S.subjects.find(s => s.id === id);
const sname = id => subj(id) ? L(subj(id).name) : t('none');
const scol = id => col(subj(id)?.color);
const chip = id => `<span class="dot" style="background:${scol(id)}"></span>${esc(sname(id))}`;

/* ===== UI utilities ===== */
function toast(m, ty = 'ok') { const d = document.createElement('div'); d.className = 'toast ' + ty; d.textContent = m; $('#toasts').append(d); setTimeout(() => d.remove(), 3500); }
const M = $('#modal');
const show = h => { M.innerHTML = `<div class="box">${h}</div>`; M.classList.remove('hidden'); icons(); };
let locked = false, mv = 0;
const hide = () => { if (!locked) M.classList.add('hidden'); };
const motCard = () => {
  const q = t('quotes'), d = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
  const msg = q[(d + mv) % q.length].replace(/\{n\}/g, () => esc(S.settings.name)).replace(/\{m\}/g, () => esc(S.settings.major));
  return `<section class="card mot"><i data-lucide="sparkles"></i><div class="grow"><small>${t('motTitle')}</small><p>${msg}</p></div><button class="btn ghost sm" data-a="mot">${t('another')}</button></section>`;
};
function onboard() {
  locked = true;
  show(`<h2>${t('obTitle')}</h2><p class="mut" style="margin-bottom:14px">${t('obSub')}</p><form id="ob" novalidate>
  <label class="fld" data-k="name">${t('displayName')} *<input name="name" maxlength="40" value="${esc(S.settings.name)}"><small class="err"></small></label>
  <label class="fld" data-k="major">${t('major')} *<input name="major" maxlength="60" placeholder="${t('majorPh')}" value="${esc(S.settings.major)}"><small class="err"></small></label>
  <div class="fa"><button type="button" class="btn ghost sm" data-a="oblang">${lang === 'ar' ? 'English' : 'العربية'}</button><button class="btn">${t('obGo')}</button></div></form>`);
  $('#ob').onsubmit = e => {
    e.preventDefault();
    const fd = new FormData(e.target), v = { name: String(fd.get('name')).trim(), major: String(fd.get('major')).trim() }; let ok = true;
    ['name', 'major'].forEach(k => { $(`[data-k=${k}] .err`, e.target).textContent = v[k] ? '' : t('required'); if (!v[k]) ok = false; });
    if (!ok) return;
    Object.assign(S.settings, v); save(); locked = false; hide(); toast(t('obWelcome').replace('{n}', v.name)); render();
  };
}
M.onclick = e => { if (e.target === M) hide(); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') hide(); });
const empty = ic => `<div class="empty"><i data-lucide="${ic}"></i><p>${t('empty')}</p></div>`;
const acts = (c, id) => `<span class="wkn"><button class="ab" data-a="edit" data-c="${c}" data-i="${id}" title="${t('edit')}"><i data-lucide="pencil"></i></button><button class="ab d" data-a="del" data-c="${c}" data-i="${id}" title="${t('del')}"><i data-lucide="trash-2"></i></button></span>`;
const hd = (k, c) => `<div class="ph"><h1>${t(k)}</h1>${c ? `<button class="btn" data-a="add" data-c="${c}"><i data-lucide="plus"></i>${t('add')}</button>` : ''}</div>`;
const bar = extra => `<div class="bar"><div class="sbox"><i data-lucide="search"></i><input id="q" placeholder="${t('search')}" value="${esc(F.q)}"></div>${extra || ''}</div>`;
const sel = (id, opts, v) => `<select id="${id}">${opts.map(([a, l]) => `<option value="${esc(a)}"${a === v ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
const subOpt = () => S.subjects.map(s => [s.id, L(s.name)]);

/* ===== Forms (generic CRUD) ===== */
const LB = { notes: 'fNotes' };
const CFG = {
  subjects: { f: [['name', 'text', 1], ['code', 'text', 1], ['instructor', 'text'], ['semester', 'select', 1, () => SEM.map(v => [v, t('sem_' + v)])], ['color', 'color'], ['desc', 'textarea']], d: () => ({ color: '#6366f1', semester: S.settings.semester }) },
  tasks: { f: [['title', 'text', 1], ['subject', 'select', 1, subOpt], ['due', 'date', 1], ['priority', 'select', 1, () => PR.map(v => [v, t(v)])], ['status', 'select', 1, () => [['pending', t('pending')], ['completed', t('completed')]]], ['desc', 'textarea']], d: () => ({ priority: 'medium', status: 'pending', due: today() }) },
  exams: { f: [['subject', 'select', 1, subOpt], ['date', 'date', 1], ['time', 'time', 1], ['loc', 'text'], ['notes', 'textarea']], d: () => ({ date: add(7), time: '10:00' }) },
  sessions: { f: [['subject', 'select', 1, subOpt], ['date', 'date', 1], ['start', 'time', 1], ['end', 'time', 1], ['notes', 'textarea']], d: () => ({ date: today(), start: '16:00', end: '18:00' }) },
  notes: { f: [['title', 'text', 1], ['subject', 'select', 0, () => [['', t('none')], ...subOpt()]], ['content', 'textarea', 1]], d: () => ({}) },
  reminders: { f: [['title', 'text', 1], ['date', 'date', 1], ['time', 'time', 1], ['subject', 'select', 0, () => [['', t('none')], ...subOpt()]]], d: () => at(30) }
};
function openForm(c, id) {
  const cf = CFG[c], it = id ? S[c].find(x => x.id === id) : null, v = it || cf.d();
  if (['tasks', 'exams', 'sessions'].includes(c) && !S.subjects.length) return toast(t('needSubject'), 'warn');
  const fields = cf.f.map(([k, ty, r, o]) => {
    const val = L(v[k]) ?? '', lb = t(LB[k] || k) + (r ? ' *' : '');
    let inp;
    if (ty === 'select') inp = `<select name="${k}">${o().map(([a, l]) => `<option value="${esc(a)}"${a === val ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
    else if (ty === 'textarea') inp = `<textarea name="${k}" rows="4">${esc(val)}</textarea>`;
    else inp = `<input name="${k}" type="${ty}" value="${esc(val)}">`;
    return `<label class="fld" data-k="${k}">${lb}${inp}<small class="err"></small></label>`;
  }).join('');
  show(`<h2>${t(it ? 'edit' : 'add')} ${t('one_' + c)}</h2><form id="f" novalidate>${fields}<div class="fa"><button type="button" class="btn ghost" data-a="close">${t('cancel')}</button><button class="btn">${t('save')}</button></div></form>`);
  $('#f').onsubmit = e => {
    e.preventDefault();
    const fd = new FormData(e.target), o = {}; let ok = true;
    $$('.err', e.target).forEach(x => x.textContent = '');
    const fail = (k, m) => { ok = false; $(`[data-k="${k}"] .err`, e.target).textContent = m; };
    cf.f.forEach(([k, , r]) => { o[k] = String(fd.get(k) || '').trim(); if (r && !o[k]) fail(k, t('required')); });
    if (ok && c === 'sessions' && o.end <= o.start) fail('end', t('endErr'));
    if (!ok) return;
    let x = it;
    if (x) Object.assign(x, o); else { x = { id: uid(), ...o }; S[c].push(x); }
    if (c === 'tasks') { if (x.status === 'completed') x.doneAt = x.doneAt || today(); else delete x.doneAt; }
    if (c === 'notes') x.ts = Date.now();
    if (c === 'sessions' && !it) x.done = false;
    if (c === 'reminders') { x.done = false; x.notified = false; if (window.Notification && Notification.permission === 'default') Notification.requestPermission(); }
    save(); hide(); toast(t(it ? 'updated' : 'added')); render();
  };
}
function viewSubject(id) {
  const s = subj(id); if (!s) return;
  const li = (a, f) => a.length ? `<ul style="padding-inline-start:18px;margin:6px 0 12px">${a.map(f).join('')}</ul>` : `<p class="mut">—</p>`;
  show(`<h2 style="color:${col(s.color)}">${esc(L(s.name))}</h2><small>${esc(s.code)} · ${t('sem_' + s.semester)}${s.instructor ? ' · ' + esc(L(s.instructor)) : ''}</small><p class="mut" style="margin:10px 0">${esc(L(s.desc))}</p>
  <h3>${t('tasks')}</h3>${li(S.tasks.filter(x => x.subject === id), x => `<li>${esc(L(x.title))} <small>${x.due} · ${t(x.status)}</small></li>`)}
  <h3>${t('exams')}</h3>${li(S.exams.filter(x => x.subject === id), x => `<li>${x.date} ${x.time}</li>`)}
  <h3>${t('notes')}</h3>${li(S.notes.filter(x => x.subject === id), x => `<li>${esc(L(x.title))}</li>`)}
  <div class="fa"><button class="btn ghost" data-a="close">${t('cancel')}</button></div>`);
}

/* ===== Charts ===== */
function mk(id, type, labels, data, color, label) {
  const el = document.getElementById(id); if (!el || !window.Chart) return;
  charts.push(new Chart(el, { type, data: { labels, datasets: [{ label, data, backgroundColor: color, borderColor: color, tension: .35, borderRadius: 6 }] },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: type === 'doughnut' } }, scales: type === 'doughnut' ? {} : { y: { beginAtZero: true } } } }));
}
const wkDates = (o = wk) => { const d = new Date(); d.setDate(d.getDate() - ((d.getDay() + 1) % 7) + o * 7); return [...Array(7)].map((_, i) => { const x = new Date(d); x.setDate(d.getDate() + i); return iso(x); }); };
const dayNames = () => [...Array(7)].map((_, i) => t('d' + i));
const weekHours = () => wkDates(0).map(d => S.sessions.filter(x => x.date === d).reduce((a, x) => a + hrs(x), 0));

/* ===== Row/card renderers ===== */
const taskRow = x => {
  const dn = x.status === 'completed', od = !dn && daysTo(x.due) < 0;
  return `<div class="row${dn ? ' done' : ''}${od ? ' od' : ''}"><button class="chk" data-a="tog" data-i="${x.id}"><i data-lucide="${dn ? 'check-circle-2' : 'circle'}"></i></button><div class="grow"><b>${esc(L(x.title))}</b><small>${chip(x.subject)} · ${x.due}</small></div>${od ? `<span class="tag red">${t('overdue')}</span>` : ''}<span class="tag ${x.priority}">${t(x.priority)}</span>${acts('tasks', x.id)}</div>`;
};
const subCard = s => `<div class="card" style="--c:${col(s.color)}"><div class="strip"></div><div class="row0"><h3>${esc(L(s.name))}</h3>${acts('subjects', s.id)}</div><small>${esc(s.code)} · ${t('sem_' + s.semester)}${s.instructor ? ' · ' + esc(L(s.instructor)) : ''}</small><p>${esc(L(s.desc))}</p><button class="btn ghost sm" data-a="view" data-i="${s.id}">${S.tasks.filter(x => x.subject === s.id).length} ${t('tasks')}</button></div>`;
const examCard = x => {
  const d = daysTo(x.date), past = d < 0, cd = past ? '—' : d === 0 ? t('today') : d === 1 ? t('tomorrow') : t('inDays').replace('{n}', d);
  return `<div class="card exam${past ? ' past' : ''}" style="--c:${scol(x.subject)}"><div class="strip"></div><div class="row0"><h3>${esc(sname(x.subject))}</h3>${acts('exams', x.id)}</div><div class="cd">${cd}</div><small><i data-lucide="calendar"></i>${x.date} · ${esc(x.time)}</small>${x.loc ? `<small><i data-lucide="map-pin"></i>${esc(L(x.loc))}</small>` : ''}<p>${esc(L(x.notes))}</p></div>`;
};
const noteCard = x => `<div class="card" style="--c:${scol(x.subject)}"><div class="strip"></div><div class="row0"><h3>${esc(L(x.title))}</h3>${acts('notes', x.id)}</div><small>${chip(x.subject)}</small><p>${esc(L(x.content))}</p></div>`;
const byD = (a, c) => (a.date + a.time > c.date + c.time ? 1 : -1);
const at = m => { const d = new Date(Date.now() + m * 6e4); return { date: iso(d), time: String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') }; };
const remRow = x => {
  const m = Math.round((new Date(x.date + 'T' + x.time) - Date.now()) / 6e4), od = !x.done && m < 0;
  const w = m < 60 ? t('inMin').replace('{n}', m) : m < 1440 ? t('inHrs').replace('{n}', Math.round(m / 60)) : t('inDays').replace('{n}', daysTo(x.date));
  return `<div class="row${x.done ? ' done' : ''}${od ? ' od' : ''}"><button class="chk" data-a="rdone" data-i="${x.id}"><i data-lucide="${x.done ? 'check-circle-2' : 'bell'}"></i></button><div class="grow"><b>${esc(L(x.title))}</b><small>${x.subject ? chip(x.subject) + ' · ' : ''}${x.date} · ${esc(x.time)}</small></div>${x.done ? '' : od ? `<span class="tag red">${t('overdue')}</span>` : `<span class="tag">${w}</span>`}${acts('reminders', x.id)}</div>`;
};
function beep() { try { const a = new (window.AudioContext || window.webkitAudioContext)(), o = a.createOscillator(), g = a.createGain(); o.connect(g); g.connect(a.destination); o.frequency.value = 880; g.gain.setValueAtTime(.15, a.currentTime); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + .6); o.start(); o.stop(a.currentTime + .6); } catch (e) { } }

/* ===== Pages ===== */
const PAGES = {
  dashboard() {
    const pend = S.tasks.filter(x => x.status !== 'completed'), done = S.tasks.length - pend.length;
    const up = S.exams.filter(x => daysTo(x.date) >= 0).sort(byD), pct = S.tasks.length ? Math.round(done / S.tasks.length * 100) : 0;
    const st = [['book-open', S.subjects.length, 'totalSubjects'], ['clock', pend.length, 'pendingTasks'], ['file-text', up.length, 'upcomingExams'], ['check-circle-2', done, 'completedTasks'], ['trending-up', pct + '%', 'progress']];
    const mini = x => `<div class="mini"><b>${esc(L(x.title))}</b><small>${esc(sname(x.subject))} · ${x.due}</small></div>`;
    const sec = (k, h) => `<section class="card"><h3>${t(k)}</h3>${h || `<p class="mut">${t('empty')}</p>`}</section>`;
    const td = pend.filter(x => daysTo(x.due) <= 0), dl = [...pend].sort((a, c) => a.due > c.due ? 1 : -1).slice(0, 4), nm = [...S.notes].sort((a, c) => c.ts - a.ts).slice(0, 3), rm = S.reminders.filter(x => !x.done).sort(byD).slice(0, 4);
    return [`<div class="ph"><div><h1>${t('welcome')}${S.settings.name ? ', ' + esc(S.settings.name) : ''} 👋</h1><p class="mut">${t('welcomeSub')}</p></div></div>
    ${motCard()}
    <div class="stats">${st.map(([ic, v, k]) => `<div class="card stat"><i data-lucide="${ic}"></i><div><b>${v}</b><small>${t(k)}</small></div></div>`).join('')}</div>
    <div class="two"><section class="card"><h3>${t('weeklyStudy')}</h3><div class="cv"><canvas id="c1"></canvas></div></section><section class="card"><h3>${t('taskProgress')}</h3><div class="cv"><canvas id="c2"></canvas></div></section></div>
    <div class="three">${sec('todayTasks', td.map(mini).join(''))}${sec('deadlines', dl.map(mini).join(''))}${sec('reminders', rm.map(x => `<div class="mini"><b>${esc(L(x.title))}</b><small>${x.date} · ${esc(x.time)}</small></div>`).join(''))}</div>
    <div class="two">
    ${sec('upcomingExams', up.slice(0, 3).map(x => `<div class="mini"><b>${esc(sname(x.subject))}</b><small>${x.date} · ${esc(x.time)}</small></div>`).join(''))}
    ${sec('recentNotes', nm.map(x => `<div class="mini"><b>${esc(L(x.title))}</b><small>${esc(sname(x.subject))}</small></div>`).join(''))}</div>`,
    () => { mk('c1', 'bar', dayNames(), weekHours(), '#6366f1', t('hrs')); mk('c2', 'doughnut', [t('completed'), t('pending')], [done, pend.length], ['#22c55e', '#f59e0b']); }];
  },
  subjects() {
    const fill = () => { const q = F.q.toLowerCase(), r = S.subjects.filter(s => [L(s.name), s.code, L(s.instructor)].join(' ').toLowerCase().includes(q)); $('#list').innerHTML = r.length ? r.map(subCard).join('') : empty('book-open'); icons(); };
    return [hd('subjects', 'subjects') + bar() + '<div id="list" class="grid"></div>', fill];
  },
  tasks() {
    const fill = () => {
      const q = F.q.toLowerCase(), r = S.tasks.filter(x => (F.st === 'all' || x.status === F.st) && (F.pr === 'all' || x.priority === F.pr) && [L(x.title), L(x.desc)].join(' ').toLowerCase().includes(q)).sort((a, c) => a.due > c.due ? 1 : -1);
      $('#list').innerHTML = r.length ? r.map(taskRow).join('') : empty('check-square'); icons();
    };
    return [hd('tasks', 'tasks') + bar(sel('st', [['all', t('all')], ['pending', t('pending')], ['completed', t('completed')]], F.st) + sel('pr', [['all', t('all')], ...PR.map(v => [v, t(v)])], F.pr)) + '<div id="list"></div>', fill];
  },
  exams() {
    const r = [...S.exams].sort(byD), up = r.filter(x => daysTo(x.date) >= 0), past = r.filter(x => daysTo(x.date) < 0);
    return [hd('exams', 'exams') + `<div class="grid">${r.length ? [...up, ...past].map(examCard).join('') : empty('file-text')}</div>`];
  },
  planner() {
    const ds = wkDates(), n = dayNames();
    return [hd('planner', 'sessions') + `<div class="ph"><span class="wkn"><button class="icon" data-a="wk" data-i="-1"><i data-lucide="${lang === 'ar' ? 'chevron-right' : 'chevron-left'}"></i></button><b>${ds[0]} → ${ds[6]}</b><button class="icon" data-a="wk" data-i="1"><i data-lucide="${lang === 'ar' ? 'chevron-left' : 'chevron-right'}"></i></button>${wk ? `<button class="btn ghost sm" data-a="wk" data-i="0">${t('thisWeek')}</button>` : ''}</span></div>
    <div class="pl">${ds.map((d, i) => `<div class="day${d === today() ? ' now' : ''}"><h4>${n[i]}<small>${d.slice(5)}</small></h4>${S.sessions.filter(x => x.date === d).sort((a, c) => a.start > c.start ? 1 : -1).map(x => `<div class="ses${x.done ? ' ok' : ''}" style="--c:${scol(x.subject)}"><b>${esc(sname(x.subject))}</b><small>${esc(x.start)} – ${esc(x.end)}</small><small>${esc(L(x.notes))}</small><div class="sa"><button class="ab" data-a="sdone" data-i="${x.id}"><i data-lucide="${x.done ? 'check-circle-2' : 'circle'}"></i></button>${acts('sessions', x.id)}</div></div>`).join('')}</div>`).join('')}</div>`];
  },
  notes() {
    const fill = () => {
      const q = F.q.toLowerCase(), r = S.notes.filter(x => (F.sj === 'all' || x.subject === F.sj) && [L(x.title), L(x.content)].join(' ').toLowerCase().includes(q)).sort((a, c) => c.ts - a.ts);
      $('#list').innerHTML = r.length ? r.map(noteCard).join('') : empty('sticky-note'); icons();
    };
    return [hd('notes', 'notes') + bar(sel('sj', [['all', t('all')], ...subOpt()], F.sj)) + '<div id="list" class="grid"></div>', fill];
  },
  reminders() {
    const fill = () => { const r = [...S.reminders].sort(byD); $('#list').innerHTML = r.length ? [...r.filter(x => !x.done), ...r.filter(x => x.done)].map(remRow).join('') : empty('bell'); icons(); };
    return [hd('reminders', 'reminders') + '<div id="list"></div>', fill];
  },
  reports() {
    const done = S.tasks.filter(x => x.status === 'completed'), pct = S.tasks.length ? Math.round(done.length / S.tasks.length * 100) : 0;
    const sd = S.sessions.filter(x => x.done).length, th = S.sessions.filter(x => x.done).reduce((a, x) => a + hrs(x), 0);
    const st = [['percent', pct + '%', 'completedPct'], ['clock', S.tasks.length - done.length, 'pendingTasks'], ['check-circle-2', sd + '/' + S.sessions.length, 'sessionsDone'], ['timer', th.toFixed(1), 'totalHours']];
    const loc = lang === 'ar' ? 'ar-EG' : 'en-US', mo = [...Array(6)].map((_, i) => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - 5 + i); return d; });
    return [hd('reports') + `<div class="stats">${st.map(([ic, v, k]) => `<div class="card stat"><i data-lucide="${ic}"></i><div><b>${v}</b><small>${t(k)}</small></div></div>`).join('')}</div>
    <div class="two"><section class="card"><h3>${t('subjDist')}</h3><div class="cv"><canvas id="r1"></canvas></div></section><section class="card"><h3>${t('weeklyStudy')}</h3><div class="cv"><canvas id="r2"></canvas></div></section></div>
    <section class="card"><h3>${t('monthly')}</h3><div class="cv"><canvas id="r3"></canvas></div></section>`,
    () => {
      mk('r1', 'doughnut', S.subjects.map(s => L(s.name)), S.subjects.map(s => S.tasks.filter(x => x.subject === s.id).length), S.subjects.map(s => col(s.color)));
      mk('r2', 'bar', dayNames(), weekHours(), '#8b5cf6', t('hrs'));
      mk('r3', 'line', mo.map(d => d.toLocaleDateString(loc, { month: 'short' })), mo.map(d => done.filter(x => (x.doneAt || x.due).slice(0, 7) === iso(d).slice(0, 7)).length), '#6366f1', t('doneTasks'));
    }];
  },
  settings() {
    const s = S.settings;
    return [hd('settings') + `<div class="card set"><label class="fld">${t('language')}<select data-s="lang"><option value="en"${lang === 'en' ? ' selected' : ''}>English</option><option value="ar"${lang === 'ar' ? ' selected' : ''}>العربية</option></select></label>
    <label class="fld">${t('displayName')}<input data-s="name" maxlength="40" value="${esc(s.name)}"></label>
    <label class="fld">${t('major')}<input data-s="major" maxlength="60" value="${esc(s.major)}"></label>
    <label class="fld">${t('semester')}<select data-s="semester">${SEM.map(v => `<option value="${v}"${s.semester === v ? ' selected' : ''}>${t('sem_' + v)}</option>`).join('')}</select></label>
    <label class="sw"><input type="checkbox" data-s="theme"${s.theme === 'dark' ? ' checked' : ''}>${t('theme')}</label>
    <label class="sw"><input type="checkbox" data-s="notify"${s.notify ? ' checked' : ''}>${t('notif')}</label>
    <div class="acts2"><button class="btn ghost" data-a="reset">${t('resetDemo')}</button><button class="btn danger" data-a="clear">${t('clearAll')}</button></div></div>`];
  }
};
const NAV = [['dashboard', 'layout-dashboard'], ['subjects', 'book-open'], ['tasks', 'check-square'], ['exams', 'file-text'], ['planner', 'calendar-days'], ['reminders', 'bell'], ['notes', 'sticky-note'], ['reports', 'bar-chart-3'], ['settings', 'settings']];

function render() {
  charts.forEach(c => c.destroy()); charts = [];
  if (window.Chart) Chart.defaults.borderColor = S.settings.theme === 'dark' ? '#1f1f24' : '#e4e7f1', Chart.defaults.color = getComputedStyle(document.body).getPropertyValue('--mut').trim() || '#64748b';
  $('#nav').innerHTML = NAV.map(([k, ic]) => `<button class="${k === page ? 'on' : ''}" data-a="nav" data-i="${k}"><i data-lucide="${ic}"></i>${t(k)}</button>`).join('');
  const [html, after] = PAGES[page]();
  $('#main').innerHTML = html;
  if (after) after();
  badge();
  const nm = S.settings.name || t('student');
  $('#me').innerHTML = `<div class="av">${esc(nm[0].toUpperCase())}</div><div><b>${esc(nm)}</b><small>${esc(S.settings.major)} · ${t('sem_' + S.settings.semester)}</small></div>`;
  $$('#q,#st,#pr,#sj').forEach(el => el.oninput = () => { F[el.id] = el.value; PAGES[page]()[1](); });
  icons();
}
function applyLang() { const h = document.documentElement; h.lang = lang; h.dir = lang === 'ar' ? 'rtl' : 'ltr'; $('#lang').textContent = lang === 'ar' ? 'English' : 'العربية'; $('#appname').textContent = lang === 'ar' ? 'الطالب الذكي' : 'Smart Student'; document.title = $('#appname').textContent; }
function applyTheme() { const d = S.settings.theme === 'dark'; document.documentElement.dataset.theme = S.settings.theme; $('#theme').innerHTML = `<i data-lucide="${d ? 'sun' : 'moon'}"></i>`; icons(); }
function setLang(v) { lang = S.settings.lang = v; applyLang(); save(); render(); }

/* ===== Events ===== */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]'); if (!el) return;
  const { a, c, i } = el.dataset;
  if (a === 'nav') { page = i; F = { q: '', st: 'all', pr: 'all', sj: 'all' }; $('#side').classList.remove('open'); render(); }
  else if (a === 'add') openForm(c);
  else if (a === 'edit') openForm(c, i);
  else if (a === 'del') { if (confirm(t('confirmDel'))) { S[c] = S[c].filter(x => x.id !== i); save(); toast(t('deleted')); render(); } }
  else if (a === 'tog') { const x = S.tasks.find(x => x.id === i); if (x.status === 'completed') { x.status = 'pending'; delete x.doneAt; } else { x.status = 'completed'; x.doneAt = today(); } save(); toast(t('updated')); render(); }
  else if (a === 'sdone') { const x = S.sessions.find(x => x.id === i); x.done = !x.done; save(); render(); }
  else if (a === 'rdone') { const x = S.reminders.find(x => x.id === i); x.done = !x.done; save(); el.closest('.toast')?.remove(); render(); }
  else if (a === 'snooze') { const x = S.reminders.find(x => x.id === i); Object.assign(x, at(10), { notified: false, done: false }); save(); el.closest('.toast')?.remove(); toast(t('updated')); render(); }
  else if (a === 'mot') { mv++; render(); }
  else if (a === 'oblang') { locked = false; setLang(lang === 'en' ? 'ar' : 'en'); onboard(); }
  else if (a === 'view') viewSubject(i);
  else if (a === 'wk') { wk = i === '0' ? 0 : wk + +i; render(); }
  else if (a === 'close') hide();
  else if (a === 'reset') { if (confirm(t('confirmReset'))) { const st = S.settings; S = seed(); S.settings = st; save(); toast(t('updated')); render(); } }
  else if (a === 'clear') { if (confirm(t('confirmClear'))) { S = { settings: S.settings, subjects: [], tasks: [], exams: [], sessions: [], notes: [], reminders: [] }; save(); toast(t('deleted')); render(); } }
});
document.addEventListener('change', e => {
  const k = e.target.dataset.s; if (!k) return;
  const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
  if (k === 'lang') return setLang(v);
  if (k === 'theme') { S.settings.theme = v ? 'dark' : 'light'; applyTheme(); save(); return render(); }
  if ((k === 'name' || k === 'major') && !v.trim()) { e.target.value = S.settings[k] || ''; return toast(t('required'), 'warn'); }
  S.settings[k] = typeof v === 'string' ? v.trim() : v; save(); toast(t('updated')); if (k === 'name' || k === 'major') render();
});
$('#lang').onclick = () => setLang(lang === 'en' ? 'ar' : 'en');
$('#theme').onclick = () => { S.settings.theme = S.settings.theme === 'dark' ? 'light' : 'dark'; applyTheme(); save(); render(); };
$('#menu').onclick = () => $('#side').classList.toggle('open');
$('#bell').onclick = () => { page = 'reminders'; F = { q: '', st: 'all', pr: 'all', sj: 'all' }; render(); };

/* ===== Notifications & boot ===== */
function alerts() {
  let d = 0; const q = (m, ty) => setTimeout(() => toast(m, ty), 600 + d++ * 700);
  const o = S.tasks.filter(x => x.status !== 'completed' && daysTo(x.due) < 0).length;
  if (o) q(t('overdueMsg').replace('{n}', o), 'err');
  S.exams.filter(x => { const n = daysTo(x.date); return n >= 0 && n <= 3; }).forEach(x => q(t('examMsg').replace('{s}', sname(x.subject)), 'warn'));
  S.tasks.filter(x => x.status !== 'completed' && daysTo(x.due) >= 0 && daysTo(x.due) <= 2).forEach(x => q(t('dueMsg').replace('{s}', L(x.title)), 'warn'));
}
S = load(); lang = S.settings.lang === 'ar' ? 'ar' : 'en';
applyLang(); applyTheme(); render();
if (!S.settings.name || !S.settings.major) onboard();
if (S.settings.notify) alerts();
function badge() { $('#bell').dataset.n = S.reminders.filter(x => !x.done).length || ''; }
function fireRem(r) {
  beep();
  const d = document.createElement('div'); d.className = 'toast rem';
  d.innerHTML = `<b><i data-lucide="bell-ring"></i> ${t('remDue')}</b><p>${esc(L(r.title))}</p><div class="wkn"><button class="btn sm" data-a="rdone" data-i="${r.id}">${t('markDone')}</button><button class="btn ghost sm" data-a="snooze" data-i="${r.id}">${t('snooze')}</button></div>`;
  $('#toasts').append(d); icons();
  if (window.Notification && Notification.permission === 'granted') new Notification(t('remDue'), { body: L(r.title) });
}
function checkRem() {
  const n = today() + ' ' + new Date().toTimeString().slice(0, 5); let hit = false;
  S.reminders.forEach(r => { if (!r.done && !r.notified && r.date + ' ' + r.time <= n) { r.notified = hit = true; fireRem(r); } });
  if (hit) { save(); if (['dashboard', 'reminders'].includes(page)) render(); }
}
setInterval(checkRem, 15000); setTimeout(checkRem, 1500);
