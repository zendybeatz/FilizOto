const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
$('#nav').onclick=()=>{ $('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false') };
document.addEventListener('click',e=>{
 const a=e.target.closest('a[data-ev]');
 if(a){(window.dataLayer=window.dataLayer||[]).push({event:'filiz_'+a.dataset.ev,page:location.pathname});
 if(a.dataset.ev==='tel'&&window.gtag)gtag('event','conversion',{send_to:'AW-18649057260/tbqlCJXl2tEdEOyPyLxF',value:1.0,currency:'TRY'});}
});
(function(){window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','AW-18649057260');
 const g=document.createElement('script');g.async=true;g.src='https://www.googletagmanager.com/gtag/js?id=AW-18649057260';document.head.appendChild(g)})();
if($('.show')){
 let n=0,timer,pin='',pending=0;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'), frames=all('figure');
 function slide(delta){
 n=(n+delta+3)%3;
 frames.forEach((el,i)=>{el.classList.toggle('active',i===n);el.setAttribute('aria-hidden',i!==n)});
 $('.show').classList.add('ready')
 }
 function pause(stop){
 clearInterval(timer);timer=stop?0:setInterval(()=>{if(!document.hidden)slide(1)},6800);
 document.body.classList.toggle('paused',stop);
 $('#play').textContent=stop?'▶':'Ⅱ';
 $('#play').setAttribute('aria-label',stop?'Hareketi başlat':'Hareketi durdur')
 }
 slide(0);pause(reduced.matches);
 reduced.onchange=()=>pause(reduced.matches);
 $('#play').onclick=()=>pause(!!timer);
 $('#prev').onclick=()=>{pause(true);slide(-1)};
 $('#next').onclick=()=>{pause(true);slide(1)};
 let start;
 $('.show').ontouchstart=e=>start=e.touches[0].clientX;
 $('.show').ontouchend=e=>{let d=start-e.changedTouches[0].clientX;if(Math.abs(d)>50){pause(true);slide(Math.sign(d))}};
 const msg=()=>$('.form a').href='https://wa.me/905349602514?text='+encodeURIComponent(['Merhaba, '+$('#issue').value+'.',$('#loc').value.trim(),pin,'Ücret ve tahmini varış süresi nedir?'].filter(Boolean).join(' '));
 $('#issue').onchange=$('#loc').oninput=msg;msg();
 $('#gps').onclick=()=>{
 const id=++pending,wa=()=>{msg();location.href=$('.form a').href},
 done=(t,go)=>{$('output').textContent=t;$('#gps').disabled=false;if(go)wa()};
 const fail=()=>done('Konum alınamadı, WhatsApp konumsuz açılıyor.',1);
 if(!navigator.geolocation)return fail();
 $('#gps').disabled=true;$('output').textContent='Konum alınıyor…';
 navigator.geolocation.getCurrentPosition(({coords:c})=>{
 if(id!==pending)return;
 pin='https://maps.google.com/?q='+c.latitude.toFixed(6)+','+c.longitude.toFixed(6);
 done('Konum eklendi, WhatsApp açılıyor…',1)
 },fail,{timeout:8000,enableHighAccuracy:true,maximumAge:60000})
 };
 if('IntersectionObserver'in window){
 const ob=new IntersectionObserver(items=>items.forEach(({target:x,isIntersecting:v})=>{
 if(!v)return;ob.unobserve(x);if(reduced.matches)return;
 x.classList.add('in');
 if(x.matches('.stats'))x.querySelectorAll('b').forEach(b=>{let end=+b.textContent,t=performance.now();function count(now){let p=Math.min(1,Math.max(0,(now-t)/800));b.textContent=Math.round(end*p);if(p<1)requestAnimationFrame(count)}requestAnimationFrame(count)})
 }));
 all('.reveal,.stats').forEach(x=>ob.observe(x))
 }
}
