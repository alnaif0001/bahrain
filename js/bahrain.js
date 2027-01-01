/* Bahrain only: the year of pearls (home), the season and the sixty oysters (pearl.html), and eat.html#z-<city> opening on one city */
(function(){
'use strict';
var d=document,$=function(i){return d.getElementById(i)},A=function(s,r){return[].slice.call((r||d).querySelectorAll(s))},w=$('when');
if(w){var M=JSON.parse(w.dataset.months),bs=A('[data-m]',w),tk=w.querySelector('.tank'),
 set=function(n){$('sx-a').textContent=M[n][0]+'°';$('sx-s').textContent=M[n][1]+'°';$('sx-t').textContent=M[n][2];tk.style.setProperty('--h',M[n][3]+'%');bs.forEach(function(b,i){b.setAttribute('aria-pressed',String(i===n))})};
 bs.forEach(function(b,i){b.addEventListener('click',function(){set(i)})});set(new Date(Date.now()+108e5).getUTCMonth())}
var g=d.querySelector('.gg');
if(g){var L=JSON.parse(g.dataset.levels),gb=A('[data-g]'),cur=4,go=function(n){cur=Math.max(0,Math.min(gb.length-1,n));$('gc').innerHTML=$('g-'+cur).innerHTML;gb.forEach(function(b,i){b.setAttribute('aria-pressed',String(i===cur))});
  g.querySelector('.gt').style.setProperty('--d',L[cur]+'%');var b=gb[cur];b.parentNode.scrollTo({left:b.offsetLeft-b.parentNode.clientWidth/2+b.clientWidth/2,behavior:'smooth'})};
 gb.forEach(function(b,i){b.addEventListener('click',function(){go(i)})});A('[data-gs]').forEach(function(b){b.addEventListener('click',function(){go(cur+ +b.dataset.gs)})})}
/* sixty oysters, 4.5% each: nothing is kept */
var o=A('.oy');
if(o.length){var n=0,p=0,say=function(){$('oy-n').textContent=n;$('oy-p').textContent=p;
  $('oy-t').textContent=!n?'ابدأ بأي وحدة.':n<60?(p?'لقيت وحدة! كمّل.':'كمّل، أغلب المحار فاضي.'):p===0?'ولا لؤلؤة. تصير كثير، والغيص كان يرجع بكرة.':p<4?'هذا المعتاد: ثنتين أو ثلاث من كل ستين.':'حظك حلو! هذا أكثر من المعتاد.'},
 op=function(b){if(b.dataset.o)return;n++;var w=Math.random()<.045;if(w)p++;b.dataset.o=w?'p':'e';b.setAttribute('aria-label',w?'فيها لؤلؤة':'فاضية')};
 o.forEach(function(b){b.addEventListener('click',function(){op(b);say()})});$('oy-all').addEventListener('click',function(){o.forEach(op);say()});
 $('oy-new').addEventListener('click',function(){n=p=0;o.forEach(function(b,i){delete b.dataset.o;b.setAttribute('aria-label','محارة '+(i+1))});say()})}
/* routes: a route that stays in Manama and Muharraq opens the lens to the whole frame */
var rm=d.querySelector('.rmap .mp');
if(rm){var sv=rm.querySelector('svg'),vb=sv.getAttribute('viewBox'),H=+vb.split(' ')[3],X=655,Y=585,W=333,V=264,P=A('.pt',rm).map(function(p){var x=parseFloat(p.style.left)*10,y=parseFloat(p.style.top)*H/100;return{p:p,l:p.style.left,t:p.style.top,x:x,y:y,i:x>X&&x<X+W&&y>Y&&y<Y+V}}),
 zm=function(){var t=d.querySelector('[role=tab][aria-selected=true]'),k=t.dataset.ids.split(' '),z=k.length>1&&P.every(function(o){return k.indexOf(o.p.dataset.k)<0||o.i});var x0=X,y0=Y,w=W,v=V;if(z){var on=P.filter(function(o){return k.indexOf(o.p.dataset.k)>-1}),xs=on.map(function(o){return o.x}),ys=on.map(function(o){return o.y}),mx=Math.max,mn=Math.min;w=mn(W,mx(mx.apply(0,xs)-mn.apply(0,xs)+120,(mx.apply(0,ys)-mn.apply(0,ys)+56)*W/V));v=w*V/W;x0=mn(X+W-w,mx(X,(mx.apply(0,xs)+mn.apply(0,xs)-w)/2));y0=mn(Y+V-v,mx(Y,(mx.apply(0,ys)+mn.apply(0,ys)-v)/2))}
  sv.setAttribute('viewBox',z?[x0,y0,w,v].join(' '):vb);rm.classList.toggle('big',z);
  P.forEach(function(o){o.p.hidden=z&&k.indexOf(o.p.dataset.k)<0;o.p.style.left=z?(o.x-x0)/w*100+'%':o.l;o.p.style.top=z?(o.y-y0)/v*100+'%':o.t})};
 A('[role=tab]').forEach(function(t){t.addEventListener('click',zm);t.addEventListener('keydown',function(){setTimeout(zm,0)})});zm()}
var h=/^#(z-[a-z]+)$/.exec(location.hash);if(h){var z=d.querySelector('.filt [data-v="'+h[1]+'"]');if(z){z.click();z.scrollIntoView({block:'center'})}}
})();
