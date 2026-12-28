/* الجدول هو الصفحة: العنصر يفتح الدرس في مكانه. */

const TOPICS = {
  fd:{sym:'Fd',name:'أساسيات الكيمياء',meta:'أولى ثانوي · الدورة الأولى',steps:[
    {t:'الكيمياء بتدرس إيه',d:'المادة والتغير، وإيه اللي بيحصل جوّه التفاعل.',tag:'شرح'},
    {t:'قراءة المعادلة',d:'وزّن المعادلة قبل أي حساب.',tag:'مهارة'},
    {t:'الرموز والتكافؤ',d:'الرموز والصيغ والتكافؤ — أساس كل فصل جاي.',tag:'شرح'},
    {t:'اختبار المستوى',d:'كويز قصير يبيّن الطالب واقف فين.',tag:'كويز'}]},
  cl:{sym:'Cl',name:'الخواص الجمعية',meta:'أولى ثانوي · الدورة الأولى',steps:[
    {t:'المحلول والمذيب',d:'إيه المحلول، ومين المذيب.',tag:'شرح'},
    {t:'الخواص نفسها',d:'خواص بتعتمد على عدد الجزيئات مش نوعها.',tag:'شرح'},
    {t:'مسائل محلولة',d:'أرقام على الخواص، خطوة بخطوة.',tag:'حل'},
    {t:'كويز الدرس',d:'أسئلة على الدرس، بتتصحح فورًا.',tag:'كويز'}]},
  mc:{sym:'Mc',name:'التركيز المولاري',meta:'تانية ثانوي · عام وأزهر',steps:[
    {t:'المول والكتلة',d:'من المول للجرام والعكس.',tag:'شرح'},
    {t:'قانون التركيز',d:'القانون، وطريقة تطبيقه على أي محلول.',tag:'شرح'},
    {t:'مسائل التركيز',d:'المسائل اللي بتتكرر في الامتحان، محلولة كاملة.',tag:'حل'},
    {t:'امتحان الدرس',d:'امتحان قصير على التركيز المولاري.',tag:'امتحان'}]},
  sv:{sym:'Sv',name:'مسائل المحاليل',meta:'تانية ثانوي · الدورة الثانية',steps:[
    {t:'صنّف المسألة',d:'حدّد نوع المسألة قبل ما تبدأ.',tag:'شرح'},
    {t:'التخفيف والخلط',d:'تخفيف محلول، وخلط محلولين بتركيزين.',tag:'شرح'},
    {t:'خطوة بخطوة',d:'كل مسألة محلولة قدامك، سطر بسطر.',tag:'حل'},
    {t:'تدريب',d:'تدريب على شكل أسئلة الامتحان.',tag:'تدريب'}]},
  rr:{sym:'Rr',name:'قاعدة المستطيل',meta:'تانية ثانوي · الدورة الثانية',steps:[
    {t:'الفكرة',d:'القاعدة اللي بتوفر وقت في مسائل الخلط.',tag:'فكرة'},
    {t:'طبّقها',d:'على مسائل من امتحانات سابقة.',tag:'حل'},
    {t:'طريقتين',d:'نفس المسألة بالطريقتين، عشان تشوف التوفير.',tag:'تدريب'},
    {t:'كويز',d:'كويز على القاعدة وفين بتتوقف.',tag:'كويز'}]},
  qa:{sym:'Qa',name:'التحليل النوعي',meta:'تالتة ثانوي · الفصل الثاني',steps:[
    {t:'الفصل كله',d:'الفصل مشروح بالترتيب، من أول صفحة لآخرها.',tag:'شرح'},
    {t:'الكشف عن الشقوق',d:'الشقوق الحامضية والقاعدية، والتفاعلات اللي تعرّفها.',tag:'شرح'},
    {t:'أسئلة الفصل',d:'أسئلة الفصل ومسائله، واحدة واحدة.',tag:'حل'},
    {t:'امتحان الفصل',d:'امتحان كامل على الفصل، والنتيجة على طول.',tag:'امتحان'}]},
  fe:{sym:'Fe',name:'الحديد — الدرس الثالث',meta:'تالتة ثانوي · الفصل الثاني، الدرس الثالث',steps:[
    {t:'أعداد التأكسد',d:'حديدي وحديديك، وأعداد التأكسد وراها.',tag:'شرح'},
    {t:'التمييز بينهم',d:'الكاشف اللي بيفرّق بين <bdi>Fe²⁺</bdi> و<bdi>Fe³⁺</bdi> باللون.',tag:'شرح'},
    {t:'أفكار الدرس',d:'الأفكار اللي بتفرق في الامتحان.',tag:'فكرة'},
    {t:'أسئلة امتحانات',d:'أسئلة على الدرس من كتاب الامتحانات.',tag:'امتحان'}]},
  io:{sym:'Io',name:'الكشف عن الأيونات',meta:'تالتة ثانوي · تدريب',steps:[
    {t:'جدول الكواشف',d:'كل أيون وكاشفه ولونه في جدول واحد.',tag:'مرجع'},
    {t:'محلول مجهول',d:'إزاي تعرف الأيون في محلول شوفته أول مرة.',tag:'شرح'},
    {t:'تدريب الكشف',d:'تدريب على أسئلة الكشف بشكل الامتحان.',tag:'تدريب'},
    {t:'كويز',d:'كويز على الكواشف والألوان.',tag:'كويز'}]},
  pp:{sym:'Pp',name:'امتحانات سابقة',meta:'تالتة ثانوي · تدريب الامتحان',steps:[
    {t:'بنك الأسئلة',d:'أسئلة امتحانات سابقة مرتبة بالدروس.',tag:'مرجع'},
    {t:'امتحان كامل',d:'امتحان سابق محلول قدامك، على الوقت.',tag:'حل'},
    {t:'إدارة الوقت',d:'إزاي تقسّم وقت الامتحان على الورقة.',tag:'فكرة'},
    {t:'امتحان تجريبي',d:'تجريبي على الوقت، ونتيجة فورية.',tag:'امتحان'}]}
};

const METHOD = [
  {t:'شرح',d:'من أول فكرة، من غير ما نفترض إن حاجة متعروفة.'},
  {t:'حل',d:'مسائل الدرس، سؤال ورا سؤال.'},
  {t:'ملزمة',d:'ملزمة الدرس، محفوظة في حساب الطالب.'},
  {t:'كويز',d:'بيتصحح فورًا، فالغلط بيتلحق قبل ما نكمل.'},
  {t:'امتحان',d:'امتحان الفصل، والنتيجة للطالب وولي الأمر.'}
];
const FACTS = [['6','الأسئلة'],['15 دقيقة','الوقت'],['فوري','التصحيح'],['مسموحة','الإعادة']];
const MOCK = [['الحديد — أعداد التأكسد','سهل'],['الكشف عن Fe²⁺ و Fe³⁺','متوسط'],['التركيز المولاري — مسألة','متوسط'],['سؤال من امتحان سابق','امتحان']];

const panel = document.getElementById('panel');
const body  = document.getElementById('stage-body');
const stages= document.getElementById('stages');
let current = 'fe', stage = 'lesson', busy = false;

function stageHTML(key, s){
  const d = TOPICS[key];
  if(s === 'lesson') return `
    <div class="split">
      <div>
        <div class="outline">
          ${d.steps.map((x,i)=>`<div class="item u"><span class="n">0${i+1}</span><h4>${x.t}</h4><p>${x.d}</p><span class="tag">${x.tag}</span></div>`).join('')}
        </div>
        <div class="row-actions u">
          <a class="btn btn-primary" href="lesson.html">افتح الدرس</a>
          <a class="btn btn-line" href="exam.html">امتحان الدرس</a>
        </div>
      </div>
      <div class="figure u"><img src="assets/portrait.png" alt="الأستاذ أحمد عبدالعال"></div>
    </div>`;
  if(s === 'steps') return `
    <div class="steps5">
      ${METHOD.map((x,i)=>`<div class="u"><span class="n">0${i+1}</span><h4>${x.t}</h4><p>${x.d}</p></div>`).join('')}
    </div>
    <div class="row-actions u"><a class="btn btn-line" href="course.html">شوف الطريقة كاملة</a></div>`;
  if(s === 'exam') return `
    <div class="facts">
      ${FACTS.map(f=>`<div class="fact u"><b>${f[0]}</b><span>${f[1]}</span></div>`).join('')}
    </div>
    <div class="row-actions u">
      <a class="btn btn-primary" href="exam.html">ابدأ الامتحان</a>
      <a class="btn btn-line" href="lesson.html">درس نموذجي</a>
    </div>`;
  return `
    <div class="mock u">
      <div class="mock-bar"><i></i><i></i><i></i><span>لوحة المدرس</span></div>
      <div class="mock-body">
        <nav class="mock-rail">
          <a class="on" href="teacher.html">امتحان جديد</a>
          <a href="teacher.html">الفصل الأول</a>
          <a href="teacher.html">الفصل الثاني</a>
          <a href="teacher.html">امتحانات منشورة</a>
          <a href="teacher.html">نتائج الطلبة</a>
        </nav>
        <div class="mock-list">
          ${MOCK.map(r=>`<div class="mock-row"><b>${r[0]}</b><span>${r[1]}</span></div>`).join('')}
        </div>
      </div>
    </div>
    <div class="row-actions u"><a class="btn btn-primary" href="teacher.html">افتح شاشة المدرس</a></div>`;
}

function fill(){
  body.innerHTML = stageHTML(current, stage);
  const items = [...body.querySelectorAll('.u')];
  items.forEach((el,i)=>{
    el.style.transitionDelay = (i*70)+'ms';
    requestAnimationFrame(()=>el.classList.add('in'));
  });
}

function setStage(s, animate){
  stage = s;
  [...stages.children].forEach(b=>b.setAttribute('aria-selected', String(b.dataset.stage===s)));
  if(!animate){ fill(); return; }
  body.style.transition = 'opacity 160ms ease, translate 160ms ease';
  body.style.opacity = 0; body.style.translate = '0 8px';
  setTimeout(()=>{ fill(); body.style.opacity = 1; body.style.translate = '0 0'; }, 170);
}

function open(key, scroll){
  if(busy) return;
  const same = key === current;
  current = key;
  const d = TOPICS[key];
  const row = document.querySelector(`.cell[data-el="${key}"]`).closest('.trow');
  document.querySelectorAll('.cell').forEach(c=>c.setAttribute('aria-selected', String(c.dataset.el===key)));
  document.getElementById('p-sym').textContent = d.sym;
  document.getElementById('p-name').textContent = d.name;
  document.getElementById('p-meta').textContent = d.meta;

  const needsMove = panel.previousElementSibling !== row;
  if(!needsMove && !same){ fill(); if(scroll) panel.scrollIntoView({block:'start',behavior:'smooth'}); return; }

  busy = true;
  panel.classList.remove('open');
  setTimeout(()=>{
    if(needsMove) row.insertAdjacentElement('afterend', panel);
    fill();
    requestAnimationFrame(()=>{
      panel.classList.add('open');
      busy = false;
      if(scroll) panel.scrollIntoView({block:'start',behavior:'smooth'});
    });
  }, 200);
}

document.querySelectorAll('.cell').forEach(c=>{
  c.addEventListener('click', ()=>open(c.dataset.el, true));
  c.addEventListener('keydown', e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); open(c.dataset.el,true); } });
});
stages.addEventListener('click', e=>{
  const b = e.target.closest('.stage'); if(!b) return;
  if(b.dataset.stage === stage) return;
  setStage(b.dataset.stage, true);
});

/* دخول الخلايا على التحميل */
const cells = [...document.querySelectorAll('.cell')];
cells.forEach((c,i)=>{
  c.style.transitionDelay = (i*45)+'ms';
  requestAnimationFrame(()=>c.classList.add('in'));
});

setStage('lesson', false);
open('fe', false);
