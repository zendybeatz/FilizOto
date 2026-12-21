const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
$('#nav').onclick=()=>{ $('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false') };
document.addEventListener('click',e=>{
 const a=e.target.closest('a[data-ev]');
 if(a)(window.dataLayer=window.dataLayer||[]).push({event:'filiz_'+a.dataset.ev,page:location.pathname});
});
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
 const id=++pending,done=s=>{$('output').textContent=s;$('#gps').disabled=false;msg()};
 if(pin){pin='';$('#gps').textContent='◎ Konumumu ekle';done('Konum kaldırıldı.');return}
 const fail=()=>done('Konum alınamadı. Mahalle veya yol adını yazabilirsiniz.');
 if(!navigator.geolocation)return fail();
 $('#gps').disabled=true;$('output').textContent='Konum bekleniyor…';
 navigator.geolocation.getCurrentPosition(({coords:c})=>{
 if(id!==pending)return;
 pin='https://maps.google.com/?q='+c.latitude.toFixed(6)+','+c.longitude.toFixed(6);
 $('#gps').textContent='Konumu kaldır';done('Konum mesajınıza eklendi. WhatsApp’ta kontrol edip gönderin.')
 },fail,{timeout:10000,enableHighAccuracy:true})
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
