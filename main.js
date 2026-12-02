// menu
const burger=document.querySelector('.burger'),menu=document.querySelector('nav ul');
if(burger)burger.onclick=()=>menu.classList.toggle('open');
// scroll reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.reveal,.card').forEach((el,i)=>{if(!el.classList.contains('reveal'))el.classList.add('reveal');el.style.transitionDelay=(i%4)*0.1+'s';io.observe(el)});
// back to top
const top=document.getElementById('top');
window.addEventListener('scroll',()=>{top.style.display=scrollY>400?'block':'none'});
top.onclick=()=>scrollTo({top:0,behavior:'smooth'});
// counters
document.querySelectorAll('[data-count]').forEach(el=>{
 const o=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;o.disconnect();const t=+el.dataset.count;let n=0;const step=Math.max(1,Math.ceil(t/60));
 const id=setInterval(()=>{n=Math.min(t,n+step);el.textContent=n.toLocaleString('ar-EG')+(el.dataset.suffix||'');if(n>=t)clearInterval(id)},25)});o.observe(el)});
// filters
document.querySelectorAll('.filters').forEach(f=>f.querySelectorAll('button').forEach(b=>b.onclick=()=>{
 f.querySelectorAll('button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
 document.querySelectorAll('.card[data-cat]').forEach(c=>c.classList.toggle('hide',b.dataset.f!=='all'&&c.dataset.cat!==b.dataset.f))}));
// parallax on hero
const hero=document.querySelector('.hero');
if(hero)hero.addEventListener('mousemove',e=>{const x=(e.clientX/innerWidth-.5)*20;hero.querySelectorAll('.pyramid,.sun').forEach((p,i)=>p.style.marginRight=(x*(i+1))+'px')});
// booking form
const form=document.getElementById('bookForm');
if(form){
 const prices={cairo:3500,luxor:4200,aswan:4000,alex:2800,sharm:5200,siwa:3600,hurghada:4800,nile:6500};
 const names={cairo:'القاهرة والأهرامات',luxor:'الأقصر',aswan:'أسوان وأبو سمبل',alex:'الإسكندرية',sharm:'شرم الشيخ',siwa:'واحة سيوة',hurghada:'الغردقة',nile:'رحلة نيلية أقصر-أسوان'};
 const cls={eco:1,comfort:1.3,lux:1.8};const today=new Date().toISOString().split('T')[0];
 form.depart.min=today;form.ret.min=today;
 form.depart.onchange=()=>{form.ret.min=form.depart.value};
 const q=new URLSearchParams(location.search).get('dest');if(q&&prices[q])form.dest.value=q;
 const val=()=>{let t=0;const d=+form.adults.value||0,c=+form.kids.value||0;
  if(form.dest.value)t=prices[form.dest.value]*cls[form.cls.value]*(d+c*.5);
  form.querySelectorAll('input[name=extra]:checked').forEach(x=>t+=+x.dataset.p*(d+c));return Math.round(t)};
 const upd=()=>{const s=document.getElementById('sum');
  s.innerHTML=form.dest.value?`<b>الوجهة:</b> ${names[form.dest.value]}<br><b>المسافرون:</b> ${form.adults.value} بالغ، ${form.kids.value} طفل<br><b>الإجمالي التقديري:</b> <span class="total">${val().toLocaleString('ar-EG')} جنيه</span>`:'اختر الوجهة لعرض السعر التقديري.'};
 form.addEventListener('input',upd);upd();
 const set=(n,m)=>{form[n].parentElement.querySelector('.err').textContent=m};
 form.onsubmit=e=>{e.preventDefault();let ok=true;
  const chk=(n,c,m)=>{set(n,c?'':m);if(c)return;ok=false};
  chk('fullname',form.fullname.value.trim().length>=3,'اكتب الاسم الكامل');
  chk('email',/^\S+@\S+\.\S+$/.test(form.email.value),'بريد إلكتروني غير صحيح');
  chk('phone',/^[+\d\s-]{8,16}$/.test(form.phone.value),'رقم هاتف غير صحيح');
  chk('country',form.country.value.trim().length>1,'اكتب الجنسية');
  chk('dest',!!form.dest.value,'اختر الوجهة');
  chk('depart',!!form.depart.value,'اختر تاريخ السفر');
  chk('ret',!!form.ret.value&&form.ret.value>=form.depart.value,'تاريخ العودة بعد السفر');
  chk('adults',+form.adults.value>=1,'بالغ واحد على الأقل');
  if(!form.terms.checked){ok=false;alert('يجب الموافقة على الشروط')}
  if(!ok)return;
  const ref='EG-'+Math.random().toString(36).slice(2,8).toUpperCase();
  document.getElementById('ref').textContent=ref;
  document.getElementById('mname').textContent=form.fullname.value;
  document.getElementById('mtotal').textContent=val().toLocaleString('ar-EG')+' جنيه';
  document.getElementById('modal').classList.add('open');form.reset();upd()};
 document.getElementById('close').onclick=()=>document.getElementById('modal').classList.remove('open');
}
