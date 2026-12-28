/* Curriculum table → lesson chain. English copy, design-system tokens only. */
const TOPICS = {
  fd:{sym:'Fd',name:'Foundations of chemistry',meta:'First Secondary · period one',
    steps:[
      {t:'What chemistry studies',d:'Matter, change and what actually happens inside a reaction.',tag:'Explain'},
      {t:'Reading an equation',d:'Balance a chemical equation before touching any calculation.',tag:'Skill'},
      {t:'Symbols and valency',d:'Symbols, formulas and valency — the base every later chapter stands on.',tag:'Explain'},
      {t:'Level check',d:'A short quiz that shows where the student stands before we go on.',tag:'Quiz'}]},
  cl:{sym:'Cl',name:'Colligative properties',meta:'First Secondary · period one',
    steps:[
      {t:'Solution and solvent',d:'What a solution is, and which part is the solvent.',tag:'Explain'},
      {t:'The properties',d:'The properties that depend on the number of particles, not their kind.',tag:'Explain'},
      {t:'Worked problems',d:'Numbers applied to the colligative properties.',tag:'Solve'},
      {t:'Lesson quiz',d:'Questions on the lesson, marked on the spot.',tag:'Quiz'}]},
  mc:{sym:'Mc',name:'Molar concentration',meta:'Second Secondary · general and Azhar',
    steps:[
      {t:'Moles and mass',d:'From moles to grams and back — one step at a time.',tag:'Explain'},
      {t:'The concentration law',d:'The law itself, and how it applies to any solution.',tag:'Explain'},
      {t:'Concentration problems',d:'The problems that repeat in the exam, worked in full.',tag:'Solve'},
      {t:'Lesson exam',d:'A short exam on molar concentration.',tag:'Exam'}]},
  sv:{sym:'Sv',name:'Solution problems',meta:'Second Secondary · period two',
    steps:[
      {t:'Sort the problem',d:'Classify the problem before solving it, so you know where to start.',tag:'Explain'},
      {t:'Dilution and mixing',d:'Diluting a solution, and mixing two solutions of different strength.',tag:'Explain'},
      {t:'Step by step',d:'Each problem solved in front of you, line by line.',tag:'Solve'},
      {t:'Practice set',d:'Practice built in the shape of the exam questions.',tag:'Practice'}]},
  rr:{sym:'Rr',name:'The rectangle rule',meta:'Second Secondary · period two',
    steps:[
      {t:'The idea',d:'The rule that saves real time on mixing problems.',tag:'Trick'},
      {t:'Apply it',d:'Applied to problems taken from past papers.',tag:'Solve'},
      {t:'Two ways',d:'The same problem by both methods, so the saving is visible.',tag:'Practice'},
      {t:'Quiz',d:'A quiz on the rule and where it stops working.',tag:'Quiz'}]},
  qa:{sym:'Qa',name:'Qualitative analysis',meta:'Third Secondary · chapter two',
    steps:[
      {t:'The whole chapter',d:'The chapter explained in order, from the first page to the last.',tag:'Explain'},
      {t:'Detecting radicals',d:'Acid and base radicals, and the reactions that identify them.',tag:'Explain'},
      {t:'Chapter questions',d:'The chapter questions and problems, one by one.',tag:'Solve'},
      {t:'Chapter exam',d:'A full exam on the chapter, with the result straight away.',tag:'Exam'}]},
  fe:{sym:'Fe',name:'Iron — lesson three',meta:'Third Secondary · chapter two, lesson three',
    steps:[
      {t:'Oxidation numbers',d:'Ferrous and ferric, and the oxidation numbers behind them.',tag:'Explain'},
      {t:'Telling them apart',d:'The reagent that separates Fe²⁺ from Fe³⁺ by colour.',tag:'Explain'},
      {t:'Lesson tricks',d:'The tricks that make the difference in the exam.',tag:'Trick'},
      {t:'Past-paper questions',d:'Past-paper questions on this lesson, from the exam book.',tag:'Exam'}]},
  io:{sym:'Io',name:'Detecting ions',meta:'Third Secondary · practice',
    steps:[
      {t:'The reagent table',d:'Every ion, its reagent and its colour — in one table.',tag:'Reference'},
      {t:'Unknown solution',d:'How to identify the ion in a solution you have never seen.',tag:'Explain'},
      {t:'Detection practice',d:'Practice on detection questions in exam form.',tag:'Practice'},
      {t:'Quiz',d:'A quiz on reagents and colours.',tag:'Quiz'}]},
  pp:{sym:'Pp',name:'Past papers',meta:'Third Secondary · exam practice',
    steps:[
      {t:'The question bank',d:'Past-paper questions sorted by lesson.',tag:'Reference'},
      {t:'A full paper',d:'A complete past paper solved in front of you, against the clock.',tag:'Solve'},
      {t:'Timing',d:'How to spend the exam time across the paper.',tag:'Trick'},
      {t:'Mock exam',d:'A timed mock with an instant result.',tag:'Exam'}]}
};

const detail = document.getElementById('detail');
const chain  = document.getElementById('d-chain');

function render(key){
  const d = TOPICS[key]; if(!d) return;
  detail.style.opacity = 0;
  setTimeout(()=>{
    document.getElementById('d-sym').textContent = d.sym;
    document.getElementById('d-name').textContent = d.name;
    document.getElementById('d-meta').textContent = d.meta;
    document.getElementById('d-lesson').href = 'lesson.html';
    document.getElementById('d-exam').href = 'exam.html';
    chain.innerHTML = d.steps.map((s,i)=>`
      <div class="step">
        <span class="n">0${i+1}</span>
        <h4>${s.t}</h4>
        <p>${s.d}</p>
        <span class="tag">${s.tag}</span>
      </div>`).join('');
    detail.style.opacity = 1;
  }, 160);
  document.querySelectorAll('.tile').forEach(t=>t.setAttribute('aria-selected', String(t.dataset.el===key)));
}

document.querySelectorAll('.tile').forEach(t=>{
  t.addEventListener('click', ()=>{
    render(t.dataset.el);
    const top = document.getElementById('detail').getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({top, behavior:'smooth'});
  });
});

render('fe');

/* reveal */
const io = new IntersectionObserver(es=>{
  es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
},{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
