/* Chemistry: the periodic table is the navigation; each element opens its reaction chain. */
const EL = {
  asas:{sym:'أس',name:'الأساسيات من الصفر',grade:'First Secondary',lesson:'lesson.html',exam:'exam.html',
    steps:[
      {t:'الكيمياء بتدرس إيه',d:'أول درس في الصف الأول: يعني إيه مادة، وإيه اللي بيتغير في التفاعل.',tag:'شرح'},
      {t:'قراءة المعادلة',d:'إزاي تقرا المعادلة الكيميائية وتوازنها قبل أي حساب.',tag:'مهارة'},
      {t:'الرموز والتكافؤ',d:'الرموز والصيغ والتكافؤ — الأساس اللي كل باب بعد كده بيتوقف عليه.',tag:'شرح'},
      {t:'اختبار تحديد المستوى',d:'كويز قصير يبين الطالب واقف فين قبل ما نكمل.',tag:'كويز'}
    ]},
  khas:{sym:'خص',name:'الخواص الجمعية للمحلول',grade:'First Secondary',lesson:'lesson.html',exam:'exam.html',
    steps:[
      {t:'المحلول والمذيب',d:'يعني إيه محلول، ومين المذيب ومين المذاب.',tag:'شرح'},
      {t:'الخواص الجمعية',d:'الخواص اللي بتعتمد على عدد الجزيئات مش على نوعها.',tag:'شرح'},
      {t:'مسائل الخواص',d:'تطبيق بالأرقام على الخواص الجمعية.',tag:'حل'},
      {t:'كويز الدرس',d:'أسئلة على الدرس، بتتصحح فورًا.',tag:'كويز'}
    ]},
  tark:{sym:'تر',name:'التركيز المولاري',grade:'Second Secondary · عام وأزهر',lesson:'lesson.html',exam:'exam.html',
    steps:[
      {t:'المول والحسابات',d:'من المول للجرام، ومن الجرام للمول — خطوة خطوة.',tag:'شرح'},
      {t:'التركيز المولاري',d:'قانون التركيز وإزاي تطبقه على أي محلول.',tag:'شرح'},
      {t:'مسائل التركيز',d:'مسائل بتتكرر في الامتحان، وحلّها بالتفصيل.',tag:'حل'},
      {t:'امتحان الدرس',d:'امتحان قصير على التركيز المولاري.',tag:'امتحان'}
    ]},
  mas:{sym:'مس',name:'مسائل المحاليل',grade:'Second Secondary',lesson:'lesson.html',exam:'exam.html',
    steps:[
      {t:'أنواع المسائل',d:'تصنيف مسائل المحاليل قبل الحل — عشان تعرف تبدأ منين.',tag:'شرح'},
      {t:'التخفيف والت mixing',d:'مسائل التخفيف وخلط محلولين بتركيزات مختلفة.',tag:'شرح'},
      {t:'حل مرحلة بمرحلة',d:'كل مسألة بتتحل قدامك خطوة بخطوة.',tag:'حل'},
      {t:'تدريب',d:'تدريب على نفس شكل أسئلة الامتحان.',tag:'تدريب'}
    ]},
  mst:{sym:'مست',name:'قاعدة المستطيل',grade:'Second Secondary',lesson:'lesson.html',exam:'exam.html',
    steps:[
      {t:'فكرة القاعدة',d:'القاعدة اللي بتوفر وقت كبير في مسائل الخلط.',tag:'تريك'},
      {t:'تطبيق القاعدة',d:'تطبيقها على مسائل من الامتحانات.',tag:'حل'},
      {t:'مقارنة بالطريقة الطويلة',d:'نفس المسألة بالطريقتين عشان تشوف الفرق في الوقت.',tag:'تطبيق'},
      {t:'كويز',d:'كويز على القاعدة وحدود استخدامها.',tag:'كويز'}
    ]},
  tahlil:{sym:'تح',name:'الباب الثاني: التحليل الكيميائي',grade:'Third Secondary',lesson:'lesson.html',exam:'exam.html',
    steps:[
      {t:'الباب كامل',d:'شرح الباب من أوله لآخره على ترتيب المنهج.',tag:'شرح'},
      {t:'الكشف عن الشقوق',d:'الكشف عن الشقوق الحمضية والقاعدية بالتفاعلات.',tag:'شرح'},
      {t:'حل أسئلة الباب',d:'حل أسئلة الباب ومسائله سؤال سؤال.',tag:'حل'},
      {t:'امتحان الباب',d:'امتحان شامل على الباب، والنتيجة تظهر على طول.',tag:'امتحان'}
    ]},
  hadid:{sym:'حد',name:'الدرس الثالث: الحديد',grade:'Third Secondary · مفتوح كنموذج',lesson:'lesson.html',exam:'exam.html',
    steps:[
      {t:'أعداد التأكسد',d:'الحديدوز والحديديك وأعداد التأكسد بتاعتهم.',tag:'شرح'},
      {t:'الكشف عن الأيونين',d:'الكشف عن أيون الحديدوز والحديديك بالكاشف المناسب.',tag:'شرح'},
      {t:'تريكات الدرس',d:'التريكات اللي بتفرق في الامتحان.',tag:'تريك'},
      {t:'أسئلة الأعوام السابقة',d:'أسئلة امتحانات على الدرس من كتاب الامتحان.',tag:'امتحان'}
    ]},
  kashf:{sym:'كش',name:'الكشف عن الأيونات',grade:'Third Secondary · تدريب',lesson:'lesson.html',exam:'exam.html',
    steps:[
      {t:'جدول الكواشف',d:'كل أيون وكاشفه ولونه — في جدول واحد.',tag:'مرجع'},
      {t:'التحليل النوعي',d:'إزاي تحدد الأيون الموجود في محلول مجهول.',tag:'شرح'},
      {t:'تدريب على الكشف',d:'تدريب على أسئلة الكشف بصيغة الامتحان.',tag:'تدريب'},
      {t:'كويز',d:'كويز على الكواشف والألوان.',tag:'كويز'}
    ]},
  sanat:{sym:'أم',name:'امتحانات الأعوام السابقة',grade:'Third Secondary',lesson:'lesson.html',exam:'exam.html',
    steps:[
      {t:'بنك الأسئلة',d:'أسئلة الأعوام السابقة مرتبة على الدروس.',tag:'مرجع'},
      {t:'حل الامتحان كامل',d:'امتحان سنة كاملة بيتحل قدامك بالوقت.',tag:'حل'},
      {t:'الوقت والتوزيع',d:'إزاي توزع وقتك على أسئلة الامتحان.',tag:'تريك'},
      {t:'امتحان تجريبي',d:'امتحان تجريبي بمؤقت ونتيجة فورية.',tag:'امتحان'}
    ]}
};

function render(elKey){
  const d = EL[elKey]; if(!d) return;
  document.getElementById('ch-sym').textContent = d.sym;
  document.getElementById('ch-name').textContent = d.name;
  document.getElementById('ch-meta').textContent = d.grade + ' · سلسلة الدرس';
  document.getElementById('ch-lesson').href = d.lesson;
  document.getElementById('ch-exam').href = d.exam;
  const flow = document.getElementById('rxflow');
  flow.innerHTML = d.steps.map((s,i)=>`
    <div class="rxstep">
      <span class="ar" aria-hidden="true">←</span>
      <span class="n">0${i+1}</span>
      <h3>${s.t}</h3>
      <p>${s.d}</p>
      <span class="t">${s.tag}</span>
    </div>`).join('');
  document.querySelectorAll('.el2').forEach(b=>b.classList.toggle('on', b.dataset.el===elKey));
}

document.querySelectorAll('.el2').forEach(b=>{
  b.addEventListener('click', ()=>{
    render(b.dataset.el);
    const y = document.getElementById('chain').getBoundingClientRect().top + window.scrollY - 78;
    window.scrollTo({top:y, behavior:'smooth'});
  });
});

render('khas');
