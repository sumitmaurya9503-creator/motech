(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();
/* nav */
const nav=$('#nav');if(nav){const onS=()=>nav.classList.toggle('stuck',scrollY>20);onS();addEventListener('scroll',onS,{passive:true})}
const burger=$('#burger'),mm=$('#mmenu');
if(burger&&mm){burger.onclick=()=>{burger.classList.toggle('on');mm.classList.toggle('on');document.body.style.overflow=mm.classList.contains('on')?'hidden':''};
 mm.querySelectorAll('a').forEach(a=>a.onclick=()=>{burger.classList.remove('on');mm.classList.remove('on');document.body.style.overflow=''})}
/* reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.rv').forEach((el,i)=>{el.style.transitionDelay=(i%3)*80+'ms';io.observe(el)});
/* open now */
(()=>{const cl=$('#callLink');if(!cl&&!$('#hrs'))return;
 const f=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());
 const g=t=>f.find(p=>p.type===t).value;const wd=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(g('weekday'));const m=(+g('hour')%24)*60+ +g('minute');
 const open=(wd>=1&&wd<=5&&m>=540&&m<1020)||(wd===6&&m>=540&&m<780);
 if(cl){cl.classList.toggle('closed',!open);cl.title=open?'Open now':'Closed now'}
 $$('#hrs li').forEach(li=>{if(li.dataset.d.split(',').includes(String(wd)))li.classList.add('today')})})();
/* stock data (admin uploads live in localStorage) */
const URL_='https://motecauto.co.uk/listing/';
const STOCK=[
{t:'SEAT Leon SE Copa CR TDI S-A Automatic Euro5',mk:'SEAT',mi:184999,f:'Diesel',g:'Automatic',p:2495,u:'seat-leon-se-copa-cr-tdi-s-a-automatic-euro5/'},
{t:'Iveco Daily 50 C15 Platform Lift',mk:'Iveco',mi:40694,f:'Diesel',g:'Manual',p:3995,u:'iveco-daily-50-c15-platform-lift/',tag:'low'},
{t:'Ford Transit 2.2 TDCi 85 PS Low Roof Van',mk:'Ford',mi:144000,f:'Diesel',g:'Manual',p:3995,u:'ford-transit-2-2-tdci-85-ps-low-roof-van/'},
{t:'Vauxhall Combo 1700 1.3 CDTi 16V Van 75 PS',mk:'Vauxhall',mi:57000,f:'Diesel',g:'Manual',p:2695,u:'vauxhall-combo1700-1-3-cdti-16-v-van-75-ps/'},
{t:'Jaguar X-Type SD 2.2',mk:'Jaguar',mi:147999,f:'Diesel',g:'Manual',p:2395,u:'jaguar-x-type-sd-2-2/'},
{t:'Peugeot 208 Allure e-HDi Automatic Euro5 (new cambelt & water pump)',mk:'Peugeot',mi:126000,f:'Diesel',g:'Automatic',p:3495,u:'peugeot-208-allure-e-hdi-s_a-automatic-euro5/'},
{t:'Fiat Panda Twin Air 4×4 Euro 6',mk:'Fiat',mi:90999,f:'Petrol',g:'Manual',p:4295,u:'fiat-panda-twin-air-4x4-euro-6/',tag:'deal'},
{t:'Renault Twingo 1.2 16V Pzaz, very low miles',mk:'Renault',mi:16000,f:'Petrol',g:'Manual',p:2995,u:'renault-twingo-1-2-16-v-pzaz/',tag:'low'},
{t:'Citroen C1 Feel Euro 5',mk:'Citroen',mi:53000,f:'Petrol',g:'Manual',p:4295,u:'citroen-c1/',tag:'low'},
{t:'Fiat Panda 0.9 Waze Edition Twinair 4×4 5dr (2019)',mk:'Fiat',mi:97000,f:'Petrol',g:'Manual',p:3995,u:'fiat-panda/',tag:'deal'},
{t:'Morris 1000 2 Door',mk:'Morris',mi:53000,f:'Petrol',g:'Manual',p:5495,u:'morris-1000-2-door/',tag:'low'}];
let DATA=STOCK;try{const j=JSON.parse(localStorage.getItem('motec_cars')||'null');if(Array.isArray(j))DATA=j}catch(e){}
const live=()=>DATA.filter(s=>!s.sold);
const fmt=n=>(+n).toLocaleString('en-GB');
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sil='<svg viewBox="0 0 200 80" fill="#e9e5de" aria-hidden="true"><path d="M8 56 L16 45 Q22 38 34 36 L64 31 Q78 13 102 12 L130 14 Q148 17 158 32 L184 38 Q194 40 196 50 L197 57 Q197 61 191 61 L10 61 Z"/><circle cx="52" cy="60" r="12" fill="#14161a" stroke="#e9e5de" stroke-width="3"/><circle cx="152" cy="60" r="12" fill="#14161a" stroke="#e9e5de" stroke-width="3"/></svg>';
function card(s){
 const img=s.imgs&&s.imgs[0]?`<img src="${s.imgs[0]}" alt="${esc(s.t)}" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:1">`:sil;
 const tag=s.tag?`<span class="tag ${s.tag==='deal'?'g':''}">${s.tag==='deal'?'Great price':'Low mileage'}</span>`:'';
 const link=s.u?`<a class="more" href="${esc(s.u.startsWith('http')?s.u:URL_+s.u)}" target="_blank" rel="noopener">Details →</a>`:`<button class="more" data-id="${esc(s.id)}">Details →</button>`;
 return `<article class="car"><div class="pic">${tag}${img}</div><div class="cbody"><h3>${esc(s.t)}</h3><div class="specs">${s.yr?`<span>${esc(s.yr)}</span>`:''}<span>${fmt(s.mi)} miles</span><span>${esc(s.f)}</span><span>${esc(s.g)}</span></div><div class="cfoot"><span class="price">£${fmt(s.p)}</span>${link}</div></div></article>`}
const EMPTY='<div class="empty">No vehicles match those filters. Try widening your search or call us on 01437 765 608.</div>';
const makes=[...new Set(live().map(s=>s.mk))].sort();
['fMake','hMake'].forEach(id=>{const el=$('#'+id);if(el)makes.forEach(m=>el.add(new Option(m,m)))});
const ns=$('#nStock');if(ns)ns.textContent=live().length;
const grid=$('#grid');let seg='all';
function render(){
 if(!grid)return;
 if(grid.dataset.featured){const l=live().slice(0,+grid.dataset.featured);grid.innerHTML=l.length?l.map(card).join(''):EMPTY;return}
 const v=id=>($('#'+id)||{}).value||'';
 const mk=v('fMake'),fu=v('fFuel'),ge=v('fGear'),so=v('fSort')||'p-asc',mp=+v('fPrice');
 const l=live().filter(s=>(!mk||s.mk===mk)&&(!fu||s.f===fu)&&(!ge||s.g===ge)&&(!mp||s.p<=mp)&&(seg==='all'||s.tag===seg));
 l.sort((a,b)=>so==='p-asc'?a.p-b.p:so==='p-desc'?b.p-a.p:a.mi-b.mi);
 const c=$('#count');if(c)c.textContent=l.length+' vehicle'+(l.length===1?'':'s');
 grid.innerHTML=l.length?l.map(card).join(''):EMPTY}
if($('#fMake')){
 ['fMake','fFuel','fGear','fPrice','fSort'].forEach(id=>{$('#'+id).onchange=render});
 $$('.chip').forEach(c=>c.onclick=()=>{$$('.chip').forEach(x=>x.classList.remove('on'));c.classList.add('on');seg=c.dataset.seg;render()});
 const qp=new URLSearchParams(location.search),note=$('#note');
 const setv=(id,val)=>{const el=$('#'+id);if(el&&val)el.value=val};
 const mkq=qp.get('make');
 if(mkq){const hit=makes.find(m=>m.toLowerCase()===mkq.toLowerCase());if(hit)setv('fMake',hit);else if(note)note.textContent='We have no '+mkq+' in stock right now, so here is everything available. Call 01437 765 608 and we can keep an eye out for you.'}
 setv('fFuel',qp.get('fuel'));setv('fGear',qp.get('gear'));setv('fPrice',qp.get('price'))}
render();
/* details modal */
(()=>{const m=$('#cm');if(!m||!grid)return;const big=$('#cmi');
 function open(c){const im=c.imgs&&c.imgs.length?c.imgs:[];big.style.display=im.length?'block':'none';big.src=im[0]||'';
  $('#cmt').innerHTML=im.length>1?im.map((x,i)=>`<img src="${x}" class="${i?'':'on'}" alt="">`).join(''):'';
  $('#cmh').textContent=c.t;$('#cmp').textContent='£'+fmt(c.p);
  $('#cms').innerHTML=[c.yr,fmt(c.mi)+' miles',c.f,c.g].filter(Boolean).map(x=>`<span>${esc(x)}</span>`).join('');
  $('#cmd').textContent=c.desc||'Get in touch for more details, photos or to arrange a viewing.';
  $('#cme').href='mailto:contactmotecauto@gmail.com?subject='+encodeURIComponent('Enquiry: '+c.t)+'&body='+encodeURIComponent('Hi, I am interested in the '+c.t+' (£'+fmt(c.p)+').');
  m.classList.add('on');document.body.style.overflow='hidden'}
 function close(){m.classList.remove('on');document.body.style.overflow=''}
 grid.addEventListener('click',e=>{const b=e.target.closest('button.more');if(!b)return;const c=DATA.find(x=>String(x.id)===b.dataset.id);if(c)open(c)});
 $('#cmt').addEventListener('click',e=>{const i=e.target.closest('img');if(!i)return;big.src=i.src;$('#cmt').querySelectorAll('img').forEach(x=>x.classList.toggle('on',x===i))});
 $('#cmx').onclick=close;m.addEventListener('click',e=>{if(e.target===m)close()});addEventListener('keydown',e=>{if(e.key==='Escape'&&m.classList.contains('on'))close()})})();
/* brands + marquee */
const br=$('#brands');if(br)['Audi','BMW','Ford','Mercedes Benz','Peugeot','Volkswagen'].forEach(b=>{const a=document.createElement('a');a.href='cars.html?make='+encodeURIComponent(b);a.textContent=b;br.append(a)});
const mq=$('#marq');if(mq){const h=['Audi','BMW','Ford','Mercedes Benz','Peugeot','Volkswagen','Toyota','Land Rover','Jaguar','Porsche','Vauxhall','Nissan'].map(b=>`<span>${b}</span>`).join('');mq.innerHTML=h+h}
/* forms (open the visitor's email app) */
const bf=$('#bookForm');if(bf)bf.onsubmit=e=>{e.preventDefault();const f=new FormData(bf);const body=`Name: ${f.get('name')}\nPhone: ${f.get('phone')}\nRegistration: ${String(f.get('reg')).toUpperCase()}\nService: ${f.get('svc')}\nPreferred date: ${f.get('date')||'Flexible'}\nNotes: ${f.get('note')||'-'}`;location.href='mailto:contactmotecauto@gmail.com?subject='+encodeURIComponent('Booking request: '+f.get('svc'))+'&body='+encodeURIComponent(body)};
const cf=$('#contactForm');if(cf)cf.onsubmit=e=>{e.preventDefault();const f=new FormData(cf);const body=`Name: ${f.get('name')}\nPhone: ${f.get('phone')||'-'}\nEmail: ${f.get('email')||'-'}\n\n${f.get('msg')}`;location.href='mailto:contactmotecauto@gmail.com?subject='+encodeURIComponent('Website enquiry from '+f.get('name'))+'&body='+encodeURIComponent(body)};
/* studio teaser loop */
(()=>{const L=$$('#demo i');if(!L.length||matchMedia('(prefers-reduced-motion:reduce)').matches)return;let z=1,c=0;L.forEach((l,i)=>l.style.zIndex=i===0?1:0);
 setInterval(()=>{if(document.hidden)return;const n=(c+1)%L.length,l=L[n];l.style.transition='none';l.style.zIndex=++z;l.style.clipPath='circle(0px at 50% 58%)';l.offsetWidth;l.style.transition='clip-path 1.1s cubic-bezier(.6,0,.2,1)';l.style.clipPath='circle(80% at 50% 58%)';c=n},2800)})();
})();
