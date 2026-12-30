/* Ana sayfanın çizimi (Alkım, 2026-12-30): ışık, girdap, tortu (WebGL2) ve gece düğmesi. Sekme gizliyken ve bölüm ekranda değilken
   çizim durur; hareketi azalt açıksa tek kare çizilir. WebGL2 yoksa sayfa düz zeminle okunur. */
(()=>{
const az=matchMedia('(prefers-reduced-motion: reduce)').matches,$=i=>document.getElementById(i),NE=10;
// ---- gölgelendiriciler ----
const V=`#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const BAS=`#version 300 es
precision highp float;precision highp sampler2D;uniform vec2 res,mer,el;uniform vec4 per;uniform float isik,yak;uniform vec4 gec;uniform float ol,t,tur,koyu;uniform vec4 m[${NE}];uniform vec3 zem;
vec2 dun(vec2 f){return (vec2(f.x,res.y-f.y)-mer*res)/ol;}
vec3 pal(float p){p=clamp(p,0.,1.)*4.;vec3 a=vec3(.769,.286,.420),b=vec3(.863,.561,.384),c=vec3(.576,.659,.400),d=vec3(.290,.616,.592),e=vec3(.247,.427,.690);vec3 r=mix(a,b,smoothstep(0.,1.,p));r=mix(r,c,smoothstep(1.,2.,p));r=mix(r,d,smoothstep(2.,3.,p));return mix(r,e,smoothstep(3.,4.,p));}
vec3 mur(vec3 c){return mix(c*.93,mix(c,vec3(1.),.22)*1.04,koyu);}
// Jüpiter: elips çevresinden dolanan kuşakların akım işlevi
float akim(vec2 q){vec2 e=q/el;float e2=max(dot(e,e),1.);float y=q.y*(1.-1./e2)+sign(q.y)*0.;y+=.030*sin(q.x*3.1+t*.10+q.y*4.)+.016*sin(q.x*7.3-t*.16+q.y*9.);for(int i=0;i<${NE};i++){vec2 d=(q-m[i].xy)*vec2(.62,1.);y+=m[i].w*m[i].z*3.1*exp(-dot(d,d)/(m[i].z*m[i].z));}return y;}
float kus(float y){return sin(y*11.)+.30;}`;
const HIZ=BAS+`out vec4 o;void main(){vec2 q=dun(gl_FragCoord.xy),u;float h=1.;
if(tur<.5){float g=1./(dot(q,q)+.02);u=vec2(-q.y,q.x)*g-.34*q*g;for(int i=0;i<${NE};i++){float R=m[i].z,w=abs(m[i].w);if(w<.01)continue;vec2 d=q-m[i].xy;float d2=dot(d,d),k=w*exp(-d2/(R*R*1.1));u=u*(1.-.93*k)+vec2(-d.y,d.x)*sign(m[i].w)*2.43*k/(d2+R*R*.05);}
u+=(.10+.05*length(u))*vec2(sin(q.y*9.+t*.4)+.6*sin(q.y*17.-t*.6+q.x*5.),cos(q.x*8.-t*.36)+.6*cos(q.x*15.+t*.5+q.y*6.));h=.35+.65*smoothstep(.02,.22,length(q));}
else{float e=.004,a=akim(q);vec2 gr=vec2(akim(q+vec2(e,0))-a,akim(q+vec2(0,e))-a)/e;float b=kus(a);u=vec2(gr.y,-gr.x)*(b<0.?-1.:1.);h=.30+.70*min(abs(b),1.);}
u=normalize(u+1e-6);o=vec4(vec2(u.x,-u.y)*h*.5+.5,0.,1.);}`;
const AK=`#version 300 es
precision highp float;uniform sampler2D e,h,n;uniform vec2 res;uniform float adim,kare,ilk;out vec4 o;
void main(){vec2 f=gl_FragCoord.xy;vec2 v=(texture(h,f/res).xy-.5)*2.;float a=texture(e,(f-v*adim)/res).x;float g=.5+.5*sin(6.2832*(texture(n,f/256.).x*3.+kare/70.));o=vec4(mix(ilk>.5?.5:a,g,.05));}`;
const SON=BAS+`uniform sampler2D e,h;out vec4 o;
void main(){vec2 f=gl_FragCoord.xy,q=dun(f);float s=0.,W=0.;
for(int k=0;k<2;k++){vec2 p=f;for(int i=0;i<10;i++){vec2 v=(texture(h,p/res).xy-.5)*2.;v/=max(length(v),.05);float w=.5+.5*cos(3.1416*float(i)/10.);s+=texture(e,p/res).x*w;W+=w;p+=(k==0?1.:-1.)*v*3.6;}}s/=W;
vec2 vn=(texture(h,f/res).xy-.5)*2.;vn/=max(length(vn),.05);vec2 dk=vec2(-vn.y,vn.x)*2.6;float kb=0.;for(int i=-1;i<2;i++){vec2 pp=f+vn*float(i)*5.;kb+=texture(e,(pp+dk)/res).x-texture(e,(pp-dk)/res).x;}kb=clamp(kb*6.*dot(dk/2.6,vec2(.80,.60)),-1.,1.);
float ink=1./(1.+exp(-(s-.505)*GAIN)),y;vec3 c,b;
if(tur<.5){float r=length(q),an=atan(q.y,q.x);float kol=.5+.5*cos(2.*(an-log(r+.02)/.34));y=(.50+.50*kol)*exp(-pow(r/1.04,4.));for(int i=0;i<${NE};i++){float w=abs(m[i].w);if(w<.01)continue;float d=length(q-m[i].xy)/m[i].z;y=max(y,w*exp(-pow(d/1.05,4.)));}
float a=clamp(1.05*log(max(r,.05)/.90),-1.5,.75),x=q.x*cos(a)+q.y*sin(a);float P=.5+.5*tanh(x*2.3)*smoothstep(.10,.60,r);c=pal(P);c=mix(c,mix(vec3(.239,.212,.235),vec3(.93,.89,.91),koyu),.9*exp(-pow(r/.14,2.)));b=mix(zem,pal(P),.13*exp(-pow(r/.85,3.)));vec2 uv=vec2(f.x,res.y-f.y)/res;float pr=smoothstep(per.x,per.y,uv.x)*smoothstep(per.z,per.w,uv.y);y*=pr;b=mix(zem,b,pr);}
else{float a=akim(q),e2=length(q/el);float kr=.5+.5*sin(a*9.+.7+.5*sin(q.x*.7+t*.03));vec3 k1=vec3(.62,.22,.34),k2=vec3(.86,.52,.40),k3=vec3(.95,.84,.78),k4=vec3(.34,.50,.58);c=mix(mix(k1,k2,smoothstep(0.,.42,kr)),k3,smoothstep(.40,.80,kr));c=mix(c,k4,.75*smoothstep(.55,1.,sin(a*3.7+2.1)));y=smoothstep(1.,1.16,e2)*(.62+.38*abs(sin(a*11.)));y*=1.-.40*smoothstep(.8,1.9,length(q)*.55);y*=.35+.65*smoothstep(0.,.16,(res.y-f.y)/res.y);float hl=exp(-pow((e2-1.10)/.085,2.));c=mix(c,vec3(.93,.72,.60),hl*.55);y=max(y,hl*.9*smoothstep(.97,1.04,e2));b=mix(zem,c*.34,.75*smoothstep(1.,1.3,e2));}
float kn=smoothstep(0.,.12,f.y/res.y);o=vec4(mix(b,clamp(mur(c)*(1.+kb*mix(.30,.42,koyu))+max(kb,0.)*.06,0.,1.),clamp(ink*y*1.38,0.,1.)),1.);o.rgb=mix(zem,o.rgb,kn);
if(tur>.5){float nf=(1.+.025*sin(t*.55)+.012*sin(t*1.7))*mix(.03,1.,yak),bu=(isik*isik*2.6+isik*.25)*(1.-gec.a);nf*=mix(1.,.02,gec.a*smoothstep(.12,.92,isik));float E=length(q/el)/(nf+bu),an=atan(q.y/el.y,q.x/el.x);
float is_=.5+.28*sin(an*9.+t*.13+1.5*sin(an*3.-t*.09))+.22*sin(an*23.-t*.21);float dis=max(E-.90,0.)/mix(1.,.55,isik),hale=exp(-dis*3.4)*(.60+.66*is_);
o.rgb*=mix(.10,1.05,exp(-dis*1.75))*mix(.12,1.,yak);
o.rgb+=vec3(.62,.13,.24)*exp(-dis*1.5)*(.07+.42*ink)*yak;o.rgb+=vec3(1.,.55,.36)*hale*(.14+1.10*ink)*yak;o.rgb+=vec3(1.,.88,.76)*.85*exp(-dis*9.);
float cek=1.-smoothstep(.74,1.10+.07*is_,E);vec3 isk=mix(vec3(1.,.995,.985),vec3(1.,.82,.66),smoothstep(.66,1.06,E));isk*=mix(vec3(1.),mix(vec3(.98,.94,.89),vec3(1.,.62,.40),smoothstep(.3,.9,isik)),gec.a);o.rgb=mix(o.rgb,isk,cek);o.rgb*=mix(1.,.0,gec.a*smoothstep(.35,1.,isik)*.8*(1.-cek));o.rgb=mix(min(o.rgb,1.),mix(vec3(1.),gec.rgb,gec.a),smoothstep(mix(.72,.80,gec.a),1.,isik));}}`;
// Tortu: katmanlar akar, ortada çekirdeğin ekseni; dokunulan yerde katman çukurlaşır (lokal minimum)
const YAN=BAS+`uniform vec3 bas[4];uniform float tepe;out vec4 o;
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float ng(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 f=gl_FragCoord.xy,q=dun(f);float r=abs(q.x),y=q.y-tepe;
y-=.030*sin(q.x*2.6+1.+t*.05)+.016*sin(q.x*6.+2.-t*.07);y-=.34*exp(-pow(r/.17,1.25))*exp(-max(y,0.)*.75);
for(int i=0;i<4;i++){float d=(q.x-bas[i].x)/.26;y-=bas[i].z*exp(-d*d)*exp(-max(y-(bas[i].y-tepe),0.)*1.7);}
if(y<0.){o=vec4(zem,1.);return;}
float k=y*6.4+.35*sin(y*9.),id=floor(k),yr=fract(k),yo=hs(vec2(id,3.))<.5?-1.:1.;
float X=q.x*1.9+id*7.3-yo*t*(.035+.03*hs(vec2(id,9.)));float n=.62*ng(vec2(X,y*62.))+.38*ng(vec2(X*2.3,y*150.)),ink=smoothstep(.34,.70,n),ig=ng(vec2(X,(y+.006)*62.))-ng(vec2(X,(y-.006)*62.));
float mx=(hs(vec2(id,1.))-.5)*2.1,ya=exp(-pow((q.x-mx)/.62,2.));vec3 c=mix(pal(.5+.5*tanh(q.x*1.35)),pal(.5+.5*tanh(mx*1.6)),.2+.6*ya);
float A=(.18+.66*ink)*(.50+.50*ya)*(.80+.20*smoothstep(0.,1.,y));A=max(A,.5*(1.-smoothstep(0.,.05,yr))*(.4+.6*ya));float ek=exp(-pow(r/(.05+.04*exp(-y*1.5)),2.));vec3 g=mix(mur(c),mix(vec3(.239,.212,.235),vec3(.93,.89,.91),koyu),ek*.85);g*=1.+.30*clamp(ig*2.,-1.,1.);A=mix(A,.30+.6*ink,ek*.8);
o=vec4(mix(zem,g,clamp(A*smoothstep(0.,.012,y),0.,1.)),1.);float kn=smoothstep(0.,.10,f.y/res.y);o.rgb=mix(zem,o.rgb,kn);}`;
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);
const gur=(()=>{const n=256;let a=Float32Array.from({length:n*n},Math.random);for(let k=0;k<3;k++){const b=new Float32Array(n*n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){let s=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)s+=a[((y+j+n)%n)*n+(x+i+n)%n];b[y*n+x]=s/9}a=b}let o=0,v=0;a.forEach(x=>o+=x/a.length);a.forEach(x=>v+=(x-o)**2/a.length);v=Math.sqrt(v);return Uint8Array.from(a,x=>Math.max(0,Math.min(255,128+(x-o)/v*52)))})();
function sahne(c,tip,zemh){
 const gl=c.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'low-power'});const duz=()=>{c.parentElement.classList.add('cizimsiz');if(tip==='jupiter'){$('soz').removeAttribute('style');$('soz').firstElementChild.removeAttribute('style');document.querySelector('header').removeAttribute('style')}};if(!gl){duz();return{kur(){},renk(){},isik(){}}}c.addEventListener('webglcontextlost',()=>{bitti=true;gor=false;duz()});let bitti=false,hazir=false;
 const yarim=!!(gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float'));gl.getExtension('OES_texture_float_linear');
 const prog=f=>{const p=gl.createProgram();for(const [t,s] of[[gl.VERTEX_SHADER,V],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);const u={};return{p,u:n=>n in u?u[n]:u[n]=gl.getUniformLocation(p,n)}};
 const P={};const al=n=>P[n]||(P[n]=prog({h:HIZ,a:AK,s:SON.replace('GAIN',yarim?'74.':'60.'),y:YAN}[n]));
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 const tex=(w,h,v)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);if(v)gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,w,h,0,gl.RED,gl.UNSIGNED_BYTE,v);else if(yarim)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,w,h,0,gl.RGBA,gl.HALF_FLOAT,null);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);const s=v?gl.REPEAT:gl.CLAMP_TO_EDGE;for(const [a,b] of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,s],[gl.TEXTURE_WRAP_T,s]])gl.texParameteri(gl.TEXTURE_2D,a,b);if(v)return t;const b=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,b);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,b,w,h}};
 const yakv=()=>{const x=Math.min(1,Math.max(0,(yt-.25)/2.9));return 1-Math.pow(1-x,3)};
 const G=tex(256,256,gur);let ht,A,B,ilk=1,zem=hex(zemh),isik=0,gece=false,yt=az?9:0,kare=0,T=20,W=1,H=1,D=1,kal=1,gor=false,son=0,rf=0,yav=0;
 let per=[-2,-1,-2,-1],gz=[],ba=[[0,0,0],[0,0,0],[0,0,0],[0,0,0]],bi=0,el=[.8,.5],mer=[.5,.5],ol=1,tepe=0,nk={x:-.7,y:.2},im=null,ej=0;
 function boy(z){W=c.clientWidth;H=c.clientHeight;D=Math.min(devicePixelRatio||1,W<760?1.5:1.25)*kal;const w=Math.round(W*D),h=Math.round(H*D);if(!z&&c.width===w&&c.height===h&&A)return;c.width=w;c.height=h;
  for(const x of[ht,A,B])if(x){gl.deleteTexture(x.t);gl.deleteFramebuffer(x.b)}ht=A=B=null;if(tip!=='tortu'){ht=tex(w>>2,h>>2);A=tex(w,h);B=tex(w,h)}ilk=1;
  const dar=W<760;if(tip==='murekkep'){mer=dar?[.54,.70]:[.70,.51];ol=(dar?Math.min(W*.68,H*.38):Math.min(W*.42,H*.74))*D;per=dar?[-2,-1,dar&&H<700?.42:.34,.50]:[.34,.58,-2,-1]}
  else if(tip==='jupiter'){mer=[.5,.52];ol=Math.max(W*.5,H*.62)*D;el=dar?[W*.60*D/ol,H*.29*D/ol]:[Math.min(W*.31,560)*D/ol,Math.min(H*.315,340)*D/ol]}
  else{mer=[dar?.62:.66,0];ol=Math.max(W*.42,H*.62)*D;tepe=(H*(dar?.52:.44))*D/ol}
  if(ht){const n=az?90:50;for(let i=0;i<n;i++)akis()}}
 const dolu=(p,f,w,h)=>{gl.useProgram(p.p);gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.viewport(0,0,w,h)},bag=(p,L)=>L.forEach(([n,t],i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(p.u(n),i)});
 const ort=(p,w,h)=>{const k=w/c.width;gl.uniform2f(p.u('res'),w,h);gl.uniform2fv(p.u('mer'),mer);gl.uniform2fv(p.u('el'),el);gl.uniform1f(p.u('ol'),ol*k);gl.uniform4fv(p.u('per'),per);gl.uniform1f(p.u('isik'),isik);gl.uniform1f(p.u('yak'),yakv());gl.uniform4fv(p.u('gec'),[.0706,.0431,.0627,gece?1:0]);gl.uniform1f(p.u('t'),T);gl.uniform1f(p.u('tur'),tip==='jupiter'?1:0);gl.uniform1f(p.u('koyu'),tip==='jupiter'||gece?1:0);gl.uniform3fv(p.u('zem'),zem);const M=new Float32Array(NE*4);gz.forEach((g,i)=>M.set([g.x,g.y,g.R,g.w*g.s],i*4));gl.uniform4fv(p.u('m'),M)};
 const ciz=()=>gl.drawArrays(gl.TRIANGLES,0,3);
 function akis(){let p=al('h');dolu(p,ht.b,ht.w,ht.h);ort(p,ht.w,ht.h);ciz();p=al('a');dolu(p,B.b,B.w,B.h);bag(p,[['e',A.t],['h',ht.t],['n',G]]);gl.uniform2f(p.u('res'),B.w,B.h);gl.uniform1f(p.u('adim'),1.5*D);gl.uniform1f(p.u('kare'),kare++);gl.uniform1f(p.u('ilk'),ilk);ciz();[A,B]=[B,A];ilk=0}
 // Girdapçıklar: büyük akış onları taşır, birbirlerini de sürüklerler; çekirdeğe inen erir, dışarıda yenisi doğar
 const yeni=i=>{if(tip==='jupiter'){const u=i%2?1:-1;return{x:-2+Math.random()*4,y:u*(el[1]*1.12+Math.random()*.24),R:.055+Math.random()*.06,w:0,h:.7+.3*Math.random(),s:u,o:0}}const a=Math.random()*6.283,r=.62+Math.random()*.3;return{x:Math.cos(a)*r,y:Math.sin(a)*r,R:.09+Math.random()*.10,w:0,h:.9,s:1,o:0}};
 function hareket(d){const jp=tip==='jupiter';for(let i=0;i<6;i++){let g=gz[i];if(!g||g.b)g=gz[i]=Object.assign(yeni(i));g.w+=(g.h-g.w)*(1-Math.exp(-d*.6));
   if(jp){const Y=g.y;g.x+=d*.045*(Math.sin(Y*11)+.3<0?-1:1);if(Math.abs(g.x)>2.3)g.x*=-.98}else{const r2=g.x*g.x+g.y*g.y,k=.085/(r2+.12);let vx=-g.y*k-g.x*k*.10,vy=g.x*k-g.y*k*.10;for(const q of gz)if(q&&q!==g&&q.w>.1){const dx=g.x-q.x,dy=g.y-q.y,d2=dx*dx+dy*dy+.03,f=.0012*q.w/d2;vx-=dy*f*q.s;vy+=dx*f*q.s}g.x+=vx*d;g.y+=vy*d;const r=Math.sqrt(r2);if(r<.30){g.h=0;if(g.w<.05)gz[i]=yeni(i)}}}
  for(let i=6;i<NE;i++){const g=gz[i]||(gz[i]={x:9,y:9,R:.1,w:0,s:1,h:0});g.o=(g.o||0)+d;g.h=Math.max(0,g.H0*(1-g.o/3.2))||0;g.w+=(g.h-g.w)*(1-Math.exp(-d*5))}
  for(const b of ba){b[3]=(b[3]||0)*Math.exp(-d*.55);b[2]+=((b[3]||0)-b[2])*(1-Math.exp(-d*4))}
  if(tip==='murekkep'){const r2=nk.x*nk.x+nk.y*nk.y,k=.13/(r2+.10);let vx=-nk.y*k-nk.x*k*.05,vy=nk.x*k-nk.y*k*.05;nk.x+=vx*d;nk.y+=vy*d;if(im&&im.a){nk.x+=(im.x-nk.x)*(1-Math.exp(-d*2.2));nk.y+=(im.y-nk.y)*(1-Math.exp(-d*2.2))}else{const r=Math.sqrt(r2);if(r<.34){nk.x*=1+.25*d;nk.y*=1+.25*d}if(r>.95){nk.x*=1-.2*d;nk.y*=1-.2*d}}noktaKoy()}}
 const noktaKoy=()=>{if(tip!=='murekkep')return;const s=$('nokta').style;s.left=mer[0]*W+nk.x*ol/D+'px';s.top=mer[1]*H+nk.y*ol/D+'px'};
 function cizim(){if(tip==='tortu'){const p=al('y');dolu(p,null,c.width,c.height);ort(p,c.width,c.height);gl.uniform1f(p.u('tepe'),tepe);gl.uniform3fv(p.u('bas'),new Float32Array(ba.flatMap(b=>b.slice(0,3))));ciz()}else{akis();const p=al('s');dolu(p,null,c.width,c.height);ort(p,c.width,c.height);bag(p,[['e',A.t],['h',ht.t]]);ciz()}}
 const yazi=()=>{if(tip!=='jupiter')return;const x=Math.max(0,Math.min(1,(yakv()-.66)/.28));$('soz').firstElementChild.style.opacity=x*x*(3-2*x)};
 function dong(z){rf=0;if(!gor||document.hidden)return;const f=z-son;if(f>=31||!son){const d=Math.min(f||33,60)/1000;son=z;if(f>70&&f<400){if(++yav>14&&kal>.55){kal*=.8;yav=0;boy()}}else yav=Math.max(0,yav-1);T+=d;yt+=isik>.05?9:d;hareket(d);cizim();yazi()}rf=requestAnimationFrame(dong)}
 const basla=()=>{if(!hazir)return;if(!rf&&gor&&!az){son=0;rf=requestAnimationFrame(dong)}else if(az&&gor)cizim()};
 new IntersectionObserver(e=>{gor=!bitti&&e[e.length-1].isIntersecting;basla()}).observe(c);document.addEventListener('visibilitychange',basla);let bz;const ro=new ResizeObserver(()=>{clearTimeout(bz);bz=setTimeout(()=>{if(tip){boy();noktaKoy();if(az)cizim()}},120)});ro.observe(c);
 const kap=c.parentElement;kap.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=((e.clientX-r.left)-mer[0]*W)*D/ol,y=((e.clientY-r.top)-mer[1]*H)*D/ol,q=im||{x,y},v=Math.hypot(x-q.x,y-q.y);ej+=v;im={x,y,a:1};
  if(ej>.16){ej=0;if(tip==='tortu'){bi=(bi+1)%4;ba[bi]=[x,y,ba[bi][2]*.0,.13]}else{const i=6+(bi=(bi+1)%4),cx=x-q.x,cy=y-q.y;gz[i]={x,y,R:.11+Math.min(.07,v*.6),w:0,H0:.95,o:0,h:.9,s:tip==='jupiter'?(y>0?1:-1):1}}}},{passive:true});
 for(const o of['pointerleave','pointercancel','pointerup'])kap.addEventListener(o,()=>{if(im)im.a=0});
 return{renk(h,g){zem=hex(h);gece=g;if(A||tip==='tortu')if(az&&gor)cizim()},isik(v){isik=v;if(az&&gor)cizim()},kur(){if(bitti)return;gz=[];for(let i=0;i<NE;i++){gz[i]=i<6?yeni(i):{x:9,y:9,R:.1,w:0,s:1,h:0,o:9,H0:0};if(i<6)gz[i].w=gz[i].h}boy(true);hazir=true;if(tip==='jupiter'){for(let i=0;i<6;i++){gz[i]=yeni(i);gz[i].w=gz[i].h}}noktaKoy();cizim();yazi();basla()}};}
const S1=sahne($('g1'),'jupiter','#080407'),S2=sahne($('g2'),'murekkep','#ffffff'),S3=sahne($('g3'),'tortu','#fdeff4');
let bellek=null;const oku=()=>{let t=bellek;try{t=localStorage.getItem('puding_tema')||bellek}catch(_){}return t==='koyu'||t==='gece'?'1':t==='acik'||t==='gunduz'?'0':null},sis=matchMedia('(prefers-color-scheme: dark)');
function tema(){const o=oku(),g=o===null?sis.matches:o==='1';document.documentElement.classList.toggle('gece',g);$('gd').setAttribute('aria-pressed',g);S1.renk('#080407',g);S2.renk(g?'#120b10':'#ffffff',g);S3.renk(g?'#1f1019':'#fdeff4',g)}
tema();sis.addEventListener('change',tema);$('gd').onclick=()=>{bellek=document.documentElement.classList.contains('gece')?'acik':'koyu';try{localStorage.setItem('puding_tema',bellek)}catch(_){}tema()};addEventListener('storage',e=>{if(e.key==='puding_tema')tema()});
(document.fonts?document.fonts.ready:Promise.resolve()).then(()=>{S1.kur();S2.kur();S3.kur();kay()});
// Kaydırdıkça ortadaki ışık büyür, ekranı doldurur ve sayfa onun içinde sürer
function kay(){if(az||document.querySelector('.yap.cizimsiz'))return;const k=$('kahraman'),y=Math.max(0,Math.min(1,-k.getBoundingClientRect().top/(k.offsetHeight-innerHeight)));S1.isik(y);const o=Math.max(0,1-y/(document.documentElement.classList.contains('gece')?.24:.55)),z=$('soz').style;z.opacity=o;z.transform=`scale(${1+y*.35})`;z.visibility=o?'visible':'hidden';document.querySelector('header').style.opacity=Math.max(0,1-y*2.2)}
addEventListener('scroll',kay,{passive:true});addEventListener('resize',kay);
})();
