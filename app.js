(()=>{
document.documentElement.classList.add('js');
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
  const hero=$('.hero');if(hero)hero.classList.add('on');
  autoEnter();
  $$('[data-stagger]').forEach(g=>$$('[data-enter]',g).forEach((c,i)=>c.style.setProperty('--i',i)));
  if(!('IntersectionObserver' in window)||RM){$$('[data-enter]').forEach(e=>e.classList.add('in'));$$('.t,.who h3').forEach(e=>e.classList.add('go'));return}
  const tio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('go');tio.unobserve(e.target)}}),{threshold:.5});$$('.t,.who h3').forEach(e=>tio.observe(e));
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  $$('[data-enter]').forEach(e=>io.observe(e));
}

/* títulos quebrados em palavras (cada palavra sobe de dentro de uma máscara) */
let wn=0;
$$('.t,.who h3').forEach(t=>{wn=0;$$('span',t).forEach(sp=>{if(sp.children.length)return;sp.innerHTML=sp.textContent.trim().split(/\s+/).map(w=>`<span class="ww"><span style="--wi:${wn++}">${w}</span></span>`).join(' ')})});
/* marca os blocos que ainda não tinham entrada */
function autoEnter(){
 $$('.car-nav').forEach((e,i)=>{if(!e.dataset.enter){e.dataset.enter='lado';e.style.setProperty('--i',Math.min(i,4))}});
 $$('.ficha,.q,.sc-frame,.sc-dots,.lens,.who p,.who .mono,.fine').forEach((e,i)=>{if(!e.dataset.enter){e.dataset.enter='assentar'}});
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
const open=$('#open'),skip=$('#skip'),menu=$('#menu'),flashEl=$('#flash');
/* abertura: o H e o M se desenham em traço (inclusive o traço do meio), o nome sobe, um feixe cruza,
   a tela pisca e o site se monta. Sozinha em ~3,3s; um toque pula direto para o clarão. */
const DK=()=>matchMedia('(min-width:1024px)').matches;
let ended=0;
function openNow(){
 if(ended)return;ended=1;
 flashEl.style.transition='opacity .14s ease-out';flashEl.style.opacity='.95';
 if(!RM){setTimeout(()=>{open.classList.add('wipe');document.body.classList.remove('lock');setTimeout(()=>{menu.classList.add('show');startEnter()},380);setTimeout(()=>open.classList.add('gone'),1050);flashEl.style.transition='opacity .9s ease-in';flashEl.style.opacity='0'},170);return}
 setTimeout(()=>{open.classList.add('gone');document.body.classList.remove('lock');menu.classList.add('show');startEnter();
  flashEl.style.transition='opacity .9s ease-in';flashEl.style.opacity='0'},170);
}
open.classList.add('go');
setTimeout(openNow,RM?250:3400);
open.addEventListener('pointerdown',openNow);
skip.addEventListener('click',e=>{e.stopPropagation();openNow()});

/* ===== MENU: ativo por seção + progresso ===== */
const mlinks=$$('#menu a'),secs=$$('[data-sec]'),mbar=$('#mbar');
let tick=false;
function onScroll(){
 if(tick)return;tick=true;requestAnimationFrame(()=>{tick=false;
  const mid=innerHeight*.42;let g='links';
  secs.forEach(s=>{const r=s.getBoundingClientRect();if(r.top<=mid&&r.bottom>mid)g=s.dataset.sec});
  mlinks.forEach(a=>a.classList.toggle('on',a.dataset.g===g));
  const h=document.documentElement.scrollHeight-innerHeight;mbar.style.transform=`scaleX(${h>0?clamp(scrollY/h):0})`;
  scUpdate();
 });
}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',()=>{onScroll()});

/* ===== ANTES E DEPOIS: um só formato (arrastar a linha), carrossel lateral ===== */
const M='m/',src=n=>`${M}${n}.jpg`;
const CASES=[
 ['Lentes de','porcelana','c_porc_a','c_porc_d'],
 ['Facetas de','resina','c_resina_a','c_resina_d'],
 ['Sorriso,','de frente','c_diastema_a','c_diastema_d'],
 ['Sorriso,','de perfil','c_lateral_a','c_lateral_d'],
 ['Sorriso,','vista lateral','c_perfil2_a','c_perfil2_d'],
 ['Gengivo','plastia','c_gengiva_0','c_gengiva_2'],
 ['Novo sorriso,','de frente','c_novo_a','c_novo_d','1288/530'],
 ['Reconstrução com','pino de fibra','c_pino_a','c_pino_d'],
 ['Coroa de','cerômero','c_ceromero_a','c_ceromero_d'],
 ['Prótese','total superior','c_total_a','c_total_d'],
 ['Prótese parcial','removível','p_hs34','p_hs35']
];
const casesEl=$('#cases'),cc=$('#ccount');
const clampv=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
CASES.forEach(([t1,t2,a,d,ar],i)=>{
 const el=document.createElement('article');el.className='case';
 el.innerHTML=`<h3><span class="lt">${t1}</span> <span class="hv">${t2}</span></h3><div class="cmp"><img src="${src(a)}" alt="Antes: ${t1} ${t2}" ${i>1?'loading="lazy"':''}><div class="layer"><img src="${src(d)}" alt="Depois: ${t1} ${t2}" ${i>1?'loading="lazy"':''}></div><span class="lb l">Antes</span><span class="lb r">Depois</span><div class="hd v" tabindex="0" role="slider" aria-label="Comparar antes e depois" aria-valuemin="0" aria-valuemax="100"></div></div>`;
 casesEl.appendChild(el);
 const b=$('.cmp',el),top=$('.layer',b),hd=$('.hd',b);let v=.5,on=false;if(ar){b.style.aspectRatio=ar;b.classList.add('fit')}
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
const upCount=()=>{const w=(cards[1]?cards[1].offsetLeft-cards[0].offsetLeft:cards[0].offsetWidth+10);const i=Math.round(casesEl.scrollLeft/w);cc.textContent=`${Math.min(i+1,cards.length)} / ${cards.length}`};
casesEl.addEventListener('scroll',upCount,{passive:true});upCount();
const go=n=>casesEl.scrollBy({left:n*(cards[1]?cards[1].offsetLeft-cards[0].offsetLeft:cards[0].offsetWidth+10),behavior:'smooth'});
$('#cprev').addEventListener('click',()=>go(-1));$('#cnext').addEventListener('click',()=>go(1));

/* ===== TRATAMENTOS: carrossel lateral (toque) ===== */
const panels=$$('.pn');panels.forEach((p,i)=>p.style.setProperty('--k',i%3));
const pio=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('in',e.isIntersecting)),{threshold:.55});panels.forEach(p=>pio.observe(p));

/* ===== BASTIDORES: vídeo comandado pela rolagem ===== */
const CLIPS=[['porc','Lentes de porcelana, antes e depois'],['hs_06','Planejamento digital'],['hs_09','Apresentação do plano de tratamento'],['hs_11','Prova de prótese'],['hs_16','Entrega de prótese']];
const sc=$('#sc'),scF=$('.sc-frame',sc),scStick=$('.sc-stick',sc),capEl=$('#scCap'),dots=$('#scDots');
$('#scv').remove();
const vids=CLIPS.map(([n],i)=>{const v=document.createElement('video');v.muted=true;v.defaultMuted=true;v.loop=true;v.playsInline=true;v.preload='auto';v.setAttribute('muted','');v.src=`${M}v_${n}.mp4`;v.setAttribute('playsinline','');v.style.cssText='position:absolute;inset:0;opacity:'+(i?0:1)+';transition:opacity .6s';scF.insertBefore(v,capEl);return v});
dots.innerHTML=CLIPS.map(()=>'<i><b></b></i>').join('');const dotB=$$('b',dots);
let cur=-1;
const scGrid=$('#scGrid');const figs=CLIPS.map(([,t],i)=>{const f=document.createElement('figure');f.style.setProperty('--k',i);f.innerHTML=`<figcaption><b>0${i+1}</b>${t}</figcaption>`;scGrid.appendChild(f);return f});
let gridMode=null;
const playV=v=>{const pr=v.play();if(pr&&pr.catch)pr.catch(()=>{})};
function scLayout(){const g=DK();if(g===gridMode)return;gridMode=g;sc.classList.toggle('grid',g);
 if(g){vids.forEach((v,i)=>{v.style.cssText='';figs[i].insertBefore(v,figs[i].firstChild);if(sc.dataset.on==='1')playV(v)});sc.style.height=''}
 else{vids.forEach((v,i)=>{v.style.cssText='position:absolute;inset:0;opacity:'+(i===Math.max(0,cur)?1:0)+';transition:opacity .6s';scF.insertBefore(v,capEl);if(i!==Math.max(0,cur))v.pause()});scSize()}}
function scUpdate(){if(gridMode)return;const r=sc.getBoundingClientRect(),tot=r.height-scStick.clientHeight;if(tot<=0)return;
 const p=clamp((76-r.top)/tot),n=CLIPS.length,f=p*n,i=Math.min(n-1,Math.floor(f)),k=f-i;
 if(i!==cur){cur=i;vids.forEach((v,j)=>{v.style.opacity=j===i?1:0;if(j===i)playV(v);else v.pause()});capEl.textContent=CLIPS[i][1]}
 if(vids[i].paused&&sc.dataset.on==='1')playV(vids[i]);
 dotB.forEach((b,j)=>b.style.transform=`scaleX(${j<i?1:j===i?k:0})`)}
function scSize(){if(gridMode)return;sc.style.height=(scStick.clientHeight+CLIPS.length*window.innerHeight*.45)+'px'}
scLayout();scSize();addEventListener('resize',()=>{scLayout();scSize()});capEl.textContent=CLIPS[0][1];
new IntersectionObserver(es=>es.forEach(e=>{sc.dataset.on=e.isIntersecting?'1':'0';if(e.isIntersecting){if(gridMode)vids.forEach(playV);else playV(vids[Math.max(0,cur)])}else vids.forEach(v=>v.pause())}),{threshold:.05}).observe(sc);
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)scGrid.classList.add('in')}),{threshold:.2}).observe(scGrid);

/* ===== SOBRE: o retrato se revela com a rolagem (funciona no toque) ===== */
const lens=$('#lens');let lensRaf=false;
function lensUpdate(){lensRaf=false;const r=lens.getBoundingClientRect(),H=innerHeight;const p=RM?1:clamp((H*.88-r.top)/(H*.55));lens.style.setProperty('--p',p.toFixed(3))}
addEventListener('scroll',()=>{if(!lensRaf){lensRaf=true;requestAnimationFrame(lensUpdate)}},{passive:true});lensUpdate();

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

/* ===== DESKTOP: parallax, faixa que reage à rolagem, brilho do cursor ===== */
if(!RM){
 const sx=$$('[data-sx]'),mqs=$$('.mq-t');let lastY=scrollY,vel=0,raf=0;
 function fx(){raf=0;if(!DK())return;const y=scrollY;vel+=(Math.min(Math.abs(y-lastY),80)*Math.sign(y-lastY)-vel)*.15;lastY=y;
  sx.forEach(e=>{const r=e.parentElement.getBoundingClientRect();e.style.transform=`translate3d(${(r.top*parseFloat(e.dataset.sx)).toFixed(1)}px,0,0)`});
  mqs.forEach(m=>{m.parentElement.style.transform=`skewY(${(vel*-.035).toFixed(2)}deg)`});
  if(Math.abs(vel)>.2)raf=requestAnimationFrame(fx)}
 addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(fx)},{passive:true});
 const lk=$('#links'),gl=document.createElement('i');gl.id='glow';gl.setAttribute('aria-hidden','true');document.body.appendChild(gl);
 let gx=innerWidth/2,gy=innerHeight/2,tx=gx,ty=gy,gr=0;
 function gl_(){gx+=(tx-gx)*.12;gy+=(ty-gy)*.12;gl.style.transform=`translate3d(${gx}px,${gy}px,0)`;gr=(Math.abs(tx-gx)+Math.abs(ty-gy)>.5)?requestAnimationFrame(gl_):0}
 addEventListener('pointermove',e=>{if(e.pointerType==='touch'||!DK())return;tx=e.clientX;ty=e.clientY;if(!gr)gr=requestAnimationFrame(gl_)},{passive:true});
}

/* ===== DESKTOP: o menu nasce junto do CRO e sobe para o topo quando a rolagem começa ===== */
const ltop=$('.hero .l-top'),nmL=$('.l-name .lt');
const pageXY=el=>{let x=0,y=0;while(el){x+=el.offsetLeft;y+=el.offsetTop;el=el.offsetParent}return[x,y]};
function menuPos(){
 if(!DK()){menu.style.width='';menu.style.removeProperty('--tx');menu.style.removeProperty('--ty');return}
 const w=Math.max(nmL.offsetWidth,500);menu.style.width=w+'px';
 if(scrollY<24){const[x,y]=pageXY(ltop);menu.style.setProperty('--tx',x+'px');menu.style.setProperty('--ty',(y-scrollY)+'px');menu.classList.add('dock')}
 else{menu.style.setProperty('--tx',((document.documentElement.clientWidth-w)/2)+'px');menu.style.setProperty('--ty','18px');menu.classList.remove('dock')}
}
addEventListener('scroll',menuPos,{passive:true});addEventListener('resize',menuPos);addEventListener('load',menuPos);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(menuPos);menuPos();
onScroll();
})();
