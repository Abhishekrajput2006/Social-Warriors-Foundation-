
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
document.documentElement.classList.add('js');
let n=0;$$('main h1,main h2,main h3,main p,main .btn,main figure,main li,main article,main .frame,main .card,main .zig>div,main .blocks>div,main .row,main details,main form,main .pillars span,main .tiles a,main .shot,main iframe,main blockquote,footer .three>div').forEach(el=>{if(el.closest('.hero,.banner,.rv,.box,.fw'))return;el.classList.add('rv',n++%2?'r':'l')});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
$$('.rv').forEach((el,i)=>{el.style.transitionDelay=(i%3)*.12+'s';io.observe(el)});
const sl=$$('.slides img');if(sl.length){let i=0,run=!matchMedia('(prefers-reduced-motion:reduce)').matches;setInterval(()=>{if(!run)return;sl[i].classList.remove('on');i=(i+1)%sl.length;sl[i].classList.add('on')},5000);$('.pause').onclick=e=>{run=!run;e.currentTarget.innerHTML='<svg class="ic" viewBox="0 0 24 24"><path d="'+(run?'M9 6v12M15 6v12':'M8 5l11 7-11 7z')+'"/></svg>'}}
const items=$$('.items>*'),sheet=$('.sheet'),more=$('.items button'),active=$('.items .on');
function setSheet(open){sheet.classList.toggle('open',open);more.setAttribute('aria-expanded',open);items.forEach(x=>x.classList.toggle('on',x===(open?more:active)))}
more.onclick=()=>setSheet(!sheet.classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('.dock,.sheet'))setSheet(false)});
$$('form[data-subject]').forEach(f=>f.onsubmit=e=>{e.preventDefault();const body=[...new FormData(f)].map(([k,v])=>k+': '+v).join('\n');location='mailto:Socialwarriorsfoundation@gmail.com?subject='+encodeURIComponent(f.dataset.subject)+'&body='+encodeURIComponent(body)});
$$('.chips button').forEach(b=>b.onclick=()=>{b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));if(b.dataset.f)$$('.shot').forEach(s=>s.hidden=b.dataset.f!='all'&&s.dataset.c!=b.dataset.f);else give()});
function give(){const a=$('.amt .on');if(a)$('#give').href='mailto:Socialwarriorsfoundation@gmail.com?subject='+encodeURIComponent('I want to donate '+a.textContent)}give();
$$('.shot').forEach(s=>s.onclick=()=>{const d=document.createElement('div');d.className='light';d.append(s.firstChild.cloneNode());d.onclick=()=>d.remove();document.body.append(d)});

// Payment settings. Put the Foundation's verified UPI ID between the quotes, e.g. 'name@bank'
const UPI_ID='';
const WHATSAPP='917484006856';
const waLink=(title,f)=>'https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(title+'\n'+[...new FormData(f)].filter(([,v])=>v.trim()).map(([k,v])=>k+': '+v.trim()).join('\n'));
$$('form.wa').forEach(f=>f.onsubmit=e=>{e.preventDefault();window.open(waLink(f.dataset.title,f),'_blank')});
const don=$('#don');
if(don){
const amount=don.elements.Amount,picks=$$('.pick button');
const mark=()=>picks.forEach(b=>b.classList.toggle('on',b.dataset.a===amount.value));
picks.forEach(b=>b.onclick=()=>{amount.value=b.dataset.a;mark()});amount.oninput=mark;
don.onsubmit=e=>{e.preventDefault();$('#sum').textContent=amount.value;$('#send').href=waLink('Donation details',don);
if(UPI_ID){const u='upi://pay?pa='+encodeURIComponent(UPI_ID)+'&pn='+encodeURIComponent('Social Warriors Foundation')+'&am='+amount.value+'&cu=INR';
$('#upi').hidden=false;$('#noupi').hidden=true;$('#vpa').textContent=UPI_ID;$('#upilink').href=u;$('#qr').innerHTML='';if(window.QRCode)new QRCode($('#qr'),{text:u,width:200,height:200})}
$$('.prog li').forEach((l,i)=>l.classList.toggle('on',i===1));don.hidden=true;$('#pay').hidden=false;$('#pay').classList.add('in');$('#give').scrollIntoView()};
$('#back').onclick=()=>{$('#pay').hidden=true;don.hidden=false;$$('.prog li').forEach((l,i)=>l.classList.toggle('on',!i))};
}

;(()=>{const b=document.querySelector('.burger'),n=document.querySelector('header nav');if(!b||!n)return;
const set=o=>{n.classList.toggle('open',o);b.classList.toggle('open',o);b.setAttribute('aria-expanded',o)};
b.onclick=()=>set(!n.classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('header'))set(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')set(false)})})();
;(()=>{const list=[...document.querySelectorAll('.items>a')];
const start=document.querySelector('.items .on');
list.forEach(a=>a.addEventListener('click',()=>{document.querySelectorAll('.items>*').forEach(x=>x.classList.toggle('on',x===a))}));
addEventListener('pageshow',e=>{if(e.persisted)document.querySelectorAll('.items>*').forEach(x=>x.classList.toggle('on',x===start))})})();
