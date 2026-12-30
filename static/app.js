const T = {
  en: {
    tagline: 'the diabetes risk in ten answers',
    h1: 'Ten answers, one number.',
    lede: 'The CDC asked 253,680 American adults these questions. This model learned the pattern between the answers and a later diabetes diagnosis, then scores you against it. No blood test, no lab.',
    q_age: 'Age band', h_age: 'Survey bands, 18 to 80+',
    q_sex: 'Sex', female: 'Female', male: 'Male',
    q_bmi: 'Body mass index', h_bmi: 'Weight in kilos over height in metres squared',
    q_genhlth: 'How would you rate your health?',
    gh1: 'Excellent', gh2: 'Very good', gh3: 'Good', gh4: 'Fair', gh5: 'Poor',
    q_bp: 'Ever told you have high blood pressure?',
    q_chol: 'Ever told you have high cholesterol?',
    q_act: 'Any physical activity in the last 30 days?',
    q_smoke: 'Smoked at least 100 cigarettes in your life?',
    q_walk: 'Serious difficulty walking or climbing stairs?',
    q_heart: 'Ever told you had a heart attack or heart disease?',
    yes: 'Yes', no: 'No',
    cap: 'Your score',
    note: 'One in seven adults in the survey has diabetes, so the middle of the ladder is already busy.',
    whatmoves: 'What moves it',
    nodrivers: 'Nothing you answered is pushing the score up.',
    fauc: 'ROC AUC on held-out adults',
    ftop: 'of cases in the top tenth',
    flift: 'lift over the base rate',
    fine: 'A survey model, not a diagnosis. It reads a pattern in 253,680 answers; it cannot see your blood.',
    bands: { low: 'Low', watch: 'Worth a check', high: 'High' },
    drops: 'would take it to',
    ages: ['18 to 24','25 to 29','30 to 34','35 to 39','40 to 44','45 to 49','50 to 54','55 to 59','60 to 64','65 to 69','70 to 74','75 to 79','80 or older'],
    names: {
      BMI: 'body mass index', Age: 'age band', HighBP: 'high blood pressure',
      HighChol: 'high cholesterol', GenHlth: 'general health',
      PhysActivity: 'physical activity', Smoker: 'smoking',
      DiffWalk: 'difficulty walking', HeartDiseaseorAttack: 'heart disease',
      Fruits: 'fruit daily', Veggies: 'vegetables daily', Sex: 'sex'
    }
  },
  ar: {
    tagline: 'خطر السكري في عشر إجابات',
    h1: 'عشر إجابات، ورقم واحد.',
    lede: 'المركز الأمريكي للسيطرة على الأمراض سأل ٢٥٣٦٨٠ شخصًا هذه الأسئلة. الموديل اتعلم النمط بين الإجابات وبين تشخيص السكري بعدها، وبعدين بيقيّمك عليه. من غير تحليل دم ولا معمل.',
    q_age: 'الفئة العمرية', h_age: 'فئات الاستبيان، من ١٨ لـ ٨٠ وأكثر',
    q_sex: 'النوع', female: 'أنثى', male: 'ذكر',
    q_bmi: 'مؤشر كتلة الجسم', h_bmi: 'الوزن بالكيلو على الطول بالمتر مربع',
    q_genhlth: 'بتقيّم صحتك إزاي؟',
    gh1: 'ممتازة', gh2: 'جيدة جدًا', gh3: 'جيدة', gh4: 'مقبولة', gh5: 'ضعيفة',
    q_bp: 'قالوا لك قبل كده إن عندك ضغط عالي؟',
    q_chol: 'قالوا لك قبل كده إن عندك كوليسترول عالي؟',
    q_act: 'عملت أي نشاط بدني في آخر ٣٠ يوم؟',
    q_smoke: 'دخّنت ١٠٠ سيجارة على الأقل في حياتك؟',
    q_walk: 'عندك صعوبة جدية في المشي أو طلوع السلم؟',
    q_heart: 'حصلت لك أزمة قلبية أو عندك مرض في القلب؟',
    yes: 'أيوه', no: 'لأ',
    cap: 'نتيجتك',
    note: 'واحد من كل سبعة في الاستبيان عنده سكري، فمنتصف السلّم مشغول أصلًا.',
    whatmoves: 'إيه اللي بيحرّك الرقم',
    nodrivers: 'مفيش حاجة من إجاباتك بترفع الرقم.',
    fauc: 'قدرة التمييز على حالات مش شافها',
    ftop: 'من الحالات في أعلى عُشر',
    flift: 'أضعاف المعدل الأساسي',
    fine: 'ده موديل استبيان، مش تشخيص. بيقرأ نمط في ٢٥٣٦٨٠ إجابة، ومش شايف دمك.',
    bands: { low: 'منخفض', watch: 'يستحق فحص', high: 'عالي' },
    drops: 'ينزّله لـ',
    ages: ['١٨ لـ ٢٤','٢٥ لـ ٢٩','٣٠ لـ ٣٤','٣٥ لـ ٣٩','٤٠ لـ ٤٤','٤٥ لـ ٤٩','٥٠ لـ ٥٤','٥٥ لـ ٥٩','٦٠ لـ ٦٤','٦٥ لـ ٦٩','٧٠ لـ ٧٤','٧٥ لـ ٧٩','٨٠ وأكثر'],
    names: {
      BMI: 'مؤشر كتلة الجسم', Age: 'الفئة العمرية', HighBP: 'ضغط الدم العالي',
      HighChol: 'الكوليسترول العالي', GenHlth: 'الصحة العامة',
      PhysActivity: 'النشاط البدني', Smoker: 'التدخين',
      DiffWalk: 'صعوبة المشي', HeartDiseaseorAttack: 'أمراض القلب',
      Fruits: 'فاكهة يوميًا', Veggies: 'خضار يوميًا', Sex: 'النوع'
    }
  }
};

const state = {
  lang: 'en',
  age: 8, sex: 'female', bmi: 27, genhlth: 3,
  highbp: 0, highchol: 0, physact: 1, smoker: 0, diffwalk: 0, heart: 0,
  fruits: 1, veggies: 1
};

const $ = (s) => document.querySelector(s);

function paint() {
  const t = T[state.lang];
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i]').forEach((el) => {
    const key = el.dataset.i;
    if (t[key]) el.textContent = t[key];
  });
  $('#en').classList.toggle('on', state.lang === 'en');
  $('#ar').classList.toggle('on', state.lang === 'ar');
  $('#ageOut').textContent = t.ages[state.age - 1];
  $('#bmiOut').textContent = state.bmi.toFixed(1);
  render(last);
}

function segment(id, key, numeric) {
  const box = document.getElementById(id);
  box.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    box.querySelectorAll('button').forEach((x) => x.classList.remove('on'));
    b.classList.add('on');
    state[key] = numeric ? Number(b.dataset.v) : b.dataset.v;
    score();
  });
}

let last = null;

function render(data) {
  const t = T[state.lang];
  if (!data) return;
  $('#risk').textContent = data.risk.toFixed(0);
  const band = $('#band');
  band.textContent = t.bands[data.band];
  band.className = 'band ' + data.band;
  $('#needle').style.insetInlineStart = `calc(${Math.min(100, Math.max(0, data.risk))}% - 1.5px)`;
  const ul = $('#drivers');
  if (!data.drivers.length) {
    ul.innerHTML = `<li class="empty">${t.nodrivers}</li>`;
  } else {
    ul.innerHTML = data.drivers
      .map((d) => `<li><span>${t.names[d.key] || d.key}</span><b>${t.drops} <span dir="ltr">${d.moved}%</span></b></li>`)
      .join('');
  }
}

async function score() {
  const res = await fetch('/api/score', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(state)
  });
  last = await res.json();
  render(last);
}

async function meta() {
  const res = await fetch('/api/meta');
  const { results } = await res.json();
  $('#fAuc').textContent = results.roc_auc.toFixed(3);
  $('#fTop').textContent = results.top10_of_all_cases.toFixed(1) + '%';
  $('#fLift').textContent = results.lift.toFixed(2) + 'x';
}

$('#en').addEventListener('click', () => { state.lang = 'en'; paint(); });
$('#ar').addEventListener('click', () => { state.lang = 'ar'; paint(); });

$('#age').addEventListener('input', (e) => {
  state.age = Number(e.target.value);
  $('#ageOut').textContent = T[state.lang].ages[state.age - 1];
  score();
});
$('#bmi').addEventListener('input', (e) => {
  state.bmi = Number(e.target.value);
  $('#bmiOut').textContent = state.bmi.toFixed(1);
  score();
});

segment('sex', 'sex', false);
segment('genhlth', 'genhlth', true);
segment('highbp', 'highbp', true);
segment('highchol', 'highchol', true);
segment('physact', 'physact', true);
segment('smoker', 'smoker', true);
segment('diffwalk', 'diffwalk', true);
segment('heart', 'heart', true);

meta();
score();
paint();
