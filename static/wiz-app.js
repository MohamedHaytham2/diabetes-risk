const T = {
  en: {
    tagline: 'the diabetes risk, one question at a time',
    of: 'Question {n} of {total}',
    next: 'Next',
    back: 'Back',
    see: 'See the number',
    again: 'Start over',
    kbd: 'Enter for next, arrow left to go back',
    cap: 'Your risk',
    note: 'One in seven adults in the survey has diabetes, so the middle of the ladder is already busy.',
    whatmoves: 'What moves it',
    nodrivers: 'Nothing you answered is pushing the score up.',
    fauc: 'ROC AUC on held-out adults',
    ftop: 'of cases in the top tenth',
    flift: 'lift over the base rate',
    fine: 'A survey model, not a diagnosis. It reads a pattern in 253,680 answers; it cannot see your blood.',
    bands: { low: 'Low', watch: 'Worth a check', high: 'High' },
    drops: 'would take it to',
    ages: ['18 to 24', '25 to 29', '30 to 34', '35 to 39', '40 to 44', '45 to 49', '50 to 54', '55 to 59', '60 to 64', '65 to 69', '70 to 74', '75 to 79', '80 or older'],
    q_age: 'How old are you?', h_age: 'Survey bands, 18 to 80 and older',
    q_sex: 'Sex', female: 'Female', male: 'Male',
    q_bmi: 'What is your body mass index?', h_bmi: 'Weight in kilos over height in metres squared',
    q_genhlth: 'How would you rate your health in general?',
    gh1: 'Excellent', gh2: 'Very good', gh3: 'Good', gh4: 'Fair', gh5: 'Poor',
    q_bp: 'Has a doctor ever told you that you have high blood pressure?',
    q_chol: 'Has a doctor ever told you that you have high cholesterol?',
    q_act: 'Have you done any physical activity in the last thirty days?',
    q_smoke: 'Have you smoked at least a hundred cigarettes in your life?',
    q_walk: 'Do you have serious difficulty walking or climbing stairs?',
    q_heart: 'Have you had a heart attack, or been told you have heart disease?',
    q_fruit: 'Do you eat fruit every day?',
    q_veg: 'Do you eat vegetables every day?',
    yes: 'Yes', no: 'No',
    names: {
      BMI: 'body mass index', Age: 'age band', HighBP: 'high blood pressure',
      HighChol: 'high cholesterol', GenHlth: 'general health',
      PhysActivity: 'physical activity', Smoker: 'smoking',
      DiffWalk: 'difficulty walking', HeartDiseaseorAttack: 'heart disease',
      Fruits: 'fruit daily', Veggies: 'vegetables daily', Sex: 'sex'
    }
  },
  ar: {
    tagline: 'خطر السكري، سؤال ورا سؤال',
    of: 'سؤال {n} من {total}',
    next: 'التالي',
    back: 'رجوع',
    see: 'شوف الرقم',
    again: 'من الأول',
    kbd: 'Enter للتالي، والسهم الشمال للرجوع',
    cap: 'خطرك',
    note: 'واحد من كل سبعة في الاستبيان عنده سكري، فمنتصف السلّم مشغول أصلًا.',
    whatmoves: 'إيه اللي بيحرّك الرقم',
    nodrivers: 'مفيش حاجة من إجاباتك بترفع الرقم.',
    fauc: 'قدرة التمييز على حالات مش شافها',
    ftop: 'من الحالات في أعلى عُشر',
    flift: 'أضعاف المعدل الأساسي',
    fine: 'ده موديل استبيان، مش تشخيص. بيقرأ نمط في ٢٥٣٦٨٠ إجابة، ومش شايف دمك.',
    bands: { low: 'منخفض', watch: 'يستحق فحص', high: 'عالي' },
    drops: 'ينزّله لـ',
    ages: ['١٨ لـ ٢٤', '٢٥ لـ ٢٩', '٣٠ لـ ٣٤', '٣٥ لـ ٣٩', '٤٠ لـ ٤٤', '٤٥ لـ ٤٩', '٥٠ لـ ٥٤', '٥٥ لـ ٥٩', '٦٠ لـ ٦٤', '٦٥ لـ ٦٩', '٧٠ لـ ٧٤', '٧٥ لـ ٧٩', '٨٠ وأكثر'],
    q_age: 'عندك كام سنة؟', h_age: 'فئات الاستبيان، من ١٨ لـ ٨٠ وأكثر',
    q_sex: 'النوع', female: 'أنثى', male: 'ذكر',
    q_bmi: 'مؤشر كتلة جسمك كام؟', h_bmi: 'الوزن بالكيلو على الطول بالمتر مربع',
    q_genhlth: 'بتقيّم صحتك بشكل عام إزاي؟',
    gh1: 'ممتازة', gh2: 'جيدة جدًا', gh3: 'جيدة', gh4: 'مقبولة', gh5: 'ضعيفة',
    q_bp: 'قال لك دكتور قبل كده إن عندك ضغط عالي؟',
    q_chol: 'قال لك دكتور قبل كده إن عندك كوليسترول عالي؟',
    q_act: 'عملت أي نشاط بدني في آخر تلاتين يوم؟',
    q_smoke: 'دخّنت مية سيجارة على الأقل في حياتك؟',
    q_walk: 'عندك صعوبة جدية في المشي أو طلوع السلم؟',
    q_heart: 'حصلت لك أزمة قلبية، أو قالوا لك إن عندك مرض في القلب؟',
    q_fruit: 'بتاكل فاكهة كل يوم؟',
    q_veg: 'بتاكل خضار كل يوم؟',
    yes: 'أيوه', no: 'لأ',
    names: {
      BMI: 'مؤشر كتلة الجسم', Age: 'الفئة العمرية', HighBP: 'ضغط الدم العالي',
      HighChol: 'الكوليسترول العالي', GenHlth: 'الصحة العامة',
      PhysActivity: 'النشاط البدني', Smoker: 'التدخين',
      DiffWalk: 'صعوبة المشي', HeartDiseaseorAttack: 'أمراض القلب',
      Fruits: 'فاكهة يوميًا', Veggies: 'خضار يوميًا', Sex: 'النوع'
    }
  }
};

const QS = [
  { k: 'age', type: 'range', min: 1, max: 13, step: 1, label: 'q_age', hint: 'h_age', fmt: 'age' },
  { k: 'sex', type: 'seg', label: 'q_sex', opts: [['female', 'female'], ['male', 'male']] },
  { k: 'bmi', type: 'range', min: 15, max: 55, step: 0.5, label: 'q_bmi', hint: 'h_bmi', fmt: 'bmi' },
  { k: 'genhlth', type: 'seg', label: 'q_genhlth', opts: [[1, 'gh1'], [2, 'gh2'], [3, 'gh3'], [4, 'gh4'], [5, 'gh5']] },
  { k: 'highbp', type: 'seg', label: 'q_bp', opts: [[1, 'yes'], [0, 'no']] },
  { k: 'highchol', type: 'seg', label: 'q_chol', opts: [[1, 'yes'], [0, 'no']] },
  { k: 'physact', type: 'seg', label: 'q_act', opts: [[1, 'yes'], [0, 'no']] },
  { k: 'smoker', type: 'seg', label: 'q_smoke', opts: [[1, 'yes'], [0, 'no']] },
  { k: 'diffwalk', type: 'seg', label: 'q_walk', opts: [[1, 'yes'], [0, 'no']] },
  { k: 'heart', type: 'seg', label: 'q_heart', opts: [[1, 'yes'], [0, 'no']] },
  { k: 'fruits', type: 'seg', label: 'q_fruit', opts: [[1, 'yes'], [0, 'no']] },
  { k: 'veggies', type: 'seg', label: 'q_veg', opts: [[1, 'yes'], [0, 'no']] }
];

const state = {
  lang: 'en',
  step: 0,
  done: false,
  meta: null,
  last: null,
  answers: {
    age: 8, sex: 'female', bmi: 27, genhlth: 3,
    highbp: 0, highchol: 0, physact: 1, smoker: 0,
    diffwalk: 0, heart: 0, fruits: 1, veggies: 1
  }
};

const $ = (s, root = document) => root.querySelector(s);
const t = () => T[state.lang];

function rail() {
  const box = $('#rail');
  if (box.children.length !== QS.length) {
    box.innerHTML = QS.map(() => '<i></i>').join('');
  }
  [...box.children].forEach((el, i) => {
    el.className = i < state.step ? 'done' : i === state.step && !state.done ? 'now' : '';
    if (state.done) el.className = 'done';
  });
}

function paintChrome() {
  const d = t();
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i]').forEach((el) => {
    const key = el.dataset.i;
    if (d[key]) el.textContent = d[key];
  });
  $('#en').classList.toggle('on', state.lang === 'en');
  $('#ar').classList.toggle('on', state.lang === 'ar');
}

function render() {
  paintChrome();
  rail();
  const stage = $('#stage');
  if (state.done) return renderResult(stage);
  const d = t();
  const q = QS[state.step];
  const value = state.answers[q.k];
  const last = state.step === QS.length - 1;

  const answer = q.type === 'range'
    ? `<div class="readout">${q.fmt === 'age' ? d.ages[value - 1] : Number(value).toFixed(1)}</div>
       <input type="range" id="slider" min="${q.min}" max="${q.max}" step="${q.step}" value="${value}"
              aria-label="${d[q.label]}">`
    : `<div class="seg big" id="seg">${q.opts.map(([v, key]) =>
        `<button type="button" data-v="${v}" class="${String(value) === String(v) ? 'on' : ''}">${d[key]}</button>`).join('')}</div>`;

  stage.innerHTML = `
    <p class="count"><b>${String(state.step + 1).padStart(2, '0')}</b> ${d.of.replace('{n}', state.step + 1).replace('{total}', QS.length)}</p>
    <h1 class="q">${d[q.label]}</h1>
    ${q.hint ? `<p class="hint">${d[q.hint]}</p>` : '<p class="hint"></p>'}
    <div class="answer">${answer}</div>
    <div class="nav">
      ${state.step > 0 ? `<button class="ghost" type="button" id="back">${d.back}</button>` : ''}
      <span class="spacer"></span>
      <span class="kbd">${d.kbd}</span>
      <button class="primary" type="button" id="next">${last ? d.see : d.next}</button>
    </div>`;

  const slider = $('#slider');
  if (slider) {
    slider.addEventListener('input', (e) => {
      state.answers[q.k] = Number(e.target.value);
      $('.readout').textContent = q.fmt === 'age'
        ? d.ages[state.answers[q.k] - 1]
        : state.answers[q.k].toFixed(1);
    });
  }
  const seg = $('#seg');
  if (seg) {
    seg.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      seg.querySelectorAll('button').forEach((x) => x.classList.remove('on'));
      b.classList.add('on');
      state.answers[q.k] = q.k === 'sex' ? b.dataset.v : Number(b.dataset.v);
    });
  }
  $('#next').addEventListener('click', forward);
  const back = $('#back');
  if (back) back.addEventListener('click', () => { state.step -= 1; render(); });
}

function forward() {
  if (state.step < QS.length - 1) {
    state.step += 1;
    render();
    return;
  }
  submit();
}

async function submit() {
  const stage = $('#stage');
  stage.innerHTML = '<p class="count">…</p>';
  const res = await fetch('/api/score', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(state.answers)
  });
  state.last = await res.json();
  state.done = true;
  render();
}

function renderResult(stage) {
  const d = t();
  const data = state.last;
  const meta = state.meta || { roc_auc: 0, top10_of_all_cases: 0, lift: 0 };
  const drivers = data.drivers.length
    ? `<ul>${data.drivers.map((x) => `<li><span>${d.names[x.key] || x.key}</span><b>${d.drops} <span dir="ltr">${x.moved}%</span></b></li>`).join('')}</ul>`
    : `<ul><li class="empty">${d.nodrivers}</li></ul>`;

  stage.innerHTML = `
    <div class="result">
      <div>
        <p class="count">${d.cap}</p>
        <div class="big">${data.risk.toFixed(0)}<span>%</span></div>
        <div class="bandline"><span class="band ${data.band}">${d.bands[data.band]}</span></div>
        <p class="base">${d.note}</p>
        <div class="nav">
          <button class="ghost" type="button" id="again">${d.again}</button>
        </div>
      </div>
      <div class="drivers">
        <h2>${d.whatmoves}</h2>
        ${drivers}
        <div class="facts">
          <div><b>${Number(meta.roc_auc).toFixed(3)}</b>${d.fauc}</div>
          <div><b>${Number(meta.top10_of_all_cases).toFixed(1)}%</b>${d.ftop}</div>
          <div><b>${Number(meta.lift).toFixed(2)}x</b>${d.flift}</div>
        </div>
      </div>
    </div>`;
  $('#again').addEventListener('click', () => {
    state.step = 0;
    state.done = false;
    render();
  });
}

async function meta() {
  try {
    const res = await fetch('/api/meta');
    const body = await res.json();
    state.meta = body.results;
  } catch (e) {
    state.meta = null;
  }
}

$('#en').addEventListener('click', () => { state.lang = 'en'; render(); });
$('#ar').addEventListener('click', () => { state.lang = 'ar'; render(); });

document.addEventListener('keydown', (e) => {
  if (state.done) return;
  if (e.key === 'Enter') { e.preventDefault(); forward(); }
  if (e.key === 'ArrowLeft' && state.step > 0) { state.step -= 1; render(); }
});

meta();
render();
