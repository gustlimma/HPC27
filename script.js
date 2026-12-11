const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];

// House illustration (hero, before/after, color picker)
function house(color, worn){
  const w = worn ? `<path d="M30 80l14 6M60 100l16-5M110 85l14 8M140 108l12-4" stroke="#8d867d" stroke-width="3" stroke-linecap="round"/>` : '';
  return `<svg class="house" viewBox="0 0 200 150" role="img" aria-label="House illustration"><rect width="200" height="150" fill="none"/>
  <path d="M10 70L100 12l90 58z" fill="#6b5a4e"/><rect x="24" y="70" width="152" height="68" fill="${color}"/>
  <rect x="82" y="94" width="36" height="44" rx="3" fill="#fff"/><circle cx="111" cy="117" r="2.5" fill="${color}"/>
  <rect x="38" y="88" width="30" height="28" fill="#fff"/><rect x="132" y="88" width="30" height="28" fill="#fff"/>
  <path d="M53 88v28M38 102h30M147 88v28M132 102h30" stroke="${color}" stroke-width="2"/>${w}
  <rect x="0" y="138" width="200" height="6" fill="#d9cfc5"/></svg>`;
}
const paint = () => $$('[data-house]').forEach(el => el.innerHTML = house(el.dataset.house, el.dataset.worn));
paint();
// Menu + header
const nav=$('#nav'),mb=$('#menuBtn');
mb.onclick=()=>mb.setAttribute('aria-expanded',nav.classList.toggle('open'));
$$('#nav a').forEach(a=>a.onclick=()=>{nav.classList.remove('open');mb.setAttribute('aria-expanded','false')});
addEventListener('scroll',()=>$('#header').classList.toggle('sc',scrollY>10),{passive:true});

// Services
const services={
 painting:[['🎨','Interior painting','Clean, durable finishes for walls, ceilings and trim.'],['🏠','Exterior painting','Protect siding and trim from sun, rain and snow.'],['🗄️','Cabinet painting','Refresh kitchen and bath cabinets without a full remodel.'],['🧱','Drywall & sheetrock repair','Patch holes, cracks and damage before painting.'],['🪵','Deck painting','Seal and color your deck so it lasts longer.'],['🏡','House painting','Complete residential and commercial painting.']],
 roofing:[['🛠️','Roof repairs','Fix leaks and damaged areas before they spread.'],['🏠','Roof replacement','A full new roof built for safety and durability.'],['📐','New roof installation','Proper installation for new construction and additions.']],
 carpentry:[['🪚','Interior carpentry','Trim, framing and repairs that support your project.'],['🔨','Exterior carpentry','Fix rotted boards and siding before painting.']],
 extras:[['💦','Power washing','Remove dirt, mold and mildew from siding, decks and walkways.'],['🧹','House cleaning','Get your property clean and ready after the work is done.']]
};
function showTab(t){
  $('#cards').innerHTML=services[t].map(([i,h,p])=>`<article class="card"><i>${i}</i><h3>${h}</h3><p>${p}</p><a href="#contact">Get a free quote</a></article>`).join('');
  $$('.tab').forEach(b=>b.classList.toggle('is-active',b.dataset.tab===t));
}
$$('.tab').forEach(b=>b.onclick=()=>showTab(b.dataset.tab));showTab('painting');

// Current season (Connecticut)
const month=new Date().getMonth()+1;
$$('#seasonsGrid article').forEach(a=>a.classList.toggle('cur',a.dataset.m.split(',').includes(String(month))));

// Escolher estação: troca o fundo da seção Sobre (IMG/fundo1..4.jpg)
const arts=$$('#seasonsGrid article'),bgs=$$('.about-bg i');
function pick(i){
  arts.forEach((a,j)=>{a.classList.toggle('sel',j===i);a.setAttribute('aria-pressed',j===i)});
  bgs.forEach((b,j)=>b.classList.toggle('on',j===i));
}
arts.forEach((a,i)=>{
  a.tabIndex=0;a.setAttribute('role','button');
  a.onclick=()=>pick(i);
  a.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(i)}};
});
pick(Math.max(0,arts.findIndex(a=>a.classList.contains('cur'))));

// 3-step quote form -> prefilled email (works for every .qform on the page)
$$('.qform').forEach(form=>{
  const steps=$$('.step',form),dots=$$('.dots li',form),next=$('.next',form),back=$('.back',form),err=$('.err',form);
  let s=0;
  function go(n){s=n;steps.forEach((x,i)=>x.classList.toggle('on',i===n));dots.forEach((d,i)=>d.classList.toggle('on',i<=n));
    back.hidden=n===0;next.textContent=n===2?'Send request':'Continue';err.textContent='';}
  back.onclick=()=>go(s-1);
  next.onclick=()=>{
    const bad=$$('input[required]',steps[s]).find(i=>!i.value.trim());
    if(bad){err.textContent='Please fill in this field to continue.';bad.focus();return;}
    if(s<2)return go(s+1);
    const f=new FormData(form);
    const body=`Hi HPC Construction,\n\nI'd like a free estimate.\nService: ${f.get('service')}\nLocation: ${f.get('place')}\nName: ${f.get('name')}\nPhone: ${f.get('phone')}`;
    location.href='mailto:contact@hpcconstructionct.com?subject='+encodeURIComponent('Free estimate request')+'&body='+encodeURIComponent(body);
  };
});
$('#year').textContent=new Date().getFullYear();
