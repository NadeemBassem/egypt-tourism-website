// ---- helpers
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
// ---- splash screen: 10 seconds, once per browser session
(function(){
 const sp=$('#splash');if(!sp)return;
 if(sessionStorage.getItem('splashSeen')){sp.remove();return}
 document.body.classList.add('splashing');
 const phrases=['أرض الفراعنة','هبة النيل','مهد الحضارة','أرض الأهرامات','مرحبًا بك في مصر'];
 let left=10,pi=0;const c=$('#count'),t=$('#splashText');
 const iv=setInterval(()=>{left--;c.textContent=left;if(left%2===0){pi=(pi+1)%phrases.length;t.textContent=phrases[pi]}},1000);
 // gold particles
 const cv=$('#splashCanvas'),x=cv.getContext('2d');let W,H,ps=[];
 const rs=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};rs();addEventListener('resize',rs);
 for(let i=0;i<90;i++)ps.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2+.5,s:Math.random()*.8+.2,a:Math.random()});
 let raf;(function draw(){x.clearRect(0,0,W,H);ps.forEach(p=>{p.y-=p.s;p.a+=.02;if(p.y<0){p.y=H;p.x=Math.random()*W}x.fillStyle='rgba(243,215,122,'+(.35+.35*Math.sin(p.a))+')';x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()});raf=requestAnimationFrame(draw)})();
 setTimeout(()=>{clearInterval(iv);sp.classList.add('out');setTimeout(()=>{cancelAnimationFrame(raf);sp.remove();document.body.classList.remove('splashing');sessionStorage.setItem('splashSeen','1');document.dispatchEvent(new Event('splashdone'))},900)},10000);
})();
// ---- menu
const burger=$('.burger'),menu=$('nav ul');
if(burger)burger.onclick=()=>menu.classList.toggle('open');
// ---- scroll progress + back to top + header shrink
const prog=$("#progress"),toTop=$("#top");
addEventListener('scroll',()=>{const h=document.documentElement;prog.style.width=(scrollY/(h.scrollHeight-innerHeight||1)*100)+'%';toTop.style.display=scrollY>400?'block':'none';$('header').classList.toggle('small',scrollY>40)});
toTop.onclick=()=>scrollTo({top:0,behavior:'smooth'});
// ---- reveal on scroll (re-checks when filters change)
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}}),{threshold:.1});
$$('section.reveal,.card,.fact,.tip,.tl,.stat,.qa').forEach((el,i)=>{el.classList.add('reveal');el.style.transitionDelay=(i%4)*0.08+'s';io.observe(el)});
// ---- counters
$$('[data-count]').forEach(el=>{const o=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;o.disconnect();const t=+el.dataset.count;let n=0;const step=Math.max(1,Math.ceil(t/60));const id=setInterval(()=>{n=Math.min(t,n+step);el.textContent=n.toLocaleString('ar-EG')+(el.dataset.suffix||'');if(n>=t)clearInterval(id)},25)});o.observe(el)});
// ---- filters (category tabs)
$$('.filters').forEach(f=>$$('button',f).forEach(b=>b.onclick=()=>{
 $$('button',f).forEach(x=>x.classList.remove('on'));b.classList.add('on');
 let k=0;$$('.card[data-cat]').forEach(c=>{const show=b.dataset.f==='all'||c.dataset.cat===b.dataset.f;c.classList.toggle('hide',!show);
  if(show){c.classList.remove('pop');c.classList.add('show');c.style.transitionDelay='0s';void c.offsetWidth;c.style.animationDelay=(k++*60)+'ms';c.classList.add('pop')}})}));
// ---- typewriter
$$('.type').forEach(el=>{const t=el.dataset.text;let i=0;const go=()=>{const id=setInterval(()=>{el.textContent=t.slice(0,++i);if(i>=t.length)clearInterval(id)},45)};
 if(document.body.classList.contains('splashing'))document.addEventListener('splashdone',go);else go()});
// ---- hero dust particles
$$('canvas.dust').forEach(cv=>{const x=cv.getContext('2d');let W,H;const ps=[];const rs=()=>{W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight};rs();addEventListener('resize',rs);
 for(let i=0;i<45;i++)ps.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2+.4,vx:(Math.random()-.5)*.3,vy:-Math.random()*.5-.1});
 (function d(){x.clearRect(0,0,W,H);ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.y<0){p.y=H;p.x=Math.random()*W}x.fillStyle='rgba(243,215,122,.5)';x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()});requestAnimationFrame(d)})()});
// ---- parallax hero
const hero=$('.hero');
if(hero){hero.addEventListener('mousemove',e=>{const x=(e.clientX/innerWidth-.5)*24;$$('.pyramid,.sun',hero).forEach((p,i)=>p.style.marginRight=(x*(i+1))+'px')});
 addEventListener('scroll',()=>{$('h1',hero).style.transform='translateY('+(scrollY*.25)+'px)'})}
// ---- 3D tilt on cards
$$('.card').forEach(c=>{c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(700px) rotateY('+x*8+'deg) rotateX('+(-y*8)+'deg) translateY(-6px)'});c.addEventListener('mouseleave',()=>c.style.transform='')});
// ---- button ripple
$$('.btn').forEach(b=>b.addEventListener('click',e=>{const r=document.createElement('span');r.className='ripple';const k=b.getBoundingClientRect();r.style.left=(e.clientX-k.left)+'px';r.style.top=(e.clientY-k.top)+'px';b.appendChild(r);setTimeout(()=>r.remove(),700)}));
// ---- golden cursor sparkles
let last=0;addEventListener('mousemove',e=>{const n=Date.now();if(n-last<60)return;last=n;const s=document.createElement('i');s.className='spark';s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';document.body.appendChild(s);setTimeout(()=>s.remove(),800)});
// ---- FAQ accordion
$$('.qa button').forEach(b=>b.onclick=()=>{const q=b.parentElement;const open=q.classList.contains('open');$$('.qa').forEach(x=>x.classList.remove('open'));if(!open)q.classList.add('open')});
// ---- details popup for cards
const info=$('#info');
function openInfo(c){const m=$('.more',c);if(!m)return;$('#infoTitle').textContent=$('h3',c).textContent;$('#infoText').textContent=$('p',m).textContent;$('#infoFacts').innerHTML=$('ul',m).innerHTML;
 const img=m.dataset.img;$('#infoImg').style.backgroundImage=img?'url('+img+'.jpg)':'none';$('#infoImg').style.display=img?'block':'none';
 const bk=$('#infoBook');if(m.dataset.book){bk.href='booking.html?dest='+m.dataset.book;bk.style.display='inline-block'}else bk.style.display='none';info.classList.add('open')}
$$('.card[data-cat]').forEach(c=>{c.addEventListener('click',()=>openInfo(c));c.addEventListener('keydown',e=>{if(e.key==='Enter')openInfo(c)})});
if(info){$('#infoClose').onclick=()=>info.classList.remove('open');info.addEventListener('click',e=>{if(e.target===info)info.classList.remove('open')});addEventListener('keydown',e=>{if(e.key==='Escape')info.classList.remove('open')})}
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
