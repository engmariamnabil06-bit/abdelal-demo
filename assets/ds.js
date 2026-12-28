/* المنهج كعناصر ← سلسلة الدرس. نسخة عربية، والرموز لاتينية. */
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

const detail = document.getElementById('detail');
const chain  = document.getElementById('d-chain');

function render(key){
  const d = TOPICS[key]; if(!d) return;
  detail.style.opacity = 0;
  detail.style.transform = 'translateY(10px)';
  setTimeout(()=>{
    document.getElementById('d-sym').textContent = d.sym;
    document.getElementById('d-name').textContent = d.name;
    document.getElementById('d-meta').textContent = d.meta;
    document.getElementById('d-lesson').href = 'lesson.html';
    document.getElementById('d-exam').href = 'exam.html';
    chain.innerHTML = d.steps.map((s,i)=>`
      <div class="step anim2">
        <span class="n">0${i+1}</span>
        <h4>${s.t}</h4>
        <p>${s.d}</p>
        <span class="tag">${s.tag}</span>
      </div>`).join('');
    [...chain.children].forEach((c,i)=>{ c.style.transitionDelay = (i*60)+'ms'; });
    detail.style.opacity = 1;
    detail.style.transform = 'none';
    requestAnimationFrame(()=>{ [...chain.children].forEach(c=>{ c.classList.add('in'); settle(c); }); });
  }, 220);
  document.querySelectorAll('.tile').forEach(t=>t.setAttribute('aria-selected', String(t.dataset.el===key)));
}

document.querySelectorAll('.tile').forEach(t=>{
  t.addEventListener('click', ()=>{
    render(t.dataset.el);
    const top = detail.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({top, behavior:'smooth'});
  });
});

render('fe');

/* دخول متتابع عند التمرير */
/* بعد الدخول نشيل كلاس الحركة، عشان الـ hover يشتغل */
function settle(el){
  setTimeout(()=>{
    el.classList.remove('anim','anim2','in');
    el.style.transitionDelay = '';
  }, 900);
}
const io = new IntersectionObserver(es=>{
  es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); settle(e.target); io.unobserve(e.target); } });
},{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.anim').forEach(el=>{
  const sibs = [...el.parentElement.children].filter(c=>c.classList.contains('anim'));
  el.style.transitionDelay = (sibs.indexOf(el)*60)+'ms';
  io.observe(el);
});
