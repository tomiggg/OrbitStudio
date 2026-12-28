/* Portada: proyectos que se usan, movimiento al bajar y grano. Sin framework: GSAP + canvas (vis.js). */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],EN=document.documentElement.lang==='en',tx=(es,en)=>EN?en:es;
gsap.registerPlugin(ScrollTrigger,CustomEase);ScrollTrigger.config({ignoreMobileResize:true});
const E=CustomEase.create('s','.76,0,.18,1'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let ctl,ticks=[];
/* visuales: una familia a la vez, y solo se dibuja lo que está en pantalla */
const master=document.createElement('canvas').getContext('2d');let ranuras=[];
function visuales(root){ranuras=$$('[data-s]',root).map(el=>({el,e:+el.dataset.s,cs:$$('canvas',el),ult:-1e9,mem:{}}));ranuras.forEach(r=>r.el.classList.add('din'))}
const enVista=r=>{const q=r.el.getBoundingClientRect();if(q.bottom<-40||q.top>innerHeight+40)return 0;if(!r.el.matches('.tir'))return q;return $$('i',r.el).some(i=>{const k=i.getBoundingClientRect();return k.right>0&&k.left<innerWidth})?q:0};

/* el menú se corre al bajar y vuelve al subir, así no tapa nada */
let yAnt=0;addEventListener('scroll',()=>{const y=scrollY;if(self.quieto>performance.now()){yAnt=y;return}if(Math.abs(y-yAnt)<6)return;$('nav').classList.toggle('sube',y>yAnt&&y>innerHeight*.5);yAnt=y},{passive:true});$('nav').addEventListener('focusin',()=>$('nav').classList.remove('sube'));
/* si el equipo no llega: primero dibuja 30 veces por segundo y solo si sigue sin llegar baja la definición, nunca a menos de 2x.
   Un celular en bajo consumo va siempre a 30, y eso no es ir lento: no hay que quitarle definición. */
let nit=3,cada=1000/60,lento=0,muy=0,ant=0;gsap.ticker.lagSmoothing(500,33);
gsap.ticker.add(()=>{const n=performance.now(),d=n-ant;ant=n;if(d>200||document.hidden)return;lento=lento*.96+(d>24?1:0)*.04;muy=muy*.96+(d>45?1:0)*.04;if(lento>.45)cada=1000/30;if(muy>.45&&nit>2){nit=Math.max(2,nit*.85);muy=0}});
function cuadro(){const n=performance.now();if(document.hidden)return;
 for(const r of ranuras){if(n-r.ult<cada-4)continue;if(calm&&r.ult>0&&r.ok&&r.e!==5&&r.e!==12&&r.pa===r.el.dataset.p)continue;r.pa=r.el.dataset.p;const q=enVista(r);if(!q)continue;r.ult=n;const W=r.el.clientWidth,H=r.el.clientHeight,d=Math.min(devicePixelRatio||1,nit),t=calm&&r.e!==6?3:n/1000,uno=r.cs.length===1,c=uno?r.cs[0].getContext('2d'):master,w=Math.round(W*d),h=Math.round(H*d);
  if(c.canvas.width!==w||c.canvas.height!==h){c.canvas.width=w;c.canvas.height=h}c.setTransform(d,0,0,d,0,0);if(r.e>3)c.clearRect(0,0,W,H);r.ok=VIS.pinta(c,W,H,t,r.e,{p:r.mem.p=(r.mem.p||0)+((+r.el.dataset.prog||0)-(r.mem.p||0))*(calm?1:.11),paso:+r.el.dataset.p||0,mem:r.mem})!==false;if(uno)continue;
  const N=r.cs.length,k=h/N;r.cs.forEach((s,i)=>{const y=Math.floor(i*k),b=Math.min(h-y,Math.ceil(k)+1);if(s.width!==w||s.height!==b){s.width=w;s.height=b}s.getContext('2d').drawImage(master.canvas,0,y,w,b,0,0,w,b)})}}
gsap.ticker.add(cuadro);
/* proyectos que se abren y se usan */
function proyectos(root){const S=$('.pj',root);if(!S)return;const P=$$('.pr',S),ch=()=>matchMedia('(max-width:760px),(max-aspect-ratio:1/1)').matches,dur=calm?0:950;let ts=[],alto;const sig=(f,ms)=>ts.push(setTimeout(f,ms));
 const abrir=(k,foco=true)=>{const antes=S.dataset.ab;clearTimeout(alto);
  if(ch())P.forEach(p=>p.style.height=p.offsetHeight+'px');S.offsetHeight;
  k?S.dataset.ab=k:delete S.dataset.ab;
  P.forEach(p=>{const on=p.dataset.k===k;p.classList.toggle('on',on);p.classList.toggle('min',!!k&&!on);$('.in',p).inert=!on;$('.tapa',p).setAttribute('aria-expanded',on);
   if(ch())p.style.height=on?$('.in',p).offsetHeight+'px':'';else p.style.height=''});
  if(foco){const d=k?$(`[data-k=${k}] h2`,S):$(`[data-k=${antes}] .tapa`,S);setTimeout(()=>d&&d.focus({preventScroll:true}),calm?0:700)}
  self.quieto=performance.now()+1300;$('nav').classList.add('sube');const arriba=S.getBoundingClientRect().top+scrollY;scrollTo({top:k?arriba+(ch()?84*P.findIndex(p=>p.dataset.k===k):0):$('.pjs',root).getBoundingClientRect().top+scrollY,behavior:calm?'auto':'smooth'});
  alto=setTimeout(()=>{const o=$('.pr.on',S);if(o&&ch())o.style.height='auto';ScrollTrigger.refresh()},dur+80);
  if(k==='fl')reset();if(k==='hl')limpia()};
 P.forEach(p=>{$('.tapa',p).onclick=()=>abrir(p.dataset.k);$('.ce',p).onclick=()=>abrir('');
  $$('.dt button',p).forEach(b=>b.onclick=()=>{const v=b.getAttribute('aria-expanded')!=='true';$$('.dt button',p).forEach(x=>x.setAttribute('aria-expanded',x===b&&v));if(ch())setTimeout(()=>ScrollTrigger.refresh(),calm?0:560)})});
 { // Pasquali Bianco: las tres pantallas del sitio
  const B=$('.pb',S);if(B){const im=$$('.ven img',B),bt=$$('.pas button',B);im[0].classList.add('y');bt.forEach((b,i)=>b.onclick=()=>{if(im[i].classList.contains('y'))return;im.forEach((m,j)=>{const era=m.classList.contains('y');m.classList.toggle('x',era);m.classList.toggle('y',j===i)});bt.forEach((o,j)=>o.setAttribute('aria-pressed',j===i))})}}
 document.addEventListener('keydown',e=>{const q=S.getBoundingClientRect();if(e.key==='Escape'&&S.dataset.ab&&!$('dialog[open]')&&q.bottom>0&&q.top<innerHeight)abrir('')},{signal:ctl.signal});
 // Fila0: elegir, pagar, retirar
 const f=P[0],pag=$('.pagar',f),ret=$('.ret',f),est=$('.s2 h4',f),ba=$$('.ba i',f),plata=n=>'$ '+String(n).replace(/\B(?=(\d{3})+$)/g,'.');let tot=0;
 const st=n=>{f.dataset.st=n;$$('.pa',f).forEach((x,i)=>x.inert=i!==n)};
 const reset=()=>{ts.forEach(clearTimeout);ts=[];tot=0;st(0);pag.disabled=true;pag.textContent=tx('Sumá un combo','Add a combo');pag.classList.remove('late');$$('.ar',f).forEach((a,i)=>{a.classList.remove('si');$('i',a).textContent='+';$('i',a).classList.toggle('late',!i);a.n=0});ret.disabled=true;ret.textContent=tx('Un momento','One moment');ret.classList.remove('late');est.textContent=tx('Preparando','Preparing');ba.forEach(b=>b.classList.remove('y'))};
 $$('.ar',f).forEach(a=>a.onclick=()=>{a.n=(a.n||0)+1;tot+=+a.dataset.p;a.classList.add('si');$('i',a).textContent=a.n;$$('.late',f).forEach(x=>x.classList.remove('late'));pag.disabled=false;pag.textContent=tx('Pagar ','Pay ')+plata(tot);pag.classList.add('late')});
 pag.onclick=()=>{st(1);sig(()=>{st(2);ba.forEach((b,i)=>sig(()=>b.classList.add('y'),500+i*650));sig(()=>{est.textContent=tx('Listo para retirar','Ready for pickup');ret.disabled=false;ret.textContent=tx('Retirar','Pick up');ret.classList.add('late')},2100)},1700)};
 ret.onclick=()=>st(3);$('.otra',f).onclick=reset;reset();
 // Heladería: venta, alias y el pago que llega entero o en partes
 const H=P[2],N=$$('.niv i',H),V=$$('.nv i',H),car=$('.cd p',H),todo=$('.todo',H),parte=$('.parte',H);let monto=0,falta=0;N.forEach((x,i)=>x.style.left=i*10-50+'%');V.forEach((x,i)=>x.style.left=i*14.8-39+'%');
 const llena=(f,co)=>{H.style.setProperty('--co',co);for(const L of[N,V])L.forEach((x,i)=>{x.style.transitionDelay=i*45+'ms';x.classList.toggle('y',parseFloat(x.style.left)<(f<1?f*100-10:999))})};
 const pantalla=c=>{H.dataset.c=c;H.dataset.st=c>2?3:c?1:0;$$('.pa',H).forEach((x,i)=>x.inert=i!==(c?1:0))};
 const limpia=()=>{llena(0,'#ff6f52');pantalla(0)};
 $$('.ve',H).forEach(b=>b.onclick=()=>{monto=+b.dataset.m;$('.q',H).textContent=b.dataset.q;$('.m',H).textContent=plata(monto);car.textContent=tx('Esperando ','Waiting for ')+plata(monto);todo.textContent=tx('Llega la plata','Money arrives');parte.hidden=false;todo.classList.add('late');pantalla(1)});
 parte.onclick=()=>{falta=Math.round(monto*.4/100)*100;llena(.6,'#ff6f52');car.textContent=tx('Faltan '+plata(falta)+'. No entregues todavía.',plata(falta)+' missing. Don’t hand it over yet.');parte.hidden=true;todo.textContent=tx('Llega el resto','The rest arrives');pantalla(2);todo.focus({preventScroll:true})};
 todo.onclick=()=>{if(+H.dataset.c>2){limpia();return $('.ve',H).focus({preventScroll:true})}llena(1,'#0fa06c');car.textContent=tx('Entró. Ya podés entregar.','Received. You can hand it over.');parte.hidden=true;todo.textContent=tx('Otra venta','Another sale');todo.classList.remove('late');pantalla(3)};limpia();
}
const qr=x=>{let d='';const N=21,oj=(a,b)=>a<7&&b<7||a>13&&b<7||a<7&&b>13;for(let y=0;y<N;y++)for(let i=0;i<N;i++)if(!oj(i,y)&&(Math.sin(i*12.9+y*78.2)*43758.5%1+1)%1>.5)d+=`M${i} ${y}h1v1h-1z`;for(const[a,b]of[[0,0],[14,0],[0,14]])d+=`M${a} ${b}h7v7h-7zM${a+1} ${b+1}v5h5v-5zM${a+2} ${b+2}h3v3h-3z`;x.innerHTML=`<svg viewBox="0 0 21 21"><path d="${d}"/></svg>`};
function boot(){
ctl=new AbortController();scrollTo(0,0);
const addEventListener=(t,f,o)=>self.addEventListener(t,f,{...o,signal:ctl.signal}),tick=f=>{ticks.push(f);gsap.ticker.add(f)};
const root=$('main'),small=matchMedia('(max-width:760px),(max-aspect-ratio:1/1)').matches;

/* piezas comunes */
const FILA='<svg class="lg" viewBox="0 6 222 92" aria-hidden="true"><path d="M24 88V44A20 20 0 0 1 44 24H52"/><path d="M10 54H42"/><path d="M66 88V50"/><path d="M90 88V16"/><path d="M108 66A20 20 0 1 1 148 66A20 20 0 1 1 108 66"/><path d="M148 46V88"/><circle cx="66" cy="30" r="8.5" fill="currentColor"/><path d="M209 57A19 27 0 1 1 171 57A19 27 0 1 1 209 57" class="cero"/></svg>';
$$('[data-f]',root).forEach(x=>x.innerHTML=FILA);proyectos(root);
$$('[data-say]',root).forEach(p=>{p.innerHTML=tx('Identidad, operaciones y tecnología como una sola pieza.','Identity, operations and technology as one single piece.').split(' ').map(w=>`<span>${w}</span>`).join(' ');[...p.children].slice(4).forEach(x=>x.style.color='var(--te)');gsap.fromTo(p.children,{opacity:.14},{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:p,start:'top 78%',end:'bottom 52%',scrub:.4}})});
$$('.cutw',root).forEach(w=>{const t=w.innerHTML,n=+w.dataset.c;if(!w.closest('[aria-label]'))w.setAttribute('aria-label',w.textContent);w.innerHTML=`<u aria-hidden="true">${t}</u>`+[...Array(n).keys()].map(k=>`<i aria-hidden="true" style="--k1:${k?k*100/n:-20};--k2:${k===n-1?120:(k+1)*100/n}"><b>${t}</b></i>`).join('')});

$$('.tir',root).forEach(t=>{const n=small?6:8;t.innerHTML=[...Array(n).keys()].map(k=>`<i style="top:${k*100/n}%;height:calc(${100/n}% + .6px)"><b style="top:${-k*100}%;height:${n*100}%;"></b><canvas aria-hidden="true"></canvas></i>`).join('')});
{const SC=.9;
 const S=[1,-.55,.8,-1,.45,-.75,.6,-.9],X=k=>Math.sign(S[k%8])*(1.15+.35*Math.abs(S[k%8]))*innerWidth;
 // las franjas cerca del mouse se corren y vuelven
 const live=w=>{const b=$$('i>b',w).map(x=>({x,v:0,t:0}));let on=false;
  addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=w.getBoundingClientRect(),y=(e.clientY-r.top)/r.height;on=y>-.3&&y<1.3&&r.top<innerHeight;b.forEach((o,k)=>{const d=Math.abs(y-(k+.5)/b.length)*b.length;o.t=on?S[k]*(e.clientX/innerWidth-.5)*r.width*.42*Math.exp(-d*d/3):0})},{passive:true});
  tick(()=>b.forEach(o=>{if(Math.abs(o.t-o.v)<.05)return;o.v+=(o.t-o.v)*.1;o.x.style.transform=`translateX(${o.v}px)`}))};
 if(!calm)$$('.a1 .cutw,.fin .cutw').forEach(live);
 const h=$$('.a1 .cutw');
 if(!calm)h.forEach((w,j)=>gsap.from($$('i',w),{x:k=>S[k]*innerWidth*1.15,duration:1.5,ease:E,stagger:.05,delay:.25+j*.12,onComplete:out}));else out();
 let done=0;function out(){if(!calm&&++done<2)return;
  const T=gsap.timeline({scrollTrigger:{trigger:'.a1',start:'top top',end:'bottom 30%',scrub:SC}});
  h.forEach((w,j)=>T.fromTo($$('i',w),{x:0},{x:k=>X(k+j),ease:'power1.in',stagger:.03},0));T.fromTo('.a1 p',{opacity:1},{opacity:0,duration:.2},0).fromTo('.a1 .esc',{opacity:1,yPercent:0},{opacity:0,yPercent:30,duration:.35},.08)}
 // servicios: una palabra se corta y deja lugar a la otra
 const A=$$('.a3 article'),T=gsap.timeline({defaults:{ease:'power2.inOut'},scrollTrigger:{trigger:'.a3',start:'top 60%',end:'bottom bottom',scrub:SC}});
 A.forEach((a,i)=>{const p=$$('i',a),d=$('.d',a),t=i*2.4;
  const g=$$('.tir i',a),Z=k=>X(k+i+3)*.95;T.fromTo(g,{x:Z},{x:0,duration:1.2,stagger:.04},t);if(i<2)T.to(g,{x:k=>-Z(k),duration:1.2,stagger:.04,immediateRender:false},t+2.2);
  T.fromTo(p,{x:X},{x:0,duration:1.1,stagger:.05},t).fromTo(d,{autoAlpha:0,y:24},{autoAlpha:1,y:0,duration:.4,ease:'power2.out'},t+1);
  if(i<2)T.to(p,{x:k=>-X(k),duration:1.1,stagger:.05,immediateRender:false},t+2.2).to(d,{autoAlpha:0,duration:.3},t+2.1)});
 T.to({},{duration:.8});
 {ScrollTrigger.create({trigger:'.p6',start:'top 35%',end:'bottom bottom',onUpdate:t=>$('.p6 .esc').dataset.prog=Math.min(1,t.progress*1.2)});
  $$('[data-qr]').forEach(qr);
  if(!calm){const c=$('.a1 .esc canvas'),mx=gsap.quickTo(c,'x',{duration:1.4,ease:'power3'});addEventListener('pointermove',e=>{if(e.pointerType==='mouse')mx((.5-e.clientX/innerWidth)*26)},{passive:true})}}
 // proceso: cuatro palabras; la activa da un tirón y se alinea
 const li=$$('.a8 li'),qs=$$('.a8 .q p');let now=-1;const pick=i=>{if(i===now)return;now=i;{const P=$('#pa'),k=$('canvas',P);if(calm||!P.dataset.p)P.dataset.p=i;else gsap.timeline({overwrite:true}).to(k,{opacity:0,y:-10,duration:.2,ease:'power2.in',overwrite:true,onComplete:()=>P.dataset.p=now}).fromTo(k,{y:14},{opacity:1,y:0,duration:.55,ease:'power3.out'},'+=.04')}li.forEach((l,j)=>l.classList.toggle('v',i===j));qs.forEach((l,j)=>l.classList.toggle('v',i===j));if(!calm)gsap.fromTo($$('i',li[i]),{x:k=>S[k]*innerWidth*.09},{x:0,duration:.75,ease:E,stagger:.02,overwrite:true})};pick(0);
 ScrollTrigger.create({trigger:'.a8',start:'top top',end:'bottom bottom',onUpdate:t=>{pick(Math.min(3,Math.floor(t.progress*4)))}});
 $$('.fin .cutw').forEach((w,j)=>gsap.from($$('i',w),{x:k=>S[(k+j*2)%8]*innerWidth,ease:'power2.out',stagger:.04,scrollTrigger:{trigger:'.fin',start:'top 75%',end:'top 5%',scrub:SC}}));
}

visuales(root);
// el menú toma el color que contrasta con lo que tiene debajo
{const N=$$('nav a,nav button');let u=0;const osc=x=>{const r=x.getBoundingClientRect(),e=document.elementsFromPoint(r.left+r.width/2,r.top+r.height/2).find(e=>e.matches('.pr'));return !!e&&e.matches('.kr.on,.hl')};
 tick(()=>{const n=performance.now();if(n-u<140)return;u=n;for(const x of N)x.classList.toggle('os',osc(x))})}
ScrollTrigger.refresh();requestAnimationFrame(()=>requestAnimationFrame(()=>$('#cur').classList.add('out')));
}

/* menú y anclas */
const menu=$('#menu'),shut=()=>{menu.classList.remove('v');setTimeout(()=>menu.close(),calm?0:600)};
$('#mn').onclick=()=>{menu.showModal();requestAnimationFrame(()=>menu.classList.add('v'))};$('#cl').onclick=shut;menu.addEventListener('cancel',e=>{e.preventDefault();shut()});
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.id==='top')return;e.preventDefault();const t=document.getElementById(a.getAttribute('href').slice(1)),y=t?t.getBoundingClientRect().top+scrollY+(t.matches('.a3,.a4')?innerHeight*(t.matches('.a4')?.35:.55):0):0;if(menu.open){scrollTo(0,y);shut()}else scrollTo({top:y,behavior:calm?'auto':'smooth'})});

history.scrollRestoration='manual';
{ // grano: un mosaico de ruido que solo se traslada, así no obliga a repintar la página
 const CANTIDAD=32,TAMANO=8,MOVIMIENTO=50; // de 0 a 100 cada uno
 const D=devicePixelRatio||1,CEL=D>1&&matchMedia('(pointer:coarse)').matches; // en el celular los dibujos son chicos: grano más suave y con cada punto justo sobre los píxeles
 const G=$('.gran'),N=512,k=document.createElement('canvas');k.width=k.height=N;const x=k.getContext('2d'),d=x.createImageData(N,N),q=new Uint32Array(d.data.buffer);
 for(let i=0;i<q.length;i++){const z=Math.random()+Math.random()+Math.random()-1.5;q[i]=(Math.min(255,Math.abs(z)*255)<<24>>>0)|(z>0?0xe5eaec:0x0d0e0e)}
 x.putImageData(d,0,0);G.style.backgroundImage=`url(${k.toDataURL()})`;G.style.opacity=(CANTIDAD/100)**1.5*(CEL?.6:.75);G.style.backgroundSize=(CEL?N*Math.max(1,Math.round(D*.5*(1+TAMANO/100*3)))/D:N/Math.min(2,D)*(1+TAMANO/100*3))+'px';if(CEL)G.style.imageRendering='pixelated';
 if(!calm&&MOVIMIENTO)setInterval(()=>{const al=()=>Math.round((Math.random()*500-250)*D)/D;if(!document.hidden)G.style.transform=`translate3d(${al()}px,${al()}px,0)`},1000/(2+MOVIMIENTO*.22));
}
$('#top').onclick=e=>{e.preventDefault();scrollTo({top:0,behavior:'smooth'})};
boot();
self.addEventListener('load',()=>ScrollTrigger.refresh());document.fonts?.ready.then(()=>ScrollTrigger.refresh());

/* visitas y clics: los mismos eventos que lee /admin/metricas (ver src/lib/analytics/track.ts) */
const mide=(eventType,metadata={})=>{if([navigator.doNotTrack,self.doNotTrack].some(v=>v==='1'||v==='yes'))return;let sessionId;
 try{sessionId=localStorage.getItem('ss_sid')||crypto.randomUUID();localStorage.setItem('ss_sid',sessionId)}catch{sessionId='ephemeral-'+Math.random().toString(36).slice(2)}
 const p=new URLSearchParams(location.search),u=k=>p.get('utm_'+k)||undefined,body=JSON.stringify({sessionId,eventType,path:location.pathname,locale:document.documentElement.lang,referrer:document.referrer||undefined,utmSource:u('source'),utmMedium:u('medium'),utmCampaign:u('campaign'),utmTerm:u('term'),utmContent:u('content'),metadata});
 try{if(navigator.sendBeacon('/api/track',new Blob([body],{type:'application/json'})))return}catch{}fetch('/api/track',{method:'POST',headers:{'Content-Type':'application/json'},body,keepalive:true}).catch(()=>{})};
mide('pageview');
document.addEventListener('click',e=>{const a=e.target.closest('a,.tapa');if(!a)return;const pr=a.closest('.pr');
 if(a.matches('.tapa'))mide('project_expand',{project:pr.dataset.k});else if(a.href.startsWith('https://wa.me'))mide('contact_open',{source:a.closest('nav')?'header':'final_cta'});else if(pr&&a.host!==location.host)mide('project_link_click',{project:pr.dataset.k,href:a.href})});
}
