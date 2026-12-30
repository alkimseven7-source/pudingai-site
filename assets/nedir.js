/* pudingai.com: Nedir sayfasının hareketleri (Alkım, 2026-12-30). Görünmeyen hareket çalışmaz; "hareketi azalt" açıksa hiçbiri çalışmaz. */
(()=>{
const az=matchMedia('(prefers-reduced-motion:reduce)').matches,tel=matchMedia('(pointer:coarse)').matches;
const R=(a,b)=>a+Math.random()*(b-a);
// Yalnız görünürken çalışır. Telefonda 8 saniye sonra durur, dokununca 4 saniye daha sürer.
function canli(el,kare,durum){
  let gor=false,calis=false,bit=0,son=0,once=0;
  const dur=()=>{calis=false;durum&&durum(false)};
  const don=t=>{if(!calis)return;if(!gor||document.hidden||(tel&&t>bit)){dur();return}
    requestAnimationFrame(don);if(tel&&t-son<32)return;const d=Math.min(50,t-(son||t-16));son=t;kare&&kare(d/16.7,t)};
  const bas=ms=>{if(az)return;bit=Math.max(bit,performance.now()+ms);if(!calis&&gor){calis=true;son=0;durum&&durum(true);requestAnimationFrame(don)}};
  new IntersectionObserver(e=>{const g=e[0].isIntersecting;if(g&&!gor){gor=true;bas(8000)}gor=g},{threshold:.05}).observe(el);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)bas(3000)});
  return bas;
}
function tuval(c,ciz){const x=c.getContext('2d');let o={x,w:0,h:0};
  const b=()=>{const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,tel?1.25:1.6);if(!r.width||(Math.abs(r.width-o.w)<1&&Math.abs(r.height-o.h)<1))return;o.w=r.width;o.h=r.height;c.width=o.w*d;c.height=o.h*d;x.setTransform(d,0,0,d,0,0);ciz(o)};
  new ResizeObserver(b).observe(c);return o}
function imlec(c){const m={x:0,y:0,g:0,h:0};
  const f=e=>{const r=c.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top;m.h=1};
  c.addEventListener('pointermove',f);c.addEventListener('pointerdown',f);
  for(const k of['pointerleave','pointerup','pointercancel'])c.addEventListener(k,e=>{if(k=='pointerleave'||e.pointerType!='mouse')m.h=0});return m}

// 1 Girdap: imleç ters yönde dönen ikinci girdaptır
{const c=document.getElementById('gird'),m=imlec(c),n=tel?800:2600;
 const renk=['#6a0f1b','#8a1220','#a91727','#c51f30','#de3341','#f25a5e','#f6a39a','#f7e3d2'];let P=[],o;
 const yeni=p=>{const a=R(0,6.283),r=Math.sqrt(Math.random())*o.w*.56;p.x=o.w/2+Math.cos(a)*r;p.y=o.h/2+Math.sin(a)*r;p.o=R(60,260);const k=Math.random();p.c=renk[k>.985?7:k>.95?6:(k*6.2)|0];p.k=R(.6,1.7);return p};
 const adim=(d)=>{const {x,w,h}=o,cx=w/2,cy=h/2,S=w*.0052;
  x.globalAlpha=1;x.fillStyle='rgba(18,6,10,'+(.026*d)+')';x.fillRect(0,0,w,h);x.lineCap='round';
  m.g+=(m.h-m.g)*.05*d;
  for(const p of P){let X=p.x-cx,Y=p.y-cy,r=Math.hypot(X,Y)+.01,q=r/w;
   let v=S*1.9*(q/(q*q*9+.045))*.34,ic=-.13*S*(q>.06?1:-1);
   let vx=-Y/r*v+X/r*ic,vy=X/r*v+Y/r*ic;
   if(m.g>.01){const A=p.x-m.x,B=p.y-m.y,s=Math.hypot(A,B)+.01,u=s/w,e=Math.exp(-u*u*34)*m.g,z=S*2.3*Math.min(1,u*14);vx=vx*(1-e*.85)+(B/s*z)*e;vy=vy*(1-e*.85)+(-A/s*z)*e}
   const a=p.x,b=p.y;p.x+=vx*d;p.y+=vy*d;p.o-=d;
   x.globalAlpha=Math.min(1,q*7);x.strokeStyle=p.c;x.lineWidth=p.k;x.beginPath();x.moveTo(a,b);x.lineTo(p.x,p.y);x.stroke();
   if(p.o<0||Math.hypot(p.x-cx,p.y-cy)>w*.6)yeni(p)}};
 o=tuval(c,q=>{o=q;q.x.fillStyle='#12060a';q.x.fillRect(0,0,q.w,q.h);P=Array.from({length:n},()=>yeni({}));for(let i=0;i<150;i++)adim(1)});
 const bas=canli(c,adim);c.addEventListener('pointermove',()=>bas(4000));c.addEventListener('pointerdown',()=>bas(4000))}

// 2 Tortu: üstte yeni katman oluşur, alttakiler iner; imleç bütün katmanları yeniden işler
{const c=document.getElementById('tort'),m=imlec(c),N=130,K=30;
 const renk=['#2a070d','#4a0c16','#6d101c','#8d1522','#a81a28','#c42532','#7a1a2e','#3a0a14','#9a3a3c','#d9857a'];
 let L=[],f=0,z=0,o;const sek=()=>{let i;do i=(Math.random()*renk.length)|0;while(L[0]&&L[0].c==renk[i]||(i>7&&Math.random()<.6));return renk[i]};
 const yuzey=(s,T,k)=>{for(let i=0;i<=N;i++){const u=i/N;let y=Math.sin(u*7+T*.21)*.030+Math.sin(u*15.3-T*.33)*.016+Math.sin(u*31+T*.5)*.006;const q=(u-.62)*7;y+=.17*Math.exp(-Math.abs(q)*1.15);
   if(m.g>.01){const e=(u-m.x/o.w)*9;y+=.11*m.g*Math.exp(-e*e)}s[i]+=(y-s[i])*k}};
 const kat=()=>{const s=new Float32Array(N+1);if(L[0])s.set(L[0].s);L.unshift({s,y:new Float32Array(N+1),c:sek()});if(L.length>K)L.pop()};
 const ilerle=d=>{z+=d/60;m.g+=(m.h-m.g)*.06*d;f+=d/70;if(f>=1){f-=1;kat()}yuzey(L[0].s,z,Math.min(1,.05*d))};
 const ciz=()=>{const {x,w,h}=o,g=h/(K-8);x.globalAlpha=1;x.fillStyle='#12060a';x.fillRect(0,0,w,h);
  L.forEach((l,i)=>{const a=i+f-1,Y=h*.10+g*a;if(Y>h*1.1)return;x.beginPath();
   for(let j=0;j<=N;j++){const X=j/N*w;let y=Y+l.s[j]*h*(1-.012*i);if(m.g>.01){const p=(X-m.x)/(h*.42),q=(y-m.y)/(h*.36);y+=m.g*h*.16*q*Math.exp(-p*p-q*q)}l.y[j]=y;j?x.lineTo(X,y):x.moveTo(X,y)}
   x.strokeStyle='rgba(255,190,170,.20)';x.lineWidth=1.2;x.stroke();x.lineTo(w,h);x.lineTo(0,h);x.closePath();x.fillStyle=l.c;x.globalAlpha=i?1:Math.min(1,f*1.5);x.fill();for(const [b,k] of[[.34,'rgba(255,170,150,.13)'],[.68,'rgba(10,0,3,.3)']]){x.beginPath();for(let j=0;j<=N;j+=2){const y=l.y[j]+g*b+Math.sin(j*.21+i)*g*.07;j?x.lineTo(j/N*w,y):x.moveTo(0,y)}x.strokeStyle=k;x.lineWidth=1.4;x.stroke()}x.globalAlpha=1});
  const G=x.createLinearGradient(0,0,0,h);G.addColorStop(0,'rgba(18,6,10,.5)');G.addColorStop(.3,'rgba(18,6,10,0)');G.addColorStop(.7,'rgba(18,6,10,.1)');G.addColorStop(1,'rgba(18,6,10,.9)');x.fillStyle=G;x.fillRect(0,0,w,h)};
 o=tuval(c,q=>{o=q;if(!L.length){kat();yuzey(L[0].s,0,1);for(let i=0;i<K*72;i++)ilerle(1)}ciz()});
 const bas=canli(c,d=>{ilerle(d);ciz()});c.addEventListener('pointermove',()=>bas(4000));c.addEventListener('pointerdown',()=>bas(4000))}

// 3 Üç kapasite çizimleri
{const k=document.querySelector('.kap');canli(k,null,g=>k.classList.toggle('gor',g))}

// 4 Form haritası: ışık bir formdan ötekine hep Karmaşık'tan geçer
{const s=document.querySelector('.harita'),g=s.querySelector('#gez'),iz=s.querySelector('#izler'),T=[...s.querySelectorAll('#etk text')].slice(0,4),PI=Math.PI;
 const F=[-.84*PI,-.16*PI,.84*PI,.16*PI],Y=[];let i=0,j=1,t=0,istek=-1,p=[];
 for(let k=0;k<4;k++){const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.style.opacity=(.75-.18*k);iz.append(e);Y.push(e)}
 const e=x=>x*x*(3-2*x);let bek=40;
 const kare=d=>{if(bek>0){bek-=d;T.forEach((a,k)=>a.classList.toggle('yan1',k==i))}
  else{T.forEach(a=>a.classList.remove('yan1'));t+=d/230;if(t>=1){t=0;i=j;bek=50;j=istek>=0&&istek!=i?istek:(i+1+((Math.random()*3)|0))%4;istek=-1}}
  const u=e(Math.min(1,t)),r=228-172*Math.sin(PI*u)**.8;let A=F[i],B=F[j];while(B<A+.4)B+=2*PI;const a=A+(B-A+(B-A<PI?2*PI:0))*e(Math.max(0,Math.min(1,(t-.16)/.68)));
  const X=320+r*Math.cos(a),Z=320+r*Math.sin(a);g.setAttribute('cx',X);g.setAttribute('cy',Z);g.style.opacity=1;p.unshift(X.toFixed(1)+' '+Z.toFixed(1));p.length=Math.min(p.length,64);Y.forEach((q,k)=>{const b=p.slice(k*16,k*16+17);q.setAttribute('d',b.length>1?'M'+b.join('L'):'')})};
 const bas=canli(s,kare);if(az)kare(1);s.addEventListener('pointerdown',()=>bas(4000));T.forEach((a,k)=>{const f=()=>{istek=k;if(t==0&&k!=i){j=k;bek=0}bas(6000)};a.addEventListener('pointerenter',f);a.addEventListener('click',f)})}

// 5 Sifon: imleç yaklaşınca sallanır, çekince sayfa aşağı akar
{const b=document.getElementById('tut'),s=b.firstElementChild;let a=0,v=0,y=0,w=0,cek=0,ac=false,px=0,t0=0;
 const yaz=()=>s.style.transform=`translateY(${y.toFixed(2)}px) rotate(${a.toFixed(3)}deg)`;
 const don=t=>{const d=Math.min(2.5,(t-t0)/16.7||1);t0=t;v+=(-a*.0075-v*.016)*d;a+=v*d;w+=((cek-y)*.14-w*.32)*d;y+=w*d;yaz();if(Math.abs(a)+Math.abs(v)*20+Math.abs(y-cek)+Math.abs(w)>.03)requestAnimationFrame(don);else ac=false};
 const it=k=>{if(az)return;v=Math.max(-.75,Math.min(.75,v+k));if(!ac){ac=true;t0=performance.now();requestAnimationFrame(don)}};
 b.addEventListener('pointermove',e=>{if(e.pointerType=='mouse')it(-(e.clientX-px)*.010*(px?1:0));px=e.clientX});b.addEventListener('pointerleave',()=>px=0);
 b.addEventListener('click',()=>{const h=document.getElementById('ne');if(az){h.scrollIntoView();return}cek=34;it(.04);setTimeout(()=>cek=0,260);setTimeout(()=>h.scrollIntoView({behavior:'smooth'}),420)});
 if(!az)setTimeout(()=>it(.2),700)}

// 6 Kapanış: bölümün yarısı görününce perde tam açıktan tam kapalıya 4,2 sn'de kapanır; yukarı çıkınca yeniden açılır
{const k=document.querySelector('.kapa');let h=0,p=0,c=false,t0=0;
 const yaz=()=>{const q=p*p*(3-2*p);k.style.setProperty('--p',q.toFixed(4));k.classList.toggle('gor',p>=1)};
 const don=t=>{const d=Math.min(.05,Math.max(0,(t-t0)/1000));t0=t;p=h>p?Math.min(h,p+d/4.2):Math.max(h,p-d/1.4);yaz();if(p!==h)requestAnimationFrame(don);else c=false};
 const bak=()=>{const r=k.getBoundingClientRect(),H=innerHeight,g=(Math.min(H,r.bottom)-Math.max(0,r.top))/Math.min(H,r.height),y=g>.5?1:g<.12?0:h;if(y!==h){h=y;if(!c){c=true;t0=performance.now();requestAnimationFrame(don)}}};
 if(az)k.classList.add('gor');else{yaz();bak();addEventListener('scroll',bak,{passive:true});addEventListener('resize',bak)}}

// 7 Konuşmaya başla: perde aralanır, karanlığa yürünür, yazı en son söner; 3,2 sn sonra /odam açılır. Dokunan, Esc'e ya da Enter'a basan
// beklemez. Ctrl/Cmd/Shift, orta tuş, hareketi azalt ya da hata: bağlantı olduğu gibi çalışır. /odam'ın giriş ekranı "pd_gecis" işaretini
// görürse siyahtan aydınlanır (yalnız bu sekmede, bir kez).
{const g=document.getElementById('gecis'),yz=document.querySelector('.kapa .ic');let hedef='',z=0,gitti=false;
 const kapat=()=>{clearTimeout(z);hedef='';gitti=false;yz.classList.remove('ust2');g.classList.remove('var','ac');g.hidden=true};
 const git=()=>{if(!hedef||gitti)return;gitti=true;clearTimeout(z);try{sessionStorage.setItem('pd_gecis',Date.now())}catch(e){}location.href=hedef;z=setTimeout(kapat,8000)};
 // Giriş ekranı arkada yüklenmeye başlar: sayfanın kendisi (tarayıcı destekliyorsa) ve kullandığı dosyalar
 const yukle=u=>{try{if(HTMLScriptElement.supports&&HTMLScriptElement.supports('speculationrules')){const s=document.createElement('script');s.type='speculationrules';s.textContent=JSON.stringify({prefetch:[{urls:[u],eagerness:'immediate'}]});document.head.append(s)}
  fetch(u,{credentials:'same-origin'}).then(r=>r.text()).then(t=>{for(const m of new Set([...t.matchAll(/(?:src|href)="(\/(?!odam)[^"]+\.(?:js|css|png)(?:\?[^"]*)?)"/g)].map(m=>m[1])))fetch(m).catch(()=>{})}).catch(()=>{})}catch(e){}};
 document.querySelectorAll('.dug').forEach(d=>d.addEventListener('click',e=>{
  if(az||hedef||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button)return;
  try{hedef=d.href;g.hidden=false;if(yz.contains(d))yz.classList.add('ust2');g.offsetWidth;g.classList.add('var');setTimeout(()=>g.classList.add('ac'),60);z=setTimeout(git,3200);e.preventDefault();yukle(hedef)}
  catch(h){kapat()}}));
 g.addEventListener('pointerdown',git);
 addEventListener('keydown',e=>{if(hedef&&!e.repeat&&(e.key=='Escape'||e.key=='Enter')){e.preventDefault();git()}});
 addEventListener('pagehide',()=>clearTimeout(z));addEventListener('pageshow',e=>{if(e.persisted)kapat()})}

// 8 Eski bağlantılar: #kuram-derin, #kuram-metni ve #ilkeler kapalı bölümü açar
{const a=()=>{let k=null;try{k=location.hash&&document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch(e){}const d=k&&k.closest('details');if(d){d.open=true;k.scrollIntoView()}};a();addEventListener('hashchange',a)}
})();
