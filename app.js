(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const ease=t=>1-Math.pow(1-t,3);
const NUM='5586994571361';
const wa=l=>`https://wa.me/${NUM}?text=`+encodeURIComponent(l.join('\n'));
const tw=(ms,fn)=>new Promise(res=>{const t0=performance.now();const f=n=>{const k=clamp((n-t0)/ms);fn(ease(k));k<1?requestAnimationFrame(f):res()};requestAnimationFrame(f)});
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const onView=(el,cb,th=.5)=>{const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){io.disconnect();cb()}},{threshold:th});io.observe(el)};

/* ===== SISTEMA DE MOVIMENTO (trocar aqui quando chegar o vídeo de referência) =====
   presets de entrada: assentar | dissolver | foco  (+ corte nos títulos, por CSS)
   valores centrais: duração, curva, atraso em cascata */
const MOTION={dur:.95,ease:'cubic-bezier(.16,1,.3,1)',cascade:.09};
const rs=document.documentElement.style;
rs.setProperty('--dur',MOTION.dur+'s');rs.setProperty('--ease',MOTION.ease);rs.setProperty('--cascade',MOTION.cascade+'s');
let enterOn=false;
function startEnter(){
  if(enterOn)return;enterOn=true;
  $$('[data-stagger]').forEach(g=>$$('[data-enter]',g).forEach((c,i)=>c.style.setProperty('--i',i)));
  if(!('IntersectionObserver' in window)||RM){$$('[data-enter]').forEach(e=>e.classList.add('in'));return}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  $$('[data-enter]').forEach(e=>io.observe(e));
}

/* ===== ícones e links ===== */
const IC={
 wa:'<svg viewBox="0 0 24 24"><path d="M4 20l1.3-4.2A8 8 0 1 1 8.300 18.800z"/><path d="M9 8.500c0 3.500 3 6.500 6.500 6.500l1-1.500-2.200-1-1 .8c-1-.5-1.800-1.300-2.300-2.300l.8-1-1-2.200z"/></svg>',
 ig:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.800"/><circle cx="16.800" cy="7.200" r=".6"/></svg>',
 pin:'<svg viewBox="0 0 24 24"><path d="M12 21s-6.500-6-6.500-11a6.500 6.500 0 0 1 13 0c0 5-6.500 11-6.500 11z"/><circle cx="12" cy="10" r="2.400"/></svg>',
 cmp:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M12 5v14M8 10l-2 2 2 2M16 10l2 2-2 2"/></svg>'};
$$('.ic[data-i]').forEach(e=>e.innerHTML=IC[e.dataset.i]);
$$('[data-wa]').forEach(a=>{const v=a.dataset.wa;if(v==='tri')return;
 a.href=v==='main'?wa(['Olá! Vim pelo Instagram (BIO)']):wa(['Olá, Dr. Henrique!','Vim pelo Instagram.','Tratamento: '+v,'Quero agendar uma avaliação'])});

/* scramble do CRO */
function scramble(el){const fin=el.textContent,ch='0123456789CROPI-';let f=0;const id=setInterval(()=>{f++;el.textContent=[...fin].map((c,i)=>i<f/2?c:(c===' '||c==='-'?c:ch[Math.random()*ch.length|0])).join('');if(f>fin.length*2){clearInterval(id);el.textContent=fin}},38)}
$$('#cro,#cro2').forEach(e=>onView(e,()=>scramble(e),.9));

/* ===== ABERTURA ===== */
const open=$('#open'),core=$('.o-core'),call=$('#ocall'),skip=$('#skip'),veil=$('#veil'),menu=$('#menu');
let gl=null,prog=0,uP,uR;
function initVeil(){
 try{gl=veil.getContext('webgl2',{premultipliedAlpha:true,alpha:true})}catch(e){}
 if(!gl){open.classList.add('fallback');return}
 const mk=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x};
 const pr=gl.createProgram();
 gl.attachShader(pr,mk(gl.VERTEX_SHADER,'#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}'));
 gl.attachShader(pr,mk(gl.FRAGMENT_SHADER,`#version 300 es
precision highp float;uniform vec2 r;uniform float p;out vec4 o;
float h(vec2 s){return fract(sin(dot(s,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 s){vec2 i=floor(s),f=fract(s);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 s){float a=.5,v=0.;for(int i=0;i<5;i++){v+=a*n(s);s*=2.03;a*=.5;}return v;}
void main(){vec2 uv=gl_FragCoord.xy/r;vec2 q=(uv-.5)*vec2(r.x/r.y,1.);float d=fbm(q*3.2+3.)*.72+length(q)*.55;float th=p*1.4-.12;float a=smoothstep(th-.018,th+.018,d);float e=1.-smoothstep(0.,.055,abs(d-th));vec3 base=vec3(.051,.055,.063);vec3 pl=vec3(.718,.737,.769);vec3 col=mix(base,pl,e*.9*step(.001,p)*step(p,.995));o=vec4(col*a,a);}`));
 gl.linkProgram(pr);gl.useProgram(pr);uP=gl.getUniformLocation(pr,'p');uR=gl.getUniformLocation(pr,'r');
 const rz=()=>{const d=Math.min(devicePixelRatio||1,1.5);veil.width=innerWidth*d;veil.height=innerHeight*d;gl.viewport(0,0,veil.width,veil.height);draw()};
 addEventListener('resize',rz);rz();
}
function draw(){if(!gl){open.style.opacity=1-prog;return}gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1f(uP,prog);gl.uniform2f(uR,veil.width,veil.height);gl.drawArrays(gl.TRIANGLES,0,3)}
initVeil();
/* o dedo rasga o véu: o progresso vem da distância arrastada; passando de ~45% o resto se abre sozinho */
let target=0,phase=0,rate=.14,dist=0,down=false,lx=0,ly=0,moved=0;
function finish(fast){if(phase)return;phase=1;target=1;rate=fast?.16:.045;skip.style.opacity=0;core.classList.add('out');startEnter()}
let lt=performance.now();
function loop(){
 const nt=performance.now(),dt=Math.min(.1,(nt-lt)/1000);lt=nt;
 prog+=(target-prog)*(1-Math.exp(-dt*(phase?(rate>.1?9:3.2):9)));
 if(target>=1&&prog>.995)prog=1;
 draw();
 if(phase===0&&prog>.4)finish();
 if(prog>.04&&call.dataset.s!=='1'){call.dataset.s='1';call.textContent='Continue'}
 if(prog>=1){open.classList.add('gone');document.body.classList.remove('lock');menu.classList.add('show');return}
 requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
open.addEventListener('pointerdown',e=>{if(e.target===skip)return;if(RM){finish(true);return}down=true;lx=e.clientX;ly=e.clientY;moved=0});
open.addEventListener('pointermove',e=>{if(!down||phase)return;const d=Math.hypot(e.clientX-lx,e.clientY-ly);lx=e.clientX;ly=e.clientY;moved+=d;dist+=d;target=Math.min(.5,Math.max(target,dist/(innerHeight*1.5)))});
const up=()=>{if(!down)return;down=false;if(moved<12&&!phase){dist+=innerHeight*.28;target=Math.min(.5,Math.max(target,dist/(innerHeight*1.5)))}};
open.addEventListener('pointerup',up);open.addEventListener('pointercancel',up);
skip.addEventListener('click',e=>{e.stopPropagation();finish(true)});

/* ===== MENU: ativo por seção + progresso ===== */
const mlinks=$$('#menu a'),secs=$$('[data-sec]'),mbar=$('#mbar');
let tick=false;
function onScroll(){
 if(tick)return;tick=true;requestAnimationFrame(()=>{tick=false;
  const mid=innerHeight*.42;let g='links';
  secs.forEach(s=>{const r=s.getBoundingClientRect();if(r.top<=mid&&r.bottom>mid)g=s.dataset.sec});
  mlinks.forEach(a=>a.classList.toggle('on',a.dataset.g===g));
  const h=document.documentElement.scrollHeight-innerHeight;mbar.style.transform=`scaleX(${h>0?clamp(scrollY/h):0})`;
  hzUpdate();scUpdate();
 });
}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',()=>{hzSize();onScroll()});

/* ===== ANTES E DEPOIS: um só formato (arrastar a linha), carrossel lateral ===== */
const M='m/',src=n=>`${M}${n}.jpg`;
const CASES=[
 ['Facetas de','resina','c_resina_a','c_resina_d'],
 ['Alinhadores,','de frente','c_diastema_a','c_diastema_d'],
 ['Alinhadores,','de perfil','c_lateral_a','c_lateral_d'],
 ['Facetas,','vista lateral','c_faceta_a','c_faceta_d'],
 ['Gengivo','plastia','c_gengiva_0','c_gengiva_2'],
 ['Urgência estética,','dente 21','c_dente21_a','c_dente21_d'],
 ['Reconstrução com','pino de fibra','c_pino_a','c_pino_d'],
 ['Coroa de','cerômero','c_ceromero_a','c_ceromero_d'],
 ['Prótese','total superior','c_total_a','c_total_d'],
 ['Prótese parcial','removível','p_hs34','p_hs35']
];
const casesEl=$('#cases'),cc=$('#ccount');
const clampv=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
CASES.forEach(([t1,t2,a,d],i)=>{
 const el=document.createElement('article');el.className='case';
 el.innerHTML=`<h3><span class="lt">${t1}</span> <span class="hv">${t2}</span></h3><div class="cmp"><img src="${src(a)}" alt="Antes: ${t1} ${t2}" ${i>1?'loading="lazy"':''}><div class="layer"><img src="${src(d)}" alt="Depois: ${t1} ${t2}" ${i>1?'loading="lazy"':''}></div><span class="lb l">Antes</span><span class="lb r">Depois</span><div class="hd v" tabindex="0" role="slider" aria-label="Comparar antes e depois" aria-valuemin="0" aria-valuemax="100"></div></div>`;
 casesEl.appendChild(el);
 const b=$('.cmp',el),top=$('.layer',b),hd=$('.hd',b);let v=.5,on=false;
 const set=x=>{v=clampv(x);top.style.clipPath=`inset(0 0 0 ${v*100}%)`;hd.style.left=v*100+'%';hd.setAttribute('aria-valuenow',Math.round(v*100))};
 const px=e=>{const r=b.getBoundingClientRect();return clampv((e.clientX-r.left)/r.width)};
 set(.5);
 hd.addEventListener('pointerdown',e=>{on=true;try{hd.setPointerCapture(e.pointerId)}catch(_){}});
 hd.addEventListener('pointermove',e=>{if(on)set(px(e))});
 ['pointerup','pointercancel'].forEach(t=>hd.addEventListener(t,()=>on=false));
 b.addEventListener('click',e=>{if(e.target===hd)return;const to=px(e),f=v;tw(500,k=>set(f+(to-f)*k))});
 hd.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){set(v-.05);e.preventDefault()}if(e.key==='ArrowRight'){set(v+.05);e.preventDefault()}});
 onView(el,async()=>{if(RM)return;await tw(900,k=>set(.5-.4*k));await tw(1300,k=>set(.1+.8*k));await tw(700,k=>set(.9-.4*k))},.75);
});
const cards=$$('.case',casesEl);
const upCount=()=>{const w=cards[0].offsetWidth+10;const i=Math.round(casesEl.scrollLeft/w);cc.textContent=`${Math.min(i+1,cards.length)} / ${cards.length}`};
casesEl.addEventListener('scroll',upCount,{passive:true});upCount();
const go=n=>casesEl.scrollBy({left:n*(cards[0].offsetWidth+10),behavior:'smooth'});
$('#cprev').addEventListener('click',()=>go(-1));$('#cnext').addEventListener('click',()=>go(1));

/* ===== BANCADA DA LÂMINA ===== */
const tooth=$('#tooth'),sh=$('#lSh'),btns=$$('.b-tg button');
const setSh=e=>{const pt=tooth.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const p=pt.matrixTransform(tooth.getScreenCTM().inverse());sh.setAttribute('cx',p.x);sh.setAttribute('cy',p.y)};
sh.setAttribute('cx',40);sh.setAttribute('cy',50);
tooth.addEventListener('pointermove',setSh);tooth.addEventListener('pointerdown',setSh);
const bl={};btns.forEach(b=>{bl[b.dataset.l]=false;b.addEventListener('click',()=>{const k=b.dataset.l;bl[k]=!bl[k];$('#'+k).style.opacity=bl[k]?(k==='lSh'?1:k==='lTr'?1:.95):0;b.setAttribute('aria-pressed',bl[k])})});
onView($('#bench'),async()=>{if(RM)return;for(const b of btns){await wait(700);b.click()}tw(3200,k=>{sh.setAttribute('cx',30+60*k);sh.setAttribute('cy',60+80*Math.sin(k*6.28))})},.5);

/* ===== TRILHO HORIZONTAL (rolagem vertical move o trilho) ===== */
const hz=$('#hz'),hzS=$('.hz-stick',hz),hzT=$('#hzTrack'),panels=$$('.pn',hzT);let hzMax=0;
function hzSize(){hzMax=Math.max(0,hzT.scrollWidth-hzS.clientWidth);hz.style.height=(hzS.clientHeight+hzMax*1.15)+'px'}
function hzUpdate(){const top=hz.getBoundingClientRect().top-76;const p=clamp(-top/(hzMax*1.15||1));hzT.style.transform=`translate3d(${-p*hzMax}px,0,0)`;
 const vw=hzS.getBoundingClientRect();panels.forEach(pn=>{const r=pn.getBoundingClientRect();pn.classList.toggle('in',r.left<vw.right-40&&r.right>vw.left+40)})}
addEventListener('load',()=>{hzSize();hzUpdate()});hzSize();

/* ===== BASTIDORES: vídeo comandado pela rolagem ===== */
const CLIPS=[['hs_06','Planejamento digital'],['hs_09','Apresentação do plano de tratamento'],['hs_11','Prova de prótese'],['hs_16','Entrega de prótese']];
const sc=$('#sc'),scF=$('.sc-frame',sc),scStick=$('.sc-stick',sc),capEl=$('#scCap'),dots=$('#scDots');
$('#scv').remove();
const vids=CLIPS.map(([n],i)=>{const v=document.createElement('video');v.muted=true;v.defaultMuted=true;v.loop=true;v.playsInline=true;v.preload='auto';v.setAttribute('muted','');v.src=`${M}v_${n}.mp4`;v.setAttribute('playsinline','');v.style.cssText='position:absolute;inset:0;opacity:'+(i?0:1)+';transition:opacity .6s';scF.insertBefore(v,capEl);return v});
dots.innerHTML=CLIPS.map(()=>'<i><b></b></i>').join('');const dotB=$$('b',dots);
let cur=-1;
function scUpdate(){const r=sc.getBoundingClientRect(),tot=r.height-scStick.clientHeight;if(tot<=0)return;
 const p=clamp((76-r.top)/tot),n=CLIPS.length,f=p*n,i=Math.min(n-1,Math.floor(f)),k=f-i;
 if(i!==cur){cur=i;vids.forEach((v,j)=>{v.style.opacity=j===i?1:0;if(j===i){const pr=v.play();if(pr&&pr.catch)pr.catch(()=>{})}else v.pause()});capEl.textContent=CLIPS[i][1]}
 if(vids[i].paused&&sc.dataset.on==='1'){const pr=vids[i].play();if(pr&&pr.catch)pr.catch(()=>{})}
 dotB.forEach((b,j)=>b.style.transform=`scaleX(${j<i?1:j===i?k:0})`)}
function scSize(){sc.style.height=(scStick.clientHeight+CLIPS.length*window.innerHeight*.72)+'px'}
scSize();addEventListener('resize',scSize);capEl.textContent=CLIPS[0][1];
new IntersectionObserver(es=>es.forEach(e=>{sc.dataset.on=e.isIntersecting?'1':'0';if(e.isIntersecting){const v=vids[Math.max(0,cur)];const pr=v.play();if(pr&&pr.catch)pr.catch(()=>{})}else vids.forEach(v=>v.pause())}),{threshold:.1}).observe(sc);

/* ===== LENTE NO RETRATO ===== */
const lens=$('#lens'),real=$('#real'),dith=$('#dith');
function makeDither(){const w=150,h=200,x=dith.getContext('2d');dith.width=w;dith.height=h;
 const t=document.createElement('canvas');t.width=w;t.height=h;const tx=t.getContext('2d');tx.drawImage(real,0,0,w,h);
 const d=tx.getImageData(0,0,w,h),B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
 for(let y=0;y<h;y++)for(let i=0;i<w;i++){const k=(y*w+i)*4,g=(d.data[k]*.3+d.data[k+1]*.59+d.data[k+2]*.11)/255,on=g*1.15>(B[(y%4)*4+i%4]+.5)/16;
  d.data[k]=on?183:13;d.data[k+1]=on?188:14;d.data[k+2]=on?196:16;d.data[k+3]=255}
 x.putImageData(d,0,0)}
const dReady=()=>{try{makeDither()}catch(e){}};if(real.complete&&real.naturalWidth)dReady();else real.addEventListener('load',dReady);
let lensT=0,idle=true,lensVis=false;
const setLens=(px,py)=>{lens.style.setProperty('--x',px+'px');lens.style.setProperty('--y',py+'px')};
lens.addEventListener('pointermove',e=>{const r=lens.getBoundingClientRect();setLens(e.clientX-r.left,e.clientY-r.top);idle=false;clearTimeout(lensT);lensT=setTimeout(()=>idle=true,2500)});
new IntersectionObserver(es=>lensVis=es[0].isIntersecting).observe(lens);
(function wander(t){if(lensVis&&idle&&!RM){const r=lens.getBoundingClientRect();setLens(r.width*(.5+.26*Math.sin(t/1700)),r.height*(.36+.12*Math.sin(t/1100)))}requestAnimationFrame(wander)})(0);

/* ===== COMENTÁRIOS EM COVERFLOW ===== */
const cf=$('#cf'),cms=$$('.cm',cf);let cfT=0,cfLast=0,cfRaf=false;
function cfUpdate(){cfRaf=false;const r=cf.getBoundingClientRect(),c=r.left+r.width/2;
 cms.forEach(m=>{const b=m.getBoundingClientRect(),d=((b.left+b.width/2)-c)/b.width,a=Math.abs(d);
  m.style.transform=`translateZ(${-a*70}px) rotateY(${clamp(-d,-1.4,1.4)*34}deg) scale(${1-.08*Math.min(a,1.5)})`;m.style.opacity=1-.3*Math.min(a,1.6)})}
cf.addEventListener('scroll',()=>{if(!cfRaf){cfRaf=true;requestAnimationFrame(cfUpdate)}cfLast=Date.now()},{passive:true});
cfUpdate();addEventListener('load',cfUpdate);
let cfVis=false;new IntersectionObserver(es=>cfVis=es[0].isIntersecting).observe(cf);
let ci=0;setInterval(()=>{if(RM||!cfVis||Date.now()-cfLast<7000)return;ci=(ci+1)%cms.length;const m=cms[ci];cf.scrollTo({left:m.offsetLeft-(cf.clientWidth-m.clientWidth)/2,behavior:'smooth'});cfLast=Date.now()-6000},3600);

/* ===== TRIAGEM (ficha que se preenche) ===== */
const S1=['Sorriso e estética','Alinhar os dentes','Saúde e função da boca'];
const S2={'Sorriso e estética':['Cor ou formato dos dentes','Espaços ou dentes desiguais','Gengiva aparecendo muito'],'Alinhar os dentes':['Dentes tortos','Dentes com espaços','Ainda não sei'],'Saúde e função da boca':['Dente quebrado ou faltando','Gengiva','Dificuldade para mastigar']};
const S3=['Esta semana','Este mês','Só tenho dúvidas'];
const TT=[['O que você','busca?'],['O que mais','incomoda?'],['Quando quer','vir?']];
const q=$('#q'),qb=$('#qback'),wt=$('#waTri'),fl=[$('#f1'),$('#f2'),$('#f3')],ff=$('#ffill');
let ans=[];
function render(){
 const i=ans.length;ff.style.transform=`scaleX(${i/3})`;
 fl.forEach((f,k)=>f.textContent=ans[k]||'...');qb.hidden=i===0;
 if(i>=3){q.innerHTML='<h3><span class="lt">Ficha</span> <span class="hv">pronta.</span></h3><p class="lead" style="margin:0">Ao enviar, o WhatsApp abre com a conversa já organizada.</p>';
  wt.hidden=false;wt.href=wa(['Olá, Dr. Henrique!','Vim pelo Instagram.','Busca: '+ans[0],'Incômodo: '+ans[1],'Quando: '+ans[2],'Quero agendar uma avaliação']);return}
 wt.hidden=true;
 const opts=i===0?S1:i===1?S2[ans[0]]:S3;
 q.innerHTML=`<h3><span class="lt">${TT[i][0]}</span> <span class="hv">${TT[i][1]}</span></h3><div class="opts">${opts.map(o=>`<button type="button" class="opt">${o}</button>`).join('')}</div>`;
 q.classList.remove('swap');void q.offsetWidth;q.classList.add('swap');
}
q.addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b)return;b.classList.add('pick');const v=b.textContent;
 fl[ans.length].textContent=v;setTimeout(()=>{ans.push(v);render()},420)});
qb.addEventListener('click',()=>{ans.pop();render()});
render();

/* ===== FAQ ===== */
$$('.fb button').forEach(b=>b.addEventListener('click',()=>{const f=b.parentElement,o=f.classList.toggle('open');b.setAttribute('aria-expanded',o)}));

/* ===== botão principal magnético ===== */
$$('.btn-main').forEach(b=>{if(!matchMedia('(hover:hover)').matches)return;
 b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.06}px,${(e.clientY-r.top-r.height/2)*.18}px)`});
 b.addEventListener('pointerleave',()=>b.style.transform='')});

if(RM){/* sem animações longas */}
onScroll();
})();
