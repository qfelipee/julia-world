const $=id=>document.getElementById(id),W=960,H=540,G=440,BOSS=[3,6,7,11],BN={3:'Escorpião Real',6:'Dragão do Vulcão',7:'Bruxa da Tempestade',11:'Imperatriz da Galáxia'};
const cv=$('c');let ctx=cv.getContext('2d');
const mul=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hs=n=>{n=Math.sin(n*127.1+311.7)*43758.5453;return n-Math.floor(n)};
const hit=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const lgv=(a,b,c,d)=>{const g=ctx.createLinearGradient(0,a,0,b);g.addColorStop(0,c);g.addColorStop(1,d);return g};
const rg=(x,y,r0,r1,c0,c1)=>{const g=ctx.createRadialGradient(x,y,r0,x,y,r1);g.addColorStop(0,c0);g.addColorStop(1,c1);return g};
const circ=(x,y,r,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()};
const glow=(x,y,r,c,a)=>{ctx.fillStyle=rg(x,y,0,r,`rgba(${c},${a||.7})`,`rgba(${c},0)`);ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()};
const heart=(cx,cy,s,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(cx,cy+s*.9);ctx.bezierCurveTo(cx-s*1.2,cy+s*.1,cx-s*.8,cy-s*.8,cx,cy-s*.3);ctx.bezierCurveTo(cx+s*.8,cy-s*.8,cx+s*1.2,cy+s*.1,cx,cy+s*.9);ctx.fill()};
const star=(cx,cy,r,col)=>{ctx.fillStyle=col;ctx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;ctx.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}ctx.closePath();ctx.fill()};
function txt(s,x,y,sz,c,al,sk){ctx.font='600 '+sz+'px Fredoka,"Trebuchet MS",sans-serif';ctx.textAlign=al||'center';if(sk){ctx.lineWidth=sk;ctx.strokeStyle='rgba(60,0,40,.6)';ctx.lineJoin='round';ctx.strokeText(s,x,y)}ctx.fillStyle=c;ctx.fillText(s,x,y)}

/* ===== temas das fases ===== */
const TH=[
{n:'Campo das Flores',sky:['#3f9bf5','#9fd8ff','#fff0d0'],sun:[.78,.2,34,'#ffe9a0'],m:['#a9c6e4','#86add0','#5aa660'],ts:'#3b8a48',gr:['#6fcf52','#3f9a3a','#7a5436','#4a3220'],pl:['#9a7048','#74d05a'],fog:'#fff2d8',dec:'flower',par:'petal',pc:'#ffc4e2',en:'#b45fd8',bl:1,rays:1,cl:'rgba(255,255,255,',ab:['#2a1a2e','#07030a']},
{n:'Floresta Encantada',sky:['#1b5a58','#5cb398','#d6efb0'],sun:[.7,.12,26,'#ffffc8'],m:['#4f9a86','#35806c','#1f5f4a'],ts:'#134a3a',gr:['#48a84c','#277238','#4c3a2a','#241a12'],pl:['#6a4a30','#48a84c'],fog:'#c8eeb8',dec:'tree',par:'firefly',pc:'#fff59e',en:'#7a52da',bl:1,rays:1,cl:'rgba(220,255,230,',ab:['#102018','#030806']},
{n:'Praia Dourada',sky:['#2490ff','#8dd6ff','#fff0c8'],sun:[.2,.22,36,'#fff7cc'],m:['#b5d8ee','#8dc4e2','#e3cf92'],ts:'#4f9a76',gr:['#f2dc98','#dbbb68','#cba35c','#9a7438'],pl:['#b88a55','#ecd38c'],fog:'#fff4d8',dec:'palm',par:'sparkle',pc:'#ffffff',en:'#ff7a5a',bl:0,rays:1,sea:1,cl:'rgba(255,255,255,',ab:['#1a6fa8','#06304f']},
{n:'Deserto do Entardecer',sky:['#2d1d62','#d4505c','#ffc060'],sun:[.5,.5,60,'#fff0a0'],m:['#8a3f6c','#a8465c','#c46a56'],ts:'#7a3050',gr:['#e6a85c','#c98444','#a8643a','#6a3c22'],pl:['#8c5a3a','#e0a85c'],fog:'#ffb26e',dec:'cactus',par:'dust',pc:'#ffd9a0',en:'#d9622a',bl:0,cl:'rgba(255,160,140,',ab:['#4a2418','#120604']},
{n:'Caverna de Cristal',sky:['#0c0620','#241548','#3e2b78'],st:1,m:['#2c1f58','#38276a','#4b3896'],ts:'#5a45b0',gr:['#7a68b8','#4e4286','#34295a','#160f2a'],pl:['#3c3070','#8a78d8'],fog:'#5a3fa0',dec:'crystal',par:'sparkle',pc:'#d8c0ff',en:'#3fd6c6',bl:0,tint:'rgba(20,0,60,.16)',ab:['#1a1040','#05020f']},
{n:'Montanha Nevada',sky:['#7aa2dc','#c2daf4','#f2f8ff'],sun:[.8,.18,28,'#ffffff'],m:['#e8f1fc','#c6d9ef','#92b2d2'],ts:'#587aa2',gr:['#ffffff','#dbe8f6','#8c9eb6','#566680'],pl:['#7a8ca8','#ffffff'],fog:'#e8f3ff',dec:'pine',par:'snow',pc:'#ffffff',en:'#4f9ad8',bl:0,rays:1,cl:'rgba(255,255,255,',ab:['#6a7e9a','#1c2638']},
{n:'Vulcão de Fogo',sky:['#12050a','#701a0e','#ff7a2a'],st:1,m:['#4a1a14','#3c1410','#2a0c0a'],ts:'#1e0808',gr:['#6a4640','#3e2824','#3a2420','#160a08'],pl:['#4e2c26','#ff8a30'],fog:'#ff6a20',dec:'rock',par:'ember',pc:'#ffa040',en:'#ff4a2c',bl:0,tint:'rgba(255,60,0,.07)',cl:'rgba(70,30,30,',ab:['#ff7a1a','#8a1800']},
{n:'Reino das Nuvens',sky:['#ff86bc','#ffc6a4','#fff0c4'],sun:[.3,.3,40,'#fffbe0'],m:['#ffd2e8','#f8b8da','#ec9ccc'],ts:'#e08cb8',gr:['#ffffff','#ffdcee','#f6bcdc','#e496c4'],pl:['#f6bcdc','#ffffff'],fog:'#fff0f6',dec:'puff',par:'petal',pc:'#ffffff',en:'#9a58e0',bl:0,rays:1,cl:'rgba(255,255,255,',ab:['#ff9ec8','#ffd2e6']},
{n:'Pântano Místico',sky:['#1a2a3a','#3f6a5a','#a8c880'],sun:[.25,.2,24,'#e8ffb0'],m:['#3a5a56','#2c4a46','#1c3430'],ts:'#14302a',gr:['#5a9a5a','#2e6a3e','#3e3226','#1e1810'],pl:['#5a4630','#5a9a5a'],fog:'#a8d8a0',dec:'tree',par:'firefly',pc:'#d8ff90',en:'#8a5ad8',bl:1,rays:1,cl:'rgba(200,240,200,',ab:['#1a3028','#050a08']},
{n:'Cidade de Doces',sky:['#ff9ad0','#ffd0e8','#fff6c8'],sun:[.7,.22,34,'#fffbe0'],m:['#ffc0e0','#ffa8d0','#ff90c0'],ts:'#ff7ab8',gr:['#fff0f8','#ffb0d8','#c98a5a','#8a5a3a'],pl:['#c98a5a','#ff8ac0'],fog:'#fff0f8',dec:'candy',par:'petal',pc:'#ffffff',en:'#ff5a7a',bl:0,rays:1,cl:'rgba(255,255,255,',ab:['#6a3a2a','#1a0a06']},
{n:'Ruínas Antigas',sky:['#3a4a7a','#c8a070','#ffe0a0'],sun:[.4,.3,44,'#fff4c0'],m:['#b8a080','#9a8468','#7a6a52'],ts:'#5a4a38',gr:['#d8c08a','#b09a66','#8a7452','#4a3e2a'],pl:['#8a7452','#d8c08a'],fog:'#f0d8a8',dec:'ruin',par:'dust',pc:'#fff0c0',en:'#4ac8a0',bl:0,cl:'rgba(255,230,190,',ab:['#4a3e2a','#0a0804']},
{n:'Galáxia Estelar',sky:['#04021a','#1a0a48','#4a1a78'],st:1,sun:[.75,.3,38,'#d8b8ff'],m:['#2a1a58','#3a2278','#5a3a98'],ts:'#6a48b8',gr:['#8a78d8','#4e3f98','#2f2866','#0e0a28'],pl:['#3a2f78','#b8a0ff'],fog:'#6a48b8',dec:'crystal',par:'sparkle',pc:'#ffffff',en:'#ff6ad8',bl:0,tint:'rgba(40,0,80,.14)',ab:['#1a0a48','#02010c']}
];
const PR=[
{n:'Magia Rosa',d:'Cada bolinha de fogo dá mais energia à varinha.',sp:4.6,jv:13.5,orb:3,pal:{h0:'#4a3329',h1:'#150b09',d0:'#ff93c8',d1:'#ff4f9a',tr:'#fff0f8',sh:'#ff3d8f',cr:'#ffd23f',gm:'#ff3d8f',sk:'#d49b74',ey:'#35200f',x:0,jw:1}},
{n:'Cristal de Gelo',d:'A mais veloz: corre muito mais que as outras.',sp:5.4,jv:13.5,orb:2,pal:{h0:'#f6faff',h1:'#9ec2e8',d0:'#9bd8ff',d1:'#3d8fe0',tr:'#ffffff',sh:'#3d8fe0',cr:'#e6eef8',gm:'#4fc3ff',sk:'#ffe6d8',ey:'#2a5a8a',x:2}},
{n:'Alma da Floresta',d:'Pula mais alto e alcança plataformas difíceis.',sp:4.6,jv:15.2,orb:2,pal:{h0:'#d0602e',h1:'#7a2a14',d0:'#7ee08a',d1:'#2f9e5a',tr:'#f2ffe8',sh:'#2f9e5a',cr:'#e8c860',gm:'#ff6a8a',sk:'#eebb98',ey:'#2a4a22',x:1}}
];

/* ===== estado ===== */
let st='title',t=0,cam=0,cur=0,L,th,P,score=0,coins=0,lives=3,inv=0,shake=0,combo=0,ct=0,buf=0,coy=0,dj=0,sel=0,pname='Julia',unlocked=1,best=0,mute=false,msg='',mt=0,curMenu=-1,cloudSp=null;
let parts=[],pops=[],shots=[],bp=[],rate=[0,0,0,0,0,0,0,0],wallet=0,own=[],eq={dr:0,hr:0,cr:0,ac:0,fx:0,pt:0,sp:0,wd:0,rs:0},S={},AU={},vol={m:1,s:1},tutDone=0,bestA=0;
const K={l:0,r:0,j:0,a:0,jp:0,u:0,d:0,sp:0};
const EX={},EXTRA_MODES=[]; /* modos novos entram aqui (veja extras.js) */

/* ===== áudio ===== */
let AC,MB,SB,MG,NB;
function ia(){if(AC){if(AC.state==='suspended')AC.resume();return}
 try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
 const cp=AC.createDynamicsCompressor();MG=AC.createGain();MG.gain.value=mute?0:.9;MG.connect(cp);cp.connect(AC.destination);
 const rv=AC.createConvolver(),n=AC.sampleRate*2.4|0,b=AC.createBuffer(2,n,AC.sampleRate);
 for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.8)}
 rv.buffer=b;const rgn=AC.createGain();rgn.gain.value=.5;rv.connect(rgn);rgn.connect(MG);
 MB=AC.createGain();MB.gain.value=.55*vol.m;MB.connect(MG);MB.connect(rv);
 SB=AC.createGain();SB.gain.value=.55*vol.s;SB.connect(MG);
 const nb=AC.createBuffer(1,AC.sampleRate,AC.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;NB=nb;
 setInterval(sched,40)}
function tn(f,t0,d,ty,v,dst,a,f1){const o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,t0);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t0+d);g.gain.setValueAtTime(.0001,t0);g.gain.linearRampToValueAtTime(v,t0+(a||.01));g.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(g);g.connect(dst||MB);o.start(t0);o.stop(t0+d+.05)}
function nz(t0,d,v,hp){const s=AC.createBufferSource(),g=AC.createGain(),f=AC.createBiquadFilter();s.buffer=NB;f.type='highpass';f.frequency.value=hp;g.gain.setValueAtTime(v,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+d);s.connect(f);f.connect(g);g.connect(MB);s.start(t0);s.stop(t0+d+.02)}
const mf=m=>440*Math.pow(2,(m-69)/12);
function sfx(k){if(!AC||mute)return;const n=AC.currentTime,S=SB;
 const f={jump:()=>tn(320,n,.16,'sine',.25,S,.005,640),dj:()=>tn(480,n,.16,'sine',.22,S,.005,980),
 star:()=>{tn(988,n,.1,'triangle',.22,S);tn(1319,n+.07,.18,'triangle',.22,S)},
 orb:()=>[523,659,784,1047].forEach((q,i)=>tn(q,n+i*.05,.2,'triangle',.2,S)),
 fire:()=>{tn(900,n,.22,'sawtooth',.12,S,.005,180);tn(1400,n,.12,'square',.04,S,.005,400)},
 empty:()=>tn(140,n,.12,'square',.1,S,.005,90),stomp:()=>tn(420,n,.16,'sine',.3,S,.005,110),
 hit:()=>tn(220,n,.35,'sawtooth',.2,S,.005,50),heart:()=>[659,784,988].forEach((q,i)=>tn(q,n+i*.07,.25,'sine',.25,S)),
 spring:()=>tn(300,n,.3,'sine',.25,S,.005,1000),cp:()=>[523,784].forEach((q,i)=>tn(q,n+i*.1,.25,'triangle',.22,S)),
 boom:()=>tn(160,n,.5,'sawtooth',.22,S,.005,40),
 win:()=>[523,659,784,1047,1319,1568].forEach((q,i)=>tn(q,n+i*.11,.4,'triangle',.22,S)),
 over:()=>[392,330,262,196].forEach((q,i)=>tn(q,n+i*.2,.45,'triangle',.22,S))}[k];if(f)f()}
const SC={M:[0,2,4,5,7,9,11],m:[0,2,3,5,7,8,10],p:[0,1,3,5,7,8,10],D:[0,2,3,5,7,9,10],L:[0,2,4,6,7,9,11]};
const MU=[{r:48,s:'M',bpm:112,pr:[0,4,5,3],ld:'triangle'},{r:50,s:'m',bpm:96,pr:[0,5,2,6],ld:'sine'},{r:55,s:'M',bpm:122,pr:[0,3,4,0],ld:'triangle'},{r:52,s:'p',bpm:104,pr:[0,1,0,6],ld:'triangle'},{r:53,s:'m',bpm:88,pr:[0,3,5,4],ld:'sine'},{r:57,s:'m',bpm:98,pr:[0,5,3,4],ld:'triangle'},{r:45,s:'p',bpm:138,pr:[0,1,0,5],ld:'sawtooth'},{r:53,s:'M',bpm:116,pr:[0,4,5,3],ld:'triangle'},{r:48,s:'M',bpm:84,pr:[0,5,3,4],ld:'sine',menu:1},
{r:46,s:'m',bpm:90,pr:[0,5,3,6],ld:'sine'},{r:55,s:'M',bpm:128,pr:[0,4,5,3],ld:'triangle'},{r:50,s:'p',bpm:100,pr:[0,3,0,1],ld:'triangle'},{r:52,s:'m',bpm:108,pr:[0,2,5,4],ld:'sine'},
{r:55,s:'L',bpm:72,pr:[0,4,5,3],ld:'sine',menu:1},{r:45,s:'m',bpm:132,pr:[0,5,6,4],ld:'sawtooth'},{r:50,s:'D',bpm:120,pr:[0,3,4,0],ld:'triangle'},{r:57,s:'L',bpm:80,pr:[0,5,3,4],ld:'sine',menu:1}];
let mus=-1,mel=[],nt=0,stp=0;
const dg=(m,d)=>Math.floor(d/7)*12+SC[m.s][((d%7)+7)%7];
function setMus(i){wantMus=i;if(i>=0&&musPick!=='auto')i=musPick;if(i===mus)return;mus=i;stp=0;nt=0;if(i<0)return;const m=MU[i],r=mul(i*31+5);mel=[];let c=7;
 for(let b=0;b<8;b++){const ch=m.pr[b%m.pr.length];for(let s=0;s<8;s++){let n=null;
  if(s%4===0||r()<(s%2?.25:.6)){let cand;if(s%4===0){const cs=[ch,ch+2,ch+4,ch+7];cand=cs[Math.floor(r()*4)]}else cand=c+[-2,-1,1,2][Math.floor(r()*4)];c=Math.max(ch,Math.min(ch+11,cand));n=c}
  mel.push(n)}}}
function sched(){if(!AC||mus<0||mute)return;const m=MU[mus],sd=60/m.bpm/2;
 if(nt===0||nt<AC.currentTime-.5)nt=AC.currentTime+.08;
 while(nt<AC.currentTime+.2){const s=stp%64,bar=s>>3,pos=s&7,ch=m.pr[bar%m.pr.length],rt=m.r;
  if(pos===0)[0,2,4].forEach(k=>tn(mf(rt+12+dg(m,ch+k)),nt,sd*8,'sine',.06,MB,.4));
  if(pos===0||pos===4)tn(mf(rt-12+dg(m,ch)),nt,sd*3.5,'triangle',.3,MB,.01);
  if(pos===6&&!m.menu)tn(mf(rt-12+dg(m,ch)+7),nt,sd*1.5,'triangle',.16,MB);
  tn(mf(rt+12+dg(m,ch+[0,2,4,2][pos&3]+(pos>3?7:0))),nt,sd*1.2,'triangle',.05,MB,.005);
  const mn=mel[s];if(mn!==null&&mn!==undefined){const f=mf(rt+12+dg(m,mn));tn(f,nt,sd*1.8,m.ld,m.ld==='sawtooth'?.05:.11,MB,.02);tn(f*1.004,nt,sd*1.8,'sine',.05,MB,.02)}
  if(!m.menu){if(pos===0||pos===4)tn(110,nt,.18,'sine',.35,MB,.002,45);if(pos&1)nz(nt,.04,.05,7000);if(pos===2||pos===6)nz(nt,.1,.07,1800)}
  nt+=sd;stp++}}
function setM(){mute=!mute;if(MG)MG.gain.value=mute?0:.9;$('b-m').textContent=mute?'🔇':'🔊'}

/* ===== geração de fases ===== */
function build(i,flat){
 const r=mul(i*911+7),B=BOSS.includes(i),len=4200+i*300;
 const Lv={i,len,solids:[],g:[],en:[],st:[],orb:[],hp:[],shd:[],sp:[],spr:[],cp:[],sc:[],mv:[],boss:null,sx:60,sy:G};
 const add=(x0,x1,top)=>{const s={x:x0,y:top,w:x1-x0,h:700,g:1};Lv.g.push(s);Lv.solids.push(s);return s};
 const scen=s=>{for(let q=s.x+50;q<s.x+s.w-30;q+=55+r()*95)Lv.sc.push({x:q,y:s.y,v:Math.floor(r()*9),s:.8+r()*.5})};
 if(flat){scen(add(0,len+500,G));return Lv}
 let x=0,k=0;
 while(x<len-1000){
  const w=k?Math.floor(420+r()*380):720,top=k&&r()<.28?G-40:G,s=add(x,x+w,top),ex=s.x,ew=s.w;scen(s);
  if(k){const n=r()<.45+i*.05?2:1;for(let j=0;j<n;j++)Lv.en.push({k:'w',x:ex+90+(ew-260)*(j+.5)/n,y:top-28,w:34,h:28,min:ex+24,max:ex+ew-24,d:r()<.5?1:-1,v:.9+r()*.5+i*.06,hp:1})}
  if(i>0&&k&&r()<.5)Lv.en.push({k:'f',x:ex+ew/2,y:top-150,y0:top-150-r()*30,w:34,h:26,min:ex+40,max:ex+ew-40,d:1,v:1.1,hp:1,ph:r()*6});
  if(k>1&&ew>520&&r()<.35+i*.04){const sx=ex+ew*.45+(r()-.5)*120;Lv.sp.push({x:sx,y:top-22,w:52,h:22});for(let j=-1;j<=1;j++)Lv.st.push({x:sx+26+j*36,y:top-(j?80:104),got:0})}
  const rx=ex+60+r()*(ew-300);for(let j=0;j<4;j++)Lv.st.push({x:rx+j*34,y:top-36,got:0});
  if(r()<.75){const px=ex+70+r()*(ew-260),pw=90+r()*50,py=top-100-r()*50;Lv.solids.push({x:px,y:py,w:pw,h:20});for(let j=0;j<3;j++)Lv.st.push({x:px+pw/2-34+j*34,y:py-34,got:0});
   const q=r(),it={x:px+pw/2,y:py-70,got:0};if(q<.26)Lv.hp.push(it);else if(q<.42)Lv.shd.push(it);else Lv.orb.push(it)}
  Lv.orb.push({x:ex+ew*(.3+r()*.4),y:top-40-r()*50,got:0});
  if(k%3===2)Lv.cp.push({x:ex+40,y:top,on:0});
  x+=w;
  const gap=Math.floor(90+r()*(40+Math.min(i,8)*5));
  if(gap>125&&i>0){const m={x:x+4,y:top,w:80,h:18,min:x+4,max:x+gap-84,d:1,v:1.1,mv:1};Lv.solids.push(m);Lv.mv.push(m)}
  else if(gap>135&&r()<.4)Lv.spr.push({x:x-60,y:top-14,w:34,h:14,cd:0});
  x+=gap;k++}
 const a=add(x,len+500,G);scen(a);Lv.cp.push({x:x+40,y:G,on:0});
 for(let j=0;j<4;j++)Lv.orb.push({x:x+160+j*170,y:G-70,got:0});
 Lv.hp.push({x:x+300,y:G-70,got:0});
 if(B){const bs=[14,20,28,40][BOSS.indexOf(i)];Lv.boss={k:'b',x:len-450,y:G-100,w:110,h:100,min:len-860,max:len-200,d:-1,v:1.2,hp:bs,max:bs,vy:0,tt:0,act:0,ig:0};Lv.en.push(Lv.boss)}
 else{for(let j=0;j<5;j++)Lv.st.push({x:len-700+j*40,y:G-40,got:0})}
 return Lv}
function mkCloud(){if(!th.cl){cloudSp=null;return}const c=document.createElement('canvas');c.width=260;c.height=104;const x=c.getContext('2d');
 for(let i=0;i<14;i++){const px=30+hs(i+L.i)*200,py=40+hs(i*3+1)*28,r=18+hs(i*7)*26,g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,th.cl+'.9)');g.addColorStop(1,th.cl+'0)');x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,7);x.fill()}cloudSp=c}

/* ===== princesa ===== */
function shade(c,a){if(typeof c!=='string'||c[0]!=='#')return c;let h=c.slice(1);if(h.length===3)h=h.split('').map(x=>x+x).join('');const n=parseInt(h,16),r=n>>16,g=(n>>8)&255,b=n&255,m=a>0?255:0,k=Math.abs(a),q=v=>Math.round(v+(m-v)*k);return '#'+((1<<24)+(q(r)<<16)+(q(g)<<8)+q(b)).toString(16).slice(1)}
function dEye(ex,ey,rx,ry,col,closed,sleep){
 if(closed){ctx.strokeStyle='#2a1420';ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(ex-rx-.2,ey+.2);ctx.quadraticCurveTo(ex,ey+ry*(sleep?.9:.5),ex+rx+.3,ey+.1);ctx.stroke();ctx.lineWidth=.6;for(let i=0;i<3;i++){const x=ex+rx*(.2+i*.4);ctx.beginPath();ctx.moveTo(x,ey+ry*.4);ctx.lineTo(x+.6,ey+ry*.4+1.2);ctx.stroke()}return}
 ctx.fillStyle=lgv(ey-ry,ey+ry,'#e6dfec','#ffffff');ctx.beginPath();ctx.ellipse(ex,ey,rx,ry,0,0,7);ctx.fill();
 const ir=Math.min(rx,ry)*.8,ix=ex+rx*.12,iy=ey+ry*.08;
 ctx.fillStyle=rg(ix,iy+ir*.25,ir*.1,ir,shade(col,.55),shade(col,-.5));ctx.beginPath();ctx.arc(ix,iy,ir,0,7);ctx.fill();
 ctx.strokeStyle=shade(col,-.65);ctx.lineWidth=.35;ctx.beginPath();ctx.arc(ix,iy,ir,0,7);ctx.stroke();
 circ(ix,iy,ir*.42,'#120a14');circ(ix-ir*.34,iy-ir*.42,ir*.34,'rgba(255,255,255,.95)');circ(ix+ir*.38,iy+ir*.42,ir*.16,'rgba(255,255,255,.7)');
 ctx.strokeStyle='#1a0e18';ctx.lineWidth=.85;ctx.beginPath();ctx.moveTo(ex-rx-.3,ey+.3);ctx.quadraticCurveTo(ex-rx*.2,ey-ry*1.12,ex+rx+.2,ey-ry*.15);ctx.stroke();
 ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(ex+rx+.2,ey-ry*.15);ctx.lineTo(ex+rx+1.5,ey-ry*.55);ctx.stroke();
 ctx.lineWidth=.5;for(let i=0;i<2;i++){const a=ex+rx*(.35+i*.5);ctx.beginPath();ctx.moveTo(a,ey-ry*(.95-i*.12));ctx.lineTo(a+.3+i*.4,ey-ry*(1.5-i*.1));ctx.stroke()}
 }
function drawPrincess(pal,f,o){
 const ph=o.ph||0,run=o.run||0,air=o.air||0,atk=o.atk||0,vy=o.vy||0,hx=(o.hx||0)*f+Math.sin(t*.05)*1.2,hy=o.hy||0,bob=run?Math.abs(Math.sin(ph))*1.8:Math.sin(t*.06)*.5;
 const sk=pal.sk,skL=shade(sk,.4),skD=shade(sk,-.16),skDD=shade(sk,-.34),hl=shade(pal.h0,.34),hdk=shade(pal.h1,-.25);
 ctx.save();
 if(!air){ctx.save();ctx.scale(1,.26);ctx.fillStyle=rg(0,0,1,17,'rgba(30,10,30,.42)','rgba(30,10,30,0)');ctx.beginPath();ctx.arc(0,0,17,0,7);ctx.fill();ctx.restore()}
 ctx.scale(f*(o.sx||1),o.sy||1);ctx.translate(0,-bob);ctx.lineCap='round';ctx.lineJoin='round';
 back(pal,run,air);
 const hair=lgv(-56,-4,pal.h0,pal.h1);
 ctx.fillStyle=hair;ctx.beginPath();ctx.moveTo(-12.8,-42);ctx.bezierCurveTo(-14.5,-58,14.5,-58,12.8,-42);ctx.lineTo(12.6+hx*.3,-24);ctx.bezierCurveTo(13.2+hx*.7,-17+hy*.2,11.6+hx,-10+hy,10+hx,-5+hy);ctx.quadraticCurveTo(hx*1.1,-1.5+hy,-10+hx,-5+hy);ctx.bezierCurveTo(-11.6+hx,-10+hy,-13.2+hx*.7,-17+hy*.2,-12.6+hx*.3,-24);ctx.closePath();ctx.fill();
 ctx.lineWidth=.6;for(let i=-3;i<=3;i++){ctx.strokeStyle=i%2?'rgba(255,255,255,.16)':'rgba(0,0,0,.16)';ctx.beginPath();ctx.moveTo(i*3.2,-50);ctx.quadraticCurveTo(i*3.3+hx*.3,-30,i*3+hx,-6+hy);ctx.stroke()}
 const leg=s=>{const a=ph+(s>0?0:Math.PI);let fx=s*2.6+Math.sin(a)*7*run,fy=-Math.max(0,Math.cos(a))*4*run;if(air){fx=s*2.6+(s>0?4:-3);fy=-(vy<0?10:6)-(s>0?2:0)}
  ctx.strokeStyle='#d9cfe6';ctx.lineWidth=4.8;ctx.beginPath();ctx.moveTo(s*2.6,-14);ctx.lineTo(fx,fy-3.2);ctx.stroke();
  ctx.strokeStyle=lgv(-14,fy,'#ffffff','#f3ecfa');ctx.lineWidth=3.5;ctx.beginPath();ctx.moveTo(s*2.6-.3,-14);ctx.lineTo(fx-.3,fy-3.2);ctx.stroke();
  ctx.fillStyle=rg(fx+.5,fy-3,.5,6,shade(pal.sh,.4),shade(pal.sh,-.25));ctx.beginPath();ctx.ellipse(fx+1,fy-1.6,6,3.2,0,0,7);ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(fx-1.5,fy-3);ctx.quadraticCurveTo(fx+1.5,fy-4.8,fx+4,fy-3.2);ctx.stroke();
  circ(fx+1.5,fy-4.1,.8,'#ffd23f');ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.ellipse(fx+3,fy-2.4,1.8,.8,-.2,0,7);ctx.fill()};
 const arm=(s,fr)=>{const aa=Math.sin(ph+(s>0?Math.PI:0))*5*run;let ax=s*5+(air?s*6:aa),ay=air?(vy<0?-37:-27):-20;if(fr&&atk>0){ax=15;ay=-33}
  ctx.strokeStyle=skD;ctx.lineWidth=3.7;ctx.beginPath();ctx.moveTo(s*5,-31);ctx.lineTo(ax,ay);ctx.stroke();ctx.strokeStyle=sk;ctx.lineWidth=2.7;ctx.beginPath();ctx.moveTo(s*5-.3,-31.2);ctx.lineTo(ax-.2,ay-.2);ctx.stroke();
  ctx.fillStyle=rg(ax-.6,ay-.8,.3,3.2,'#ffffff','#d6c9e6');ctx.beginPath();ctx.arc(ax,ay,2.7,0,7);ctx.fill();ctx.fillStyle='rgba(120,100,150,.3)';ctx.fillRect(ax-2.2,ay+1.2,4.4,.6);
  ctx.fillStyle=rg(s*5-1,-32.6,.5,5,shade(pal.d0,.35),pal.d1);ctx.beginPath();ctx.arc(s*5,-31.6,4.5,0,7);ctx.fill();circ(s*5-1.2,-33,1,'rgba(255,255,255,.55)');return[ax,ay]};
 arm(-1,0);leg(-1);leg(1);
 const sw=Math.sin(ph+1)*2*run+hx*.35,hem=(dy,k)=>{const a=[];for(let i=0;i<=7;i++)a.push([(14.5+k)-i*((29+2*k)/7)+sw,-12+dy+Math.sin(i*1.6+t*.12+ph)*(1+run*1.2)-(air?2:0)]);return a};
 const sk1=(pts,fill,shine)=>{ctx.beginPath();ctx.moveTo(-4.8,-25);ctx.lineTo(4.8,-25);ctx.quadraticCurveTo(10.5+sw*.3,-20,pts[0][0],pts[0][1]);pts.forEach(p=>ctx.lineTo(p[0],p[1]));ctx.quadraticCurveTo(-10.5+sw*.3,-20,-4.8,-25);ctx.closePath();ctx.fillStyle=fill;ctx.fill();
  if(shine){ctx.fillStyle=rg(-4,-19,1,17,'rgba(255,255,255,.34)','rgba(255,255,255,0)');ctx.fill();ctx.fillStyle=lgv(-16,-4,'rgba(0,0,0,0)','rgba(60,0,40,.22)');ctx.fill();ctx.fillStyle=rg(7,-14,1,12,'rgba(0,0,0,.14)','rgba(0,0,0,0)');ctx.fill()}};
 sk1(hem(3.2,2.8),shade(pal.tr,-.04));
 ctx.strokeStyle='rgba(0,0,0,.08)';ctx.lineWidth=.8;{const u=hem(3.2,2.8);for(let i=1;i<7;i++){ctx.beginPath();ctx.moveTo(u[i][0]*.3,-24);ctx.lineTo(u[i][0],u[i][1]);ctx.stroke()}}
 sk1(hem(0,0),lgv(-27,-9,shade(pal.d0,.12),pal.d1),1);
 {const p=hem(0,0);ctx.lineWidth=.7;for(let i=1;i<7;i++){ctx.strokeStyle='rgba(60,0,40,.16)';ctx.beginPath();ctx.moveTo(p[i][0]*.32,-24.2);ctx.quadraticCurveTo(p[i][0]*.7,-17,p[i][0],p[i][1]);ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.2)';ctx.beginPath();ctx.moveTo(p[i][0]*.32+.9,-24.2);ctx.quadraticCurveTo(p[i][0]*.7+.9,-17,p[i][0]+.9,p[i][1]);ctx.stroke()}
  ctx.strokeStyle='#fff';ctx.lineWidth=1.9;ctx.beginPath();p.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.stroke();ctx.fillStyle='rgba(255,255,255,.9)';p.forEach((q,i)=>{if(i&&i<7)circ(q[0]+(p[i-1][0]-q[0])/2,q[1]+(p[i-1][1]-q[1])/2+1.4,.9,'rgba(255,255,255,.9)')})}
 [[-6,-17],[2,-19],[8,-15],[-1,-13.5],[-8,-12]].forEach(d=>{circ(d[0]+sw*.4,d[1],1.05,'rgba(255,255,255,.85)');circ(d[0]+sw*.4,d[1],.4,'#fff')});
 ctx.fillStyle=lgv(-35,-24,shade(pal.d0,.28),pal.d1);ctx.beginPath();ctx.moveTo(-6,-34.5);ctx.quadraticCurveTo(0,-32.5,6,-34.5);ctx.lineTo(5,-24.4);ctx.lineTo(-5,-24.4);ctx.closePath();ctx.fill();
 ctx.fillStyle='rgba(255,255,255,.22)';ctx.beginPath();ctx.ellipse(-2,-30,1.8,4.2,0,0,7);ctx.fill();ctx.fillStyle='rgba(60,0,40,.14)';ctx.beginPath();ctx.ellipse(4.2,-29,1.4,4.4,0,0,7);ctx.fill();
 for(let i=-4;i<=4;i++)circ(i*1.28,-34.2+Math.abs(i)*.11+(i%2?.35:0),.75,pal.tr);
 ctx.fillStyle=pal.sh;ctx.fillRect(-5.2,-27.2,10.4,2.6);ctx.fillStyle='rgba(255,255,255,.35)';ctx.fillRect(-5.2,-27.2,10.4,.7);
 ctx.fillStyle=rg(-4.8,-26,.5,4,shade(pal.sh,.4),pal.sh);ctx.beginPath();ctx.ellipse(-5.6,-25.8,3.3,2.2,-.4,0,7);ctx.ellipse(-8.2,-24.2,2.5,1.7,.6,0,7);ctx.fill();circ(-4.6,-25.8,.9,'#ffd23f');
 const hd=arm(1,1);
 ctx.save();ctx.translate(hd[0],hd[1]);ctx.rotate(atk>0?-.75:-1.05);ctx.strokeStyle=shade(p_wd(pal),-.3);ctx.lineWidth=2.8;ctx.beginPath();ctx.moveTo(-3,0);ctx.lineTo(15,0);ctx.stroke();ctx.strokeStyle=p_wd(pal);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-3,-.2);ctx.lineTo(15,-.2);ctx.stroke();
 glow(16,0,9+atk*8+(o.wp||0)*4,o.wc||'255,240,150',.9);star(16,0,5.4,'#fff3b0');star(16,0,2.6,'#fff');ctx.restore();
 ctx.fillStyle=lgv(-36,-29,skD,sk);ctx.fillRect(-2.2,-35.5,5.4,6.5);ctx.fillStyle='rgba(120,50,50,.16)';ctx.beginPath();ctx.ellipse(1.2,-30.8,4,1.5,0,0,7);ctx.fill();
 const fc=[1.2,-41.4];ctx.fillStyle=rg(-2,-46,1.5,15,skL,sk);ctx.beginPath();ctx.ellipse(fc[0],fc[1],10.6,11.3,0,0,7);ctx.fill();
 ctx.strokeStyle=skD;ctx.lineWidth=.45;ctx.beginPath();ctx.ellipse(fc[0],fc[1],10.6,11.3,0,.35,2.75);ctx.stroke();
 ctx.fillStyle=rg(2.4,-33.6,.5,5,'rgba(255,120,150,.38)','rgba(255,120,150,0)');ctx.beginPath();ctx.arc(2.4,-34.2,5,0,7);ctx.fill();ctx.fillStyle=rg(9.4,-34.4,.5,4,'rgba(255,120,150,.32)','rgba(255,120,150,0)');ctx.beginPath();ctx.arc(9.4,-34.6,4,0,7);ctx.fill();
 const bl=o.sl||t%210<7;
 dEye(2,-38.6,2.9,3.5,pal.ey,bl,o.sl);dEye(8.7,-38.5,2.15,3.3,pal.ey,bl,o.sl);
 ctx.strokeStyle=shade(pal.h1,.05);ctx.lineWidth=pal.jw?1:.85;ctx.globalAlpha=pal.jw?.8:.85;ctx.beginPath();ctx.moveTo(-1.2,-43.4);ctx.quadraticCurveTo(2,-45,5,-43.8);ctx.moveTo(6.8,-43.6);ctx.quadraticCurveTo(8.8,-44.6,10.6,-43.2);ctx.stroke();ctx.globalAlpha=1;
 ctx.strokeStyle=skDD;ctx.globalAlpha=.55;ctx.lineWidth=.55;ctx.beginPath();ctx.moveTo(11,-36.2);ctx.quadraticCurveTo(12.2,-35.2,10.8,-34.6);ctx.stroke();ctx.globalAlpha=1;circ(10.6,-37,.55,'rgba(255,255,255,.5)');if(pal.jw){circ(10.2,-36,.62,'#f3d58a');circ(10,-36.2,.22,'#fff')}
 if(atk>0){ctx.fillStyle='#5a0f2c';ctx.beginPath();ctx.ellipse(7,-31.8,2.1,2.5,0,0,7);ctx.fill();ctx.fillStyle='#ff7a9a';ctx.beginPath();ctx.ellipse(7,-30.7,1.4,.9,0,0,7);ctx.fill()}
 else{const lw=o.sad?0:1;ctx.fillStyle=lgv(-33.4,-30.4,pal.jw?'#cf766a':'#e0507a',pal.jw?'#a64d48':'#c02a58');ctx.beginPath();
  if(o.sad){ctx.moveTo(3.8,-30.9);ctx.quadraticCurveTo(6.6,-33,9.4,-30.9);ctx.quadraticCurveTo(6.6,-31.9,3.8,-30.9)}
  else{ctx.moveTo(3.6,-32.4);ctx.quadraticCurveTo(5,-33.7,6.4,-32.9);ctx.quadraticCurveTo(7.8,-33.7,9.2,-32.4);ctx.quadraticCurveTo(6.4,-29.9,3.6,-32.4)}
  ctx.fill();ctx.strokeStyle='rgba(120,10,50,.7)';ctx.lineWidth=.4;ctx.beginPath();ctx.moveTo(3.7,-32.4);ctx.quadraticCurveTo(6.4,o.sad?-32.6:-31.9,9.1,-32.4);ctx.stroke();ctx.fillStyle='rgba(255,255,255,.65)';ctx.beginPath();ctx.ellipse(6.6,-31.4,1.1,.4,0,0,7);ctx.fill()}
 ctx.fillStyle=hair;ctx.beginPath();ctx.moveTo(-11.4,-40);ctx.bezierCurveTo(-12.8,-57,14,-58,12.2,-41);ctx.lineTo(11.7,-38.4);ctx.quadraticCurveTo(10,-42.5,5.5,-43.2);ctx.quadraticCurveTo(0,-44,-3.5,-41);ctx.quadraticCurveTo(-8,-39.5,-10.8,-37.2);ctx.closePath();ctx.fill();
 ctx.strokeStyle=hdk;ctx.lineWidth=.7;ctx.beginPath();ctx.moveTo(2.5,-54);ctx.quadraticCurveTo(3.5,-48,5.5,-43.2);ctx.stroke();
 ctx.lineWidth=.55;for(let i=0;i<7;i++){ctx.strokeStyle=i%2?'rgba(255,255,255,.2)':'rgba(0,0,0,.18)';ctx.beginPath();ctx.moveTo(-9+i*3.1,-53+Math.abs(i-3)*.9);ctx.quadraticCurveTo(-8+i*3.1,-47,-6.5+i*3,-41.5+Math.abs(i-3)*.2);ctx.stroke()}
 ctx.strokeStyle='rgba(255,255,255,.14)';ctx.lineWidth=3.6;ctx.beginPath();ctx.arc(.5,-44.5,10.2,3.7,4.95);ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.42)';ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(.5,-44.5,10.2,3.85,4.8);ctx.stroke();
 ctx.fillStyle=lgv(-42,-14,pal.h0,hdk);ctx.beginPath();ctx.moveTo(-11.4,-42);ctx.lineTo(-7.2,-38.5);ctx.lineTo(-7.4+hx*.6,-15+hy*.3);ctx.quadraticCurveTo(-9.5+hx*.7,-13+hy*.3,-11.6+hx*.7,-15+hy*.3);ctx.closePath();ctx.fill();
 ctx.beginPath();ctx.moveTo(12.3,-42);ctx.lineTo(10.6,-37.5);ctx.lineTo(10.4+hx*.5,-18+hy*.3);ctx.quadraticCurveTo(12+hx*.6,-16+hy*.3,13.6+hx*.6,-18+hy*.3);ctx.closePath();ctx.fill();
 if(pal.jw){ctx.strokeStyle='#e8bf5c';ctx.lineWidth=.85;ctx.beginPath();ctx.arc(-8.2+hx*.15,-31.2,2.7,0,7);ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=.3;ctx.beginPath();ctx.arc(-8.2+hx*.15,-31.2,2.7,3.6,4.6);ctx.stroke()}
 crown(pal);
 if(pal.x===1){circ(-8,-47,3,'#ff8ab0');circ(-8,-47,1.2,'#ffd23f')}else if(pal.x===2)star(-8,-47,3.6,'#bfe6ff');front(pal);
 ctx.restore()}

/* ===== inimigos ===== */
function drawEn(e){const cx=e.x+e.w/2,cb=e.y+e.h,fl=e.hf>0,lx=Math.max(-1,Math.min(1,(TG().x-e.x)/80))*1.6;ctx.save();ctx.translate(cx,cb);
 if(e.k==='w'){const b=Math.sin(t*.2+e.x*.1)*1.6,fp=Math.sin(t*.3+e.x)*3;
  ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(0,0,17,3.5,0,0,7);ctx.fill();
  ctx.fillStyle=th.en;ctx.beginPath();ctx.ellipse(-8+fp,-2,6,3.5,0,0,7);ctx.ellipse(8-fp,-2,6,3.5,0,0,7);ctx.fill();
  ctx.beginPath();ctx.moveTo(-17,-3);ctx.bezierCurveTo(-19,-32+b,19,-32+b,17,-3);ctx.closePath();ctx.fill();
  ctx.fillStyle=rg(-5,-24,1,22,'rgba(255,255,255,.5)','rgba(255,255,255,0)');ctx.fill();ctx.fillStyle=lgv(-14,0,'rgba(0,0,0,0)','rgba(0,0,0,.3)');ctx.fill();
  [-6.5,6.5].forEach(ex=>{circ(ex,-17,4.6,'#fff');circ(ex+lx,-16.5,2.4,'#1a0a22');circ(ex+lx+.8,-17.4,.8,'#fff')});
  ctx.strokeStyle='#2a0a30';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(-11,-24);ctx.lineTo(-3,-21);ctx.moveTo(11,-24);ctx.lineTo(3,-21);ctx.stroke();
  if(fl){ctx.fillStyle='rgba(255,255,255,.7)';ctx.beginPath();ctx.moveTo(-17,-3);ctx.bezierCurveTo(-19,-32,19,-32,17,-3);ctx.fill()}}
 else if(e.k==='f'){ctx.translate(0,-e.h/2);
  [-1,1].forEach(s=>{ctx.save();ctx.scale(s,1);ctx.rotate(Math.sin(t*.5+e.x)*.5);ctx.fillStyle='rgba(255,255,255,.75)';ctx.beginPath();ctx.ellipse(14,-8,13,6,.5,0,7);ctx.fill();ctx.restore()});
  circ(0,0,13,th.en);ctx.fillStyle=rg(-4,-5,1,14,'rgba(255,255,255,.5)','rgba(255,255,255,0)');ctx.beginPath();ctx.arc(0,0,13,0,7);ctx.fill();
  [-5,5].forEach(ex=>{circ(ex,-2,3.8,'#fff');circ(ex+lx*.7,-1.6,2,'#1a0a22')});
  ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(-3,6);ctx.lineTo(-1,10);ctx.lineTo(1,6);ctx.moveTo(1,6);ctx.lineTo(3,10);ctx.lineTo(5,6);ctx.fill();
  if(fl)circ(0,0,13,'rgba(255,255,255,.7)')}
 else{const i=L.i,bob=Math.sin(t*.1)*2;
  ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(0,0,62,6,0,0,7);ctx.fill();
  if(i===6){ctx.fillStyle='#7a1408';[-1,1].forEach(s=>{ctx.beginPath();ctx.moveTo(s*40,-70);ctx.lineTo(s*112,-122+Math.sin(t*.12)*14);ctx.lineTo(s*96,-60);ctx.lineTo(s*70,-55);ctx.closePath();ctx.fill()})}
  if(i===3){ctx.strokeStyle=th.en;ctx.lineWidth=14;ctx.beginPath();ctx.moveTo(-40,-20);ctx.bezierCurveTo(-95,-30,-100,-100,-60,-110+bob);ctx.stroke();circ(-56,-112+bob,10,'#ffd23f')}
  ctx.fillStyle=th.en;ctx.beginPath();ctx.moveTo(-55,0);ctx.bezierCurveTo(-64,-112+bob,64,-112+bob,55,0);ctx.closePath();ctx.fill();
  ctx.fillStyle=rg(-15,-70,2,70,'rgba(255,255,255,.4)','rgba(255,255,255,0)');ctx.fill();ctx.fillStyle=lgv(-40,0,'rgba(0,0,0,0)','rgba(0,0,0,.35)');ctx.fill();
  ctx.fillStyle='#ffe6b0';[-1,1].forEach(s=>{ctx.beginPath();ctx.moveTo(s*30,-84);ctx.lineTo(s*44,-112);ctx.lineTo(s*16,-92);ctx.fill()});
  if(i===7){ctx.fillStyle='#3a1068';ctx.beginPath();ctx.moveTo(-34,-88);ctx.lineTo(4,-152);ctx.lineTo(34,-88);ctx.closePath();ctx.fill();ctx.fillRect(-46,-92,92,8);star(4,-118,8,'#ffd23f')}
  if(i===11){ctx.strokeStyle='#ffd23f';ctx.lineWidth=5;ctx.beginPath();ctx.arc(0,-125,26,0,7);ctx.stroke();star(0,-150,10,'#fff')}
  [-20,20].forEach(ex=>{circ(ex,-60,11,'#fff');circ(ex+lx*2.4,-58,5.4,'#220a28');circ(ex+lx*2.4+1.6,-60,1.8,'#fff')});
  ctx.strokeStyle='#220a28';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-34,-76);ctx.lineTo(-10,-68);ctx.moveTo(34,-76);ctx.lineTo(10,-68);ctx.stroke();
  ctx.fillStyle='#3a0a28';ctx.beginPath();ctx.ellipse(0,-30,22,10+Math.sin(t*.15)*2,0,0,7);ctx.fill();ctx.fillStyle='#fff';for(let q=-3;q<=3;q++){ctx.beginPath();ctx.moveTo(q*6-3,-38);ctx.lineTo(q*6,-31);ctx.lineTo(q*6+3,-38);ctx.fill()}
  if(fl){ctx.fillStyle='rgba(255,255,255,.65)';ctx.beginPath();ctx.moveTo(-55,0);ctx.bezierCurveTo(-64,-112,64,-112,55,0);ctx.fill()}}
 ctx.restore()}

/* ===== cenário ===== */
function ridge(p,base,amp,col,sd){ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(0,H);const o=cam*p;for(let x=0;x<=W+20;x+=20){const wx=x+o;ctx.lineTo(x,base-amp*(Math.sin(wx*.0031+sd)*.5+Math.sin(wx*.0079+sd*2)*.3+Math.sin(wx*.017+sd*3)*.2+.8))}ctx.lineTo(W+20,H);ctx.closePath();ctx.fill()}
function drawBG(){const T=th;let g=ctx.createLinearGradient(0,0,0,H*.85);g.addColorStop(0,T.sky[0]);g.addColorStop(.55,T.sky[1]);g.addColorStop(1,T.sky[2]);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 if(T.st)for(let i=0;i<70;i++){const x=(hs(i)*W*1.3-cam*.03+W*2)%W,y=hs(i+99)*300;ctx.fillStyle=`rgba(255,255,255,${.35+.4*Math.sin(t*.04+i)})`;ctx.fillRect(x,y,1.6,1.6)}
 if(T.sun){const s=T.sun,x=s[0]*W-cam*.02,y=s[1]*H;glow(x,y,s[2]*3.2,'255,235,170',.55);ctx.fillStyle=rg(x,y,0,s[2],'#fff',s[3]);ctx.beginPath();ctx.arc(x,y,s[2],0,7);ctx.fill()}
 if(cloudSp){for(let i=0;i<6;i++){const p=.06+.05*(i%3),k=1+(i%3)*.3,x=((i*340-cam*p)%2100+2100)%2100-260;ctx.globalAlpha=.55+.15*(i%2);ctx.drawImage(cloudSp,x,40+(i*53)%150,260*k,104*k)}ctx.globalAlpha=1}
 ridge(.12,330,120,T.m[0],1+L.i);ridge(.25,380,95,T.m[1],3+L.i);
 if(T.sea){g=ctx.createLinearGradient(0,330,0,440);g.addColorStop(0,'#5ec8f0');g.addColorStop(1,'#1a78b8');ctx.fillStyle=g;ctx.fillRect(0,350,W,100);ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=2;for(let i=0;i<14;i++){const y=360+i*6,x=((i*97+t*(.3+i*.03)-cam*.35)%W+W)%W;ctx.beginPath();ctx.moveTo(x-30,y);ctx.lineTo(x+30,y);ctx.stroke()}}
 ridge(.45,430,60,T.m[2],5+L.i);
 for(let x=-60;x<W+60;x+=48){const id=Math.floor((x+cam*.45)/48),px=id*48-cam*.45;if(hs(id*7+L.i)<.35)continue;const h=36+hs(id*3)*54,b=440,d=T.dec;ctx.fillStyle=T.ts;ctx.beginPath();
  if(d==='pine'){for(let k=0;k<3;k++){const w=h*.32*(1+k*.5),y0=b-h*.3-k*h*.28;ctx.moveTo(px,y0-h*.4);ctx.lineTo(px+w,y0);ctx.lineTo(px-w,y0)}}
  else if(d==='palm'){ctx.rect(px-2,b-h,4,h);for(let k=0;k<5;k++){const a=-3.14+k*.78;ctx.moveTo(px,b-h);ctx.lineTo(px+Math.cos(a)*h*.6,b-h+Math.sin(a)*h*.35+8);ctx.lineTo(px+Math.cos(a+.25)*h*.45,b-h+Math.sin(a+.25)*h*.3-4)}}
  else if(d==='cactus'){ctx.roundRect(px-5,b-h,10,h,5);ctx.roundRect(px-16,b-h*.6,8,h*.35,4);ctx.roundRect(px+8,b-h*.7,8,h*.35,4)}
  else if(d==='crystal'){ctx.moveTo(px-8,b);ctx.lineTo(px,b-h*1.1);ctx.lineTo(px+8,b);ctx.moveTo(px+6,b);ctx.lineTo(px+14,b-h*.6);ctx.lineTo(px+22,b)}
  else if(d==='rock'){ctx.moveTo(px-30,b);ctx.lineTo(px-6,b-h);ctx.lineTo(px+4,b-h*.8);ctx.lineTo(px+30,b)}
  else if(d==='puff'){ctx.arc(px,b-14,22,0,7);ctx.moveTo(px+36,b-10);ctx.arc(px+22,b-10,14,0,7)}
  else if(d==='ruin'){ctx.rect(px-7,b-h,14,h);ctx.rect(px-11,b-h-5,22,6)}
  else{ctx.rect(px-3,b-h*.5,6,h*.5);ctx.moveTo(px+h*.38,b-h*.7);ctx.arc(px,b-h*.7,h*.38,0,7)}
  ctx.fill()}
 g=ctx.createLinearGradient(0,290,0,450);g.addColorStop(0,T.fog+'00');g.addColorStop(1,T.fog+'a0');ctx.fillStyle=g;ctx.fillRect(0,290,W,160);
 g=ctx.createLinearGradient(0,446,0,H);g.addColorStop(0,T.ab[0]);g.addColorStop(1,T.ab[1]);ctx.fillStyle=g;ctx.fillRect(0,446,W,H-446);
 if(T.n==='Vulcão de Fogo'){ctx.fillStyle='rgba(255,230,120,.5)';for(let x=0;x<W;x+=16)ctx.fillRect(x,470+Math.sin(t*.05+x*.05+cam*.01)*4,12,3)}}
function tree(x,y,h,c1,c2){ctx.fillStyle=lgv(y-h*.7,y,'#7a5230','#3e2814');ctx.beginPath();ctx.moveTo(x-5,y);ctx.lineTo(x-3,y-h*.7);ctx.lineTo(x+3,y-h*.7);ctx.lineTo(x+5,y);ctx.fill();
 [[0,-h*.9,h*.42],[-h*.3,-h*.65,h*.3],[h*.3,-h*.65,h*.3]].forEach(c=>{ctx.fillStyle=rg(x+c[0]-c[2]*.3,y+c[1]-c[2]*.3,2,c[2],c1||'#7edc6a',c2||'#2d7a38');ctx.beginPath();ctx.arc(x+c[0],y+c[1],c[2],0,7);ctx.fill()})}
function drawSc(s){const d=th.dec,v=s.v,sw=Math.sin(t*.03+s.x)*1.6;ctx.save();ctx.translate(s.x,s.y+3);ctx.scale(s.s,s.s);
 if(d==='flower'){if(v<2)tree(0,0,64);else{ctx.strokeStyle='#3c9a3c';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(sw,-12,sw*1.5,-22);ctx.stroke();const c=['#ff6aa8','#ffffff','#ffd23f','#b58cff','#ff8a5c','#ff6aa8','#fff'][v-2];for(let a=0;a<6;a++)circ(sw*1.5+Math.cos(a*1.05)*6,-24+Math.sin(a*1.05)*6,5,c);circ(sw*1.5,-24,3.6,'#ffd23f')}}
 else if(d==='tree'){if(v<4)tree(0,0,96,'#58c05a','#1c5a34');else if(v<6){ctx.fillStyle='#f4e8d8';ctx.fillRect(-2,-12,4,12);ctx.fillStyle='#e0304a';ctx.beginPath();ctx.ellipse(0,-13,10,7,0,Math.PI,0);ctx.fill();circ(-3,-16,1.6,'#fff');circ(3,-15,1.3,'#fff')}else{ctx.strokeStyle='#2f8a3e';ctx.lineWidth=3;for(let a=-2;a<=2;a++){ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(a*8+sw,-18,a*14+sw,-26+Math.abs(a)*5);ctx.stroke()}}}
 else if(d==='palm'){if(v<4){ctx.strokeStyle='#8a6a40';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(16,-50,6,-92);ctx.stroke();ctx.strokeStyle='#2f9a52';ctx.lineWidth=5;for(let a=0;a<6;a++){const an=-Math.PI+a*Math.PI/5;ctx.beginPath();ctx.moveTo(6,-92);ctx.quadraticCurveTo(6+Math.cos(an)*26,-92+Math.sin(an)*20-12+sw,6+Math.cos(an)*44,-92+Math.sin(an)*14+16);ctx.stroke()}circ(8,-88,4,'#5a3a1c')}else if(v<7){circ(0,-6,9,'#ffb6c8');circ(0,-6,5,'#fff0f4')}else{ctx.fillStyle='#9a7a4a';ctx.beginPath();ctx.ellipse(0,-5,12,7,0,Math.PI,0);ctx.fill()}}
 else if(d==='cactus'){if(v<4){ctx.fillStyle=lgv(-60,0,'#5fbf62','#2f7a3c');ctx.beginPath();ctx.roundRect(-7,-62,14,62,7);ctx.roundRect(-22,-40,9,22,4);ctx.roundRect(-22,-22,22,8,4);ctx.roundRect(13,-50,9,24,4);ctx.roundRect(0,-30,22,8,4);ctx.fill();circ(0,-64,4,'#ff7aa8')}else{ctx.fillStyle='#9a6a42';ctx.beginPath();ctx.moveTo(-18,0);ctx.lineTo(-8,-18);ctx.lineTo(8,-14);ctx.lineTo(18,0);ctx.fill()}}
 else if(d==='crystal'){const c=['#b58cff','#4fe6d6','#ff7ac8'][v%3];glow(0,-24,46,['180,140,255','80,230,214','255,122,200'][v%3],.35+.15*Math.sin(t*.05+s.x));[[-12,34,9],[0,56,12],[13,28,8]].forEach(q=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(q[0]-q[2],0);ctx.lineTo(q[0]-q[2]*.6,-q[1]*.8);ctx.lineTo(q[0],-q[1]);ctx.lineTo(q[0]+q[2]*.6,-q[1]*.8);ctx.lineTo(q[0]+q[2],0);ctx.closePath();ctx.fill();ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.moveTo(q[0]-q[2]*.6,-q[1]*.8);ctx.lineTo(q[0],-q[1]);ctx.lineTo(q[0],0);ctx.lineTo(q[0]-q[2],0);ctx.fill()})}
 else if(d==='pine'){if(v<6){ctx.fillStyle='#5a3a24';ctx.fillRect(-3,-10,6,10);for(let k=0;k<4;k++){const w=26-k*5,y=-10-k*18;ctx.fillStyle=lgv(y-24,y,'#2f6a56','#1a4638');ctx.beginPath();ctx.moveTo(0,y-26);ctx.lineTo(w,y);ctx.lineTo(-w,y);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(0,y-26);ctx.lineTo(w*.5,y-12);ctx.quadraticCurveTo(0,y-8,-w*.5,y-12);ctx.fill()}}else{circ(0,-4,12,'#dfeaf6');circ(0,-4,8,'#fff')}}
 else if(d==='rock'){ctx.fillStyle=lgv(-40,0,'#4a2a26','#1c0e0c');ctx.beginPath();ctx.moveTo(-24,0);ctx.lineTo(-14,-30);ctx.lineTo(-2,-40);ctx.lineTo(10,-26);ctx.lineTo(24,0);ctx.fill();ctx.strokeStyle='#ff8a30';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-2,-38);ctx.lineTo(2,-22);ctx.lineTo(-4,-8);ctx.stroke();if(v%2){glow(0,-44,22,'255,150,40',.5);ctx.fillStyle='#ff9a30';ctx.beginPath();ctx.moveTo(-5,-34);ctx.quadraticCurveTo(0,-62-Math.sin(t*.3+s.x)*6,5,-34);ctx.fill()}}
 else if(d==='candy'){if(v<4){ctx.fillStyle='#fff';ctx.fillRect(-2,-42,4,42);circ(0,-50,16,'#ff7ab8');circ(0,-50,11,'#fff');circ(0,-50,6,'#ff7ab8')}else if(v<7){ctx.fillStyle=['#ff6a8a','#6ad0ff','#ffd23f','#9a6aff','#6ae08a'][v%5];ctx.beginPath();ctx.ellipse(0,-2,16,18,0,Math.PI,0);ctx.fill();circ(-5,-14,3,'rgba(255,255,255,.6)')}else{ctx.strokeStyle='#fff';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-34);ctx.arc(8,-34,8,Math.PI,0);ctx.stroke();ctx.strokeStyle='#ff4a6a';ctx.setLineDash([5,5]);ctx.stroke();ctx.setLineDash([])}}
 else if(d==='ruin'){if(v<4){ctx.fillStyle=lgv(-70,0,'#e8d8b0','#9a8460');ctx.fillRect(-9,-62,18,62);ctx.fillRect(-13,-68,26,8);ctx.fillRect(-13,-6,26,6)}else if(v<7){ctx.fillStyle=lgv(-26,0,'#cbb88e','#8a7452');ctx.beginPath();ctx.roundRect(-18,-24,36,24,5);ctx.fill()}else{ctx.fillStyle='#c98a5a';ctx.beginPath();ctx.ellipse(0,-12,10,13,0,0,7);ctx.fill();ctx.fillRect(-4,-30,8,8)}}
 else{circ(-12,-10,12,'#fff');circ(4,-14,16,'#fff');circ(18,-8,11,'#ffe6f2');if(v%2)for(let a=0;a<5;a++)circ(Math.cos(a*1.26)*5+30,-16+Math.sin(a*1.26)*5,3.5,'#ff8cc0')}
 ctx.restore()}
function drawSolids(){const T=th,x0=cam-10,x1=cam+W+10;
 for(const r of L.solids){if(r.x+r.w<x0||r.x>x1)continue;
  if(r.g){const a=Math.max(r.x,x0),b=Math.min(r.x+r.w,x1);
   ctx.fillStyle=lgv(r.y,r.y+260,T.gr[2],T.gr[3]);ctx.fillRect(a,r.y,b-a,H+60-r.y);
   for(let x=Math.floor(a/46)*46;x<b;x+=46){const h1=hs(x*.13+r.y),h2=hs(x*.31);ctx.fillStyle=`rgba(0,0,0,${.08+.1*h1})`;ctx.beginPath();ctx.ellipse(x+h2*30,r.y+34+h1*120,5+h2*9,3+h1*5,0,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.07)';ctx.beginPath();ctx.ellipse(x+h1*30-3,r.y+32+h2*110,3+h1*4,2,0,0,7);ctx.fill()}
   ctx.fillStyle='rgba(0,0,0,.16)';ctx.fillRect(r.x,r.y,6,H);ctx.fillRect(r.x+r.w-6,r.y,6,H);
   ctx.fillStyle=lgv(r.y-2,r.y+16,T.gr[0],T.gr[1]);ctx.fillRect(a,r.y-2,b-a,16);ctx.fillStyle='rgba(0,0,0,.2)';ctx.fillRect(a,r.y+13,b-a,3);
   if(T.bl){for(let x=Math.floor(a/5)*5;x<b;x+=5){const h=hs(x*.7)*9+5,s=Math.sin(t*.04+x*.05)*2.5;ctx.strokeStyle=(x/5|0)%2?T.gr[0]:T.gr[1];ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,r.y+2);ctx.quadraticCurveTo(x+s*.5,r.y-h*.6,x+s,r.y-h);ctx.stroke()}}
   else{ctx.fillStyle='rgba(255,255,255,.35)';for(let x=Math.floor(a/24)*24;x<b;x+=24)ctx.fillRect(x,r.y-1,10*hs(x),2)}}
  else{ctx.fillStyle='rgba(0,0,0,.16)';ctx.beginPath();ctx.ellipse(r.x+r.w/2,r.y+r.h+8,r.w*.5,5,0,0,7);ctx.fill();
   if(T.dec==='puff'){for(let j=0;j<4;j++)circ(r.x+r.w*(.15+j*.23),r.y+8,13+(j%2)*5,'#fff');ctx.fillStyle='#ffd9ec';ctx.fillRect(r.x+8,r.y+12,r.w-16,6)}
   else{ctx.fillStyle=T.pl[0];ctx.beginPath();ctx.roundRect(r.x,r.y,r.w,r.h,7);ctx.fill();ctx.fillStyle=lgv(r.y,r.y+r.h,'rgba(0,0,0,0)','rgba(0,0,0,.4)');ctx.fill();
    ctx.fillStyle=T.pl[1];ctx.beginPath();ctx.roundRect(r.x-1,r.y-2,r.w+2,8,[7,7,2,2]);ctx.fill();ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(r.x+6,r.y+1,r.w-12,1.5);
    if(r.mv){circ(r.x+8,r.y+12,3,'#ffd23f');circ(r.x+r.w-8,r.y+12,3,'#ffd23f');glow(r.x+r.w/2,r.y+r.h+6,18,'120,220,255',.5)}}}}}
function orbDraw(x,y,k){const f=Math.sin(t*.3+x)*2;ctx.save();ctx.translate(x,y+(k?0:Math.sin(t*.08+x)*3));ctx.scale(k||1,k||1);glow(0,0,28,'255,110,20',.55);
 ctx.fillStyle=rg(0,2,1,15,'#fff3a0','#ff5a10');ctx.beginPath();ctx.moveTo(0,-17+f);ctx.bezierCurveTo(10,-6,13,2,9,9);ctx.bezierCurveTo(5,15,-5,15,-9,9);ctx.bezierCurveTo(-13,2,-10,-6,0,-17+f);ctx.fill();
 ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.ellipse(0,5,4,5,0,0,7);ctx.fill();ctx.restore()}
const inV=(x,m)=>x>cam-(m||60)&&x<cam+W+(m||60);
function drawGoal(){const x=L.len,cx=x+170,b=G;
 ctx.fillStyle=lgv(b-170,b,'#fff6fa','#ffb3d9');ctx.fillRect(cx-70,b-170,140,170);ctx.fillRect(cx-110,b-120,45,120);ctx.fillRect(cx+65,b-120,45,120);
 ctx.fillStyle=lgv(b-250,b-170,'#ff8cc4','#ff4f9a');ctx.beginPath();ctx.moveTo(cx-82,b-170);ctx.lineTo(cx,b-262);ctx.lineTo(cx+82,b-170);ctx.fill();
 [-88,88].forEach(o=>{ctx.beginPath();ctx.moveTo(cx+o-30,b-120);ctx.lineTo(cx+o,b-190);ctx.lineTo(cx+o+30,b-120);ctx.fill()});
 ctx.fillStyle='#ffd23f';ctx.fillRect(cx-1.5,b-300,3,40);heart(cx+12,b-292,9,'#ff3d8f');
 ctx.fillStyle='#b02a6b';ctx.beginPath();ctx.roundRect(cx-22,b-80,44,80,[22,22,0,0]);ctx.fill();
 ctx.fillStyle='#ffe9a8';[[cx-50,b-130],[cx+34,b-130],[cx-98,b-90],[cx+84,b-90]].forEach(c=>{ctx.beginPath();ctx.roundRect(c[0],c[1],16,26,[8,8,0,0]);ctx.fill()});
 ctx.fillStyle=lgv(G-140,G,'#fff','#ddd');ctx.fillRect(x,G-140,5,140);circ(x+2.5,G-142,5,'#ffd23f');
 ctx.fillStyle='#ff3d8f';ctx.beginPath();ctx.moveTo(x+5,G-136);for(let i=0;i<=20;i++)ctx.lineTo(x+5+i*2.2,G-136+Math.sin(t*.1+i*.35)*3);for(let i=20;i>=0;i--)ctx.lineTo(x+5+i*2.2,G-106+Math.sin(t*.1+i*.35)*3);ctx.fill();heart(x+22,G-121,6,'#fff');
 if(L.boss&&!L.boss.dead){const bx=L.len-52;glow(bx+3,G-150,60,'255,80,180',.25+.1*Math.sin(t*.1));ctx.fillStyle=lgv(G-300,G,'rgba(255,80,190,.0)','rgba(255,80,190,.55)');ctx.fillRect(bx,G-300,6,300)}}
function drawEntities(){
 for(const c of L.cp)if(inV(c.x)){ctx.fillStyle='#e8e8f0';ctx.fillRect(c.x,c.y-64,4,64);const q=c.on?2.5:.8;ctx.fillStyle=c.on?'#ff3d8f':'#9a8aa8';ctx.beginPath();ctx.moveTo(c.x+4,c.y-62);for(let i=0;i<=10;i++)ctx.lineTo(c.x+4+i*3,c.y-62+Math.sin(t*.12+i*.5)*q);for(let i=10;i>=0;i--)ctx.lineTo(c.x+4+i*3,c.y-42+Math.sin(t*.12+i*.5)*q);ctx.fill();if(c.on)heart(c.x+18,c.y-52,5,'#fff')}
 for(const s of L.sp)if(inV(s.x)){for(let i=0;i<4;i++){const x=s.x+i*13,b=s.y+s.h;ctx.fillStyle=lgv(b-26,b,'#e8e4f4','#8a7aa8');ctx.beginPath();ctx.moveTo(x,b);ctx.lineTo(x+6.5,b-26);ctx.lineTo(x+13,b);ctx.fill();ctx.fillStyle='rgba(255,255,255,.4)';ctx.beginPath();ctx.moveTo(x+6.5,b-26);ctx.lineTo(x+13,b);ctx.lineTo(x+8,b);ctx.fill()}}
 for(const s of L.spr)if(inV(s.x)){const c=s.cd>14?4:0;ctx.fillStyle='#fff';ctx.fillRect(s.x+4,s.y+4+c,26,10-c);ctx.strokeStyle='#ff3d8f';ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<3;i++){ctx.moveTo(s.x+6,s.y+6+c+i*3);ctx.lineTo(s.x+28,s.y+6+c+i*3)}ctx.stroke();ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.roundRect(s.x,s.y+c-4,34,8,4);ctx.fill()}
 for(const c of L.st)if(!c.got&&inV(c.x)){ctx.save();ctx.translate(c.x,c.y+Math.sin(t*.1+c.x)*3);glow(0,0,20,'255,220,80',.35);ctx.scale(Math.abs(Math.cos(t*.06+c.x*.01))*.8+.2,1);star(0,0,12,'#e0a800');star(0,0,9.5,'#ffd23f');star(-1,-1,4,'#fff3b0');ctx.restore()}
 for(const c of L.orb)if(!c.got&&inV(c.x))orbDraw(c.x,c.y);
 for(const c of L.hp)if(!c.got&&inV(c.x)){glow(c.x,c.y,26,'255,60,110',.4);heart(c.x,c.y+Math.sin(t*.1+c.x)*3,15,'#ff2d6f');heart(c.x-4,c.y-4+Math.sin(t*.1+c.x)*3,4,'rgba(255,255,255,.7)')}
 for(const c of L.shd)if(!c.got&&inV(c.x)){const y=c.y+Math.sin(t*.1+c.x)*3;glow(c.x,y,28,'120,220,255',.4);ctx.strokeStyle='rgba(150,235,255,.95)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(c.x,y,13,0,7);ctx.stroke();star(c.x,y,8,'#bff0ff')}
 for(const e of L.en)if(!e.dead&&inV(e.x,120))drawEn(e);
 for(const s of shots){const c=FCS()[s.tier];glow(s.x,s.y,s.r*3.2,c,.55);ctx.fillStyle=`rgba(${c},.5)`;ctx.beginPath();ctx.moveTo(s.x,s.y-s.r*.8);ctx.lineTo(s.x-Math.sign(s.vx)*s.r*4,s.y);ctx.lineTo(s.x,s.y+s.r*.8);ctx.fill();ctx.fillStyle=rg(s.x,s.y,0,s.r,'#fff',`rgb(${c})`);ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,7);ctx.fill()}
 for(const p of bp){glow(p.x,p.y,p.r*3,'200,60,255',.55);circ(p.x,p.y,p.r,'#8a2ad8');circ(p.x-2,p.y-2,p.r*.4,'#fff')}}
function drawPlayer(){const pr=PR[sel],tier=P.ch>=7?2:P.ch>=3?1:0;
 if(!(inv>0&&Math.floor(t/4)%2)){ctx.save();ctx.translate(P.x+P.w/2,P.y+P.h);
  drawPrincess(cpal(sel),P.face,{ph:P.wk,run:Math.abs(P.vx)>.3&&P.on?1:0,air:!P.on,vy:P.vy,atk:P.atk/14,hx:P.hx,hy:P.hy,sx:P.sx,sy:P.sy,wc:P.ch>0?FCS()[tier]:'200,200,220',wp:P.ch>0?tier+1:0});ctx.restore()}
 if(P.sh){glow(P.x+13,P.y+23,40,'120,220,255',.25);ctx.strokeStyle='rgba(170,240,255,.85)';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(P.x+13,P.y+23,34+Math.sin(t*.1)*1.5,0,7);ctx.stroke()}
 petDraw(P.x+13-P.face*38,P.y+8);ctx.font='600 14px Fredoka,sans-serif';ctx.textAlign='center';const w=ctx.measureText(pname).width+18;ctx.fillStyle='rgba(40,0,30,.5)';ctx.beginPath();ctx.roundRect(P.x+13-w/2,P.y-38,w,20,10);ctx.fill();ctx.fillStyle='#fff';ctx.fillText(pname,P.x+13,P.y-23.5)}
function drawWx(){const p=th.par,c=th.pc;ctx.save();
 for(let i=0;i<46;i++){let x,y,s=1.6+hs(i)*2.4,a=1;
  if(p==='snow'||p==='petal'){y=(i*97+t*(.9+hs(i)*1.2))%(H+20)-10;x=((i*211+Math.sin(t*.02+i)*34-cam*.5)%W+W)%W}
  else if(p==='ember'){y=H+10-((i*83+t*(1+hs(i)*1.6))%(H+20));x=((i*197+Math.sin(t*.03+i)*24-cam*.4)%W+W)%W}
  else{x=((i*173+Math.sin(t*.011+i)*60+t*(p==='dust'?1.6:.2)-cam*.45)%W+W)%W;y=hs(i+5)*H*.8+Math.sin(t*.02+i*2)*26+H*.1;a=.35+.65*Math.abs(Math.sin(t*.03+i))}
  ctx.globalAlpha=a;ctx.fillStyle=c;
  if(p==='petal'){ctx.beginPath();ctx.ellipse(x,y,s*1.6,s*.8,t*.03+i,0,7);ctx.fill()}
  else{if(p==='ember')glow(x,y,s*5,'255,140,40',.5);else if(p==='firefly')glow(x,y,s*5,'255,240,120',.5);else if(p==='sparkle')glow(x,y,s*4,'210,190,255',.4);circ(x,y,s*(p==='dust'?.7:1),c)}}
 ctx.restore()}
function emit(x,y,n,o){n=Math.min(n,Math.max(0,420-parts.length));for(let i=0;i<n;i++){const a=Math.random()*6.283,v=(o.v||2)*(.3+Math.random());parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(o.up||0),g:o.g===undefined?.08:o.g,l:o.l||30,m:o.l||30,s:o.s||3,c:Array.isArray(o.c)?o.c[i%o.c.length]:(o.c||'#fff'),sh:o.sh||'c'})}}
const pop=(x,y,s,c)=>pops.push({x,y,s,c:c||'#fff',l:60});
function updParts(){for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;if(--p.l<=0)parts.splice(i,1)}for(let i=pops.length-1;i>=0;i--){pops[i].y-=.6;if(--pops[i].l<=0)pops.splice(i,1)}}
function drawParts(){for(const p of parts){ctx.globalAlpha=Math.max(0,p.l/p.m);if(p.sh==='s')star(p.x,p.y,p.s*1.6,p.c);else if(p.sh==='h')heart(p.x,p.y,p.s*2,p.c);else circ(p.x,p.y,p.s*Math.max(.3,p.l/p.m),p.c)}ctx.globalAlpha=1;
 for(const q of pops){ctx.globalAlpha=Math.min(1,q.l/20);txt(q.s,q.x,q.y,17,q.c,'center',4)}ctx.globalAlpha=1}

/* ===== HUD ===== */

function hud(){const tier=P.ch>=7?2:P.ch>=3?1:0;
 pnl(10,10,196,60);for(let i=0;i<5;i++)heart(32+i*34,30,12,i<lives?'#ff3b72':'rgba(255,255,255,.28)');txt('♛ '+pname,22,59,17,'#fff','left');
 pnl(W/2-90,10,180,36);txt(score+' pts',W/2,36,21,'#fff');
 pnl(W-150,10,140,36);star(W-126,28,11,'#ffd23f');txt('× '+coins,W-106,36,20,'#fff','left');
 pnl(10,76,272,34);orbDraw(28,94,.62);txt(P.ch>=7?'MÁX':P.ch>=3?'MÉD':P.ch>0?'FRACO':'VAZIO',210,98,13,'#fff','left');for(let i=0;i<10;i++){ctx.fillStyle=i<P.ch?FHX()[tier]:'rgba(255,255,255,.2)';ctx.beginPath();ctx.roundRect(46+i*15.5,86,12,16,4);ctx.fill()}
 const pg=Math.min(1,P.x/L.len);ctx.fillStyle='rgba(255,255,255,.25)';ctx.beginPath();ctx.roundRect(W/2-90,52,180,6,3);ctx.fill();ctx.fillStyle='#ff3d8f';ctx.beginPath();ctx.roundRect(W/2-90,52,Math.max(6,180*pg),6,3);ctx.fill();heart(W/2-90+180*pg,55,6,'#fff');
 const b=L.boss;if(b&&b.act&&!b.dead){ctx.fillStyle='rgba(40,8,50,.55)';ctx.beginPath();ctx.roundRect(W/2-170,66,340,22,11);ctx.fill();ctx.fillStyle=lgv(66,88,'#ff7ac0','#d6246e');ctx.beginPath();ctx.roundRect(W/2-167,69,Math.max(0,334*b.hp/b.max),16,8);ctx.fill();txt(BN[L.i],W/2,83,14,'#fff')}
 if(mt>0){ctx.globalAlpha=Math.min(1,mt/30);txt(msg,W/2,150,msg.length<26?34:24,'#fff','center',6);ctx.globalAlpha=1}}

/* ===== lógica ===== */
function toast(s){msg=s;mt=170}
function hurt(res,dir){if(inv>0)return;P.hurt=1;
 if(P.sh&&!res){P.sh=0;inv=100;sfx('hit');emit(P.x+13,P.y+23,14,{c:['#bff0ff','#fff'],v:3,l:30});return}
 lives--;sfx('hit');psnd('ai');shake=12;combo=0;emit(P.x+13,P.y+20,16,{c:['#ff4f9a','#fff'],sh:'h',v:3,g:.05,l:40});
 if(lives<=0){over();return}
 inv=130;if(res){P.x=L.sx;P.y=L.sy-P.h-6;P.vx=P.vy=0;P.kt=0}else{P.vy=-8;P.on=false;P.kb=(dir||-P.face)*5;P.kt=10}}
function dmg(e,d){if(e.ig>0)return;e.hp-=d;e.hf=8;if(e.k==='b')e.ig=16;sfx(e.hp<=0?'boom':'stomp');emit(e.x+e.w/2,e.y+e.h/2,10,{c:[th.en,'#fff'],v:3,l:26});
 if(e.hp<=0){e.dead=1;combo++;ct=150;S.kills++;S.cmb=Math.max(S.cmb,combo);if(e.k==='b')S.bm|=1<<BOSS.indexOf(L.i);const s=(e.k==='b'?2000:100)*Math.min(combo,5);score+=s;pop(e.x+e.w/2,e.y,'+'+s+(combo>1?'  x'+combo:''),'#ffd23f');
  if(e.k==='b'){shake=22;emit(e.x+55,e.y+50,60,{c:['#ffd23f','#ff6ad0','#fff','#7ad7ff'],sh:'s',v:6,g:.1,l:70,s:4});toast('Chefe derrotado!')}
  else if(Math.random()<.4)L.orb.push({x:e.x+e.w/2,y:e.y-4,got:0})}}
function bossAI(e){e.act=Math.abs(P.x-e.x)<800;if(!e.act)return;e.tt++;if(e.ig>0)e.ig--;const rage=e.hp<e.max/2;
 e.x+=e.d*e.v*(rage?1.5:1);if(e.x<e.min||e.x>e.max)e.d=-e.d;
 e.vy+=.5;e.y+=e.vy;if(e.y>G-e.h){e.y=G-e.h;e.vy=0}
 if(e.tt%250===200&&e.vy===0)e.vy=-13;
 if(e.tt%(rage?70:110)===0){const cx=e.x+e.w/2,cy=e.y+30,a=Math.atan2(P.y+20-cy,P.x+13-cx);(rage?[0,.3,-.3]:[0]).forEach(o=>bp.push({x:cx,y:cy,vx:Math.cos(a+o)*4.2,vy:Math.sin(a+o)*4.2,r:10}));sfx('fire')}}
function fire(){if(st!=='play')return;if(gm==='arena'){arNova();return}if(gm!=='plat'||P.cd>0)return;
 if(P.ch<=0){sfx('empty');P.cd=20;pop(P.x+13,P.y-44,'Sem energia!','#ffd0a0');return}
 const tier=P.ch>=7?2:P.ch>=3?1:0;P.ch--;P.cd=[13,13,18][tier];P.atk=14;
 shots.push({x:P.x+13+P.face*24,y:P.y+14,vx:P.face*(9+tier),r:[7,11,16][tier],dmg:[1,2,4][tier],pi:tier===2,l:70,tier,hit:[]});sfx('fire');
 emit(P.x+13+P.face*24,P.y+14,5,{c:['#ffd23f','#ff8a30'],v:2,g:0,l:14,s:2.5})}
function startLv(i,keep){gm='plat';cur=i;L=build(i);th=TH[i];mkCloud();
 P={x:60,y:300,vx:0,vy:0,w:26,h:46,face:1,on:false,wk:0,hx:0,hy:0,ch:2,cd:0,sh:0,atk:0,sx:1,sy:1,kt:0,kb:0,rid:null};
 shots=[];bp=[];parts=[];pops=[];cam=0;inv=60;combo=0;buf=coy=dj=0;coins=0;if(!keep)score=0;lives=keep?Math.max(lives,3):3;
 TUT.forEach(q=>q[2]=0);toast('Fase '+(i+1)+': '+th.n);st='play';show('');setMus(LM[i]);mkLvText()}
function mkLvText(){}
function over(){st='over';S.deaths++;sfx('over');setMus(-1);best=Math.max(best,score);save();
 endScr('Ah, não, '+esc(pname)+'!','Você fez <b>'+score+'</b> pontos e coletou <b>'+coins+'</b> estrelas.',[['Tentar de novo',()=>startLv(cur,0)],['Escolher fase',()=>{buildLv();st='lv';curMenu=-1;setMus(8);show('s-lv')}, 1]])}
function win(){st='win';sfx('win');psnd('cheer');setMus(-1);score+=500+lives*100;const rt=coins/Math.max(1,L.st.length)>.85?3:coins/Math.max(1,L.st.length)>.55?2:1;rate[cur]=Math.max(rate[cur]||0,rt);S.done++;S.lv|=1<<cur;S.pr|=1<<sel;if(!P.hurt)S.nh++;if(rt===3)S.t3++;tutDone=1;wallet+=20+cur*5;unlocked=Math.max(unlocked,Math.min(12,cur+2));best=Math.max(best,score);save();
 emit(P.x+13,P.y,70,{c:['#ffd23f','#ff6ad0','#fff','#7ad7ff'],sh:'s',v:6,g:.1,l:80,s:4});
 const last=cur>=11,b=last?[['Jogar de novo',()=>{buildLv();st='lv';curMenu=-1;setMus(8);show('s-lv')}]]:[['Próxima fase',()=>startLv(cur+1,1)],['Repetir fase',()=>startLv(cur,0),1]];
 setTimeout(()=>{if(st==='win')endScr(last?'Você zerou o Julia World!':'Fase concluída!',esc(pname)+' chegou ao castelo!<br><span style="font-size:1.7em;color:#ffd23f">'+'★'.repeat(rt)+'☆'.repeat(3-rt)+'</span><br><b>'+score+'</b> pontos · <b>'+coins+'</b> estrelas · <b>'+lives+'</b> vidas',b)},1400)}
function update(){t++;if(inv>0)inv--;if(P.cd>0)P.cd--;if(P.atk>0)P.atk--;if(mt>0)mt--;if(ct>0){ct--;if(!ct)combo=0}
 const pr=PR[sel];
 for(const m of L.mv){const dx=m.d*m.v;m.x+=dx;if(m.x<m.min||m.x>m.max)m.d=-m.d;if(P.on&&P.rid===m)P.x+=dx}
 let vx=(K.r-K.l)*pr.sp;if(P.kt>0){vx=P.kb;P.kt--}
 P.vx=vx;if(vx&&!P.kt)P.face=vx>0?1:-1;
 if(K.j&&!K.jp)buf=7;K.jp=K.j;if(buf>0)buf--;
 if(P.on)coy=7;else if(coy>0)coy--;
 if(buf>0&&coy>0){P.vy=-pr.jv;P.on=false;coy=0;buf=0;dj=0;P.sx=.8;P.sy=1.25;sfx('jump');emit(P.x+13,P.y+46,6,{c:'rgba(255,255,255,.8)',v:1.4,g:.02,l:18,s:3})}
 else if(buf>0&&!P.on&&coy===0&&dj===0){P.vy=-pr.jv*.92;dj=1;buf=0;sfx('dj');emit(P.x+13,P.y+46,12,{c:['#fff','#ffd23f'],sh:'s',v:2.4,g:.04,l:24,s:3})}
 if(!K.j&&P.vy<-5)P.vy=-5;
 P.vy=Math.min(P.vy+.62,16);
 if(K.a)fire();
 P.x+=P.vx;for(const r of L.solids)if(hit(P,r)){if(P.vx>0)P.x=r.x-P.w;else if(P.vx<0)P.x=r.x+r.w}
 if(P.x<0)P.x=0;if(cur===0&&!tutDone)for(const q of TUT)if(P.x>q[0]&&!q[2]){q[2]=1;toast(q[1])}
 if(L.boss&&!L.boss.dead&&P.x>L.len-60){P.x=L.len-60;if(mt<=0)toast('Derrote o chefe para passar!')}
 const pvy=P.vy,was=P.on;P.y+=P.vy;P.on=false;P.rid=null;
 for(const r of L.solids)if(hit(P,r)){if(P.vy>0){P.y=r.y-P.h;P.on=true;P.rid=r;if(!was&&pvy>4){P.sx=1.2;P.sy=.8}}else P.y=r.y+r.h;P.vy=0}
 if(P.on)dj=0;
 if(P.on&&P.vx&&!P.kt)P.wk+=.3;if(P.vx)trail(P.x+13,P.y+42);
 P.hx+=((-P.vx*.4)-P.hx)*.18;P.hy+=((-P.vy*.5)-P.hy)*.18;P.sx+=(1-P.sx)*.2;P.sy+=(1-P.sy)*.2;
 if(P.y>H+80)hurt(true);
 const cx=P.x+13,cy=P.y+23,near=(c,rx,ry)=>Math.abs(cx-c.x)<(rx||24)&&Math.abs(cy-c.y)<(ry||30);
 for(const c of L.st)if(!c.got&&Math.abs(cx-c.x)<(eq.pt?110:70)&&Math.abs(cy-c.y)<(eq.pt?110:70)){c.x+=(cx-c.x)*.12;c.y+=(cy-c.y)*.12}
 for(const c of L.orb)if(!c.got&&Math.abs(cx-c.x)<(eq.pt?110:70)&&Math.abs(cy-c.y)<(eq.pt?110:70)){c.x+=(cx-c.x)*.12;c.y+=(cy-c.y)*.12}
 if(P.on&&P.vx&&t%7===0)emit(P.x+13,P.y+46,1,{c:'rgba(255,255,255,.5)',v:.6,g:-.01,l:16,s:2.5});
 for(const c of L.st)if(!c.got&&near(c)){c.got=1;coins++;wallet++;S.coins++;score+=10;sfx('star');emit(c.x,c.y,6,{c:['#ffd23f','#fff'],sh:'s',v:2,g:.02,l:22,s:3})}
 for(const c of L.orb)if(!c.got&&near(c)){c.got=1;S.orbs++;P.ch=Math.min(10,P.ch+pr.orb);sfx('orb');emit(c.x,c.y,12,{c:['#ffb03a','#ff6a1a','#fff3a0'],v:3,g:-.03,l:30,s:3});pop(c.x,c.y-14,'+'+pr.orb+' fogo','#ffb03a')}
 for(const c of L.hp)if(!c.got&&near(c)){c.got=1;if(lives<5)lives++;else score+=50;sfx('heart');emit(c.x,c.y,12,{c:['#ff2d6f','#fff'],sh:'h',v:2.6,g:-.03,l:45})}
 for(const c of L.shd)if(!c.got&&near(c)){c.got=1;P.sh=1;sfx('heart');pop(c.x,c.y-14,'Escudo!','#bff0ff');emit(c.x,c.y,12,{c:['#bff0ff','#fff'],v:3,l:30})}
 for(const c of L.cp)if(!c.on&&P.x>c.x){c.on=1;L.sx=c.x;L.sy=c.y;sfx('cp');pop(c.x,c.y-80,'Checkpoint!','#ffd0ec')}
 for(const s of L.sp)if(hit(P,s))hurt(true);
 for(const s of L.spr){if(s.cd>0)s.cd--;if(!s.cd&&hit(P,s)&&pvy>=0){P.vy=-15.5;P.on=false;dj=0;P.sx=.75;P.sy=1.3;s.cd=22;sfx('spring');emit(s.x+17,s.y,8,{c:['#ffd23f','#fff'],sh:'s',v:2.2,g:.05,l:26,s:3})}}
 for(const e of L.en){if(e.dead)continue;if(e.hf>0)e.hf--;
  if(e.k==='b')bossAI(e);
  else{if(Math.abs(e.x-P.x)>900)continue;
   if(e.k==='w'){e.x+=e.d*e.v;if(e.x<e.min||e.x+e.w>e.max)e.d=-e.d}
   else{e.x+=e.d*e.v;if(e.x<e.min||e.x+e.w>e.max)e.d=-e.d;e.y=e.y0+Math.sin(t*.06+e.ph)*26}}
  if(hit(P,e)){if(pvy>0&&(P.y+P.h-pvy)<=e.y+16){P.vy=-10.5;P.on=false;dj=0;sfx('stomp');dmg(e,e.k==='b'?2:9)}else hurt(false,Math.sign(P.x-e.x))}}
 for(let i=shots.length-1;i>=0;i--){const s=shots[i];s.x+=s.vx;s.l--;let dead=s.l<=0;
  for(const r of L.solids)if(s.x>r.x&&s.x<r.x+r.w&&s.y>r.y&&s.y<r.y+r.h){dead=true;break}
  if(!dead||s.pi)for(const e of L.en){if(e.dead||s.hit.includes(e))continue;
   if(Math.abs(s.x-(e.x+e.w/2))<s.r+e.w/2&&Math.abs(s.y-(e.y+e.h/2))<s.r+e.h/2){s.hit.push(e);dmg(e,s.dmg);if(!s.pi){dead=true;break}}}
  if(t%2===0)emit(s.x,s.y,1,{c:['#ffd23f','#ff8a30'],v:.8,g:0,l:14,s:s.r*.4});
  if(dead){emit(s.x,s.y,7,{c:['#ffd23f','#ff6a1a','#fff'],v:3,g:.05,l:20,s:2.5});shots.splice(i,1)}}
 for(let i=bp.length-1;i>=0;i--){const p=bp[i];p.x+=p.vx;p.y+=p.vy;
  if(Math.abs(p.x-P.x)>1100||p.y>H+50||p.y<-100){bp.splice(i,1);continue}
  if(p.x>P.x-6&&p.x<P.x+P.w+6&&p.y>P.y-6&&p.y<P.y+P.h+6){bp.splice(i,1);hurt(false,Math.sign(P.x-p.x))}}
 if(P.x>L.len&&(!L.boss||L.boss.dead))win();
 cam+=((P.x-W*.4)-cam)*.1;cam=Math.max(0,Math.min(cam,L.len+500-W))}

/* ===== render ===== */
function render(){const bc=(st==='play'||st==='pause')?gm:'menu';if(bc!==bodyCls){bodyCls=bc;document.body.className=bc;setPad()}
 if(st==='shop'){const m=ctx;ctx=SHX;ctx.clearRect(0,0,180,230);ctx.save();ctx.translate(90,205);ctx.scale(2.9,2.9);drawPrincess(cpal(sel),1,{ph:0,run:0,hx:0,hy:0,wp:1});ctx.restore();ctx=m}
 if(st==='sel'){const m=ctx;PR.forEach((p,i)=>{ctx=pcs[i];ctx.clearRect(0,0,140,170);ctx.save();ctx.translate(70,158);ctx.scale(2.3,2.3);drawPrincess(cpal(i),1,{ph:0,run:0,hx:0,hy:0,wp:i===sel?1:0});ctx.restore()});ctx=m}
 ctx.save();
 if(shake>0){ctx.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);shake*=.86;if(shake<.4)shake=0}
 const menu=MENUS.includes(st),ig=['play','pause','over','win','upg'].includes(st);if(ig&&gm!=='plat'){if(gm==='arena')drawArena();else if(gm==='m3')drawM3();else if(gm==='mem')drawMem();else if(gm==='rain')drawRain();else if(gm==='fly')drawFly();else if(gm==='snake')drawSnake();else if(EX[gm])EX[gm].draw();else if(gm==='care')drawCare();else drawPet();ctx.restore();return}
 if(st==='title'&&typeof drawTitle==='function'){drawTitle();ctx.restore();return}
 if(menu){const mi=Math.floor(t/1100)%12;if(mi!==curMenu){curMenu=mi;L=build(mi,1);th=TH[mi];mkCloud()}cam=(t*1.5)%(L.len-W)}
 drawBG();ctx.save();ctx.translate(-Math.floor(cam),0);
 drawGoal();drawSolids();for(const s of L.sc)if(inV(s.x,90))drawSc(s);
 if(menu){ctx.save();ctx.translate(cam+260,G);drawPrincess(cpal(sel),1,{ph:t*.28,run:1,hx:-2,hy:0});ctx.restore()}
 else{drawEntities();if(st!=='over')drawPlayer()}
 drawParts();ctx.restore();
 if(th.rays){ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const x=150+i*240+Math.sin(t*.01+i)*30,g=ctx.createLinearGradient(x,0,x+160,H);g.addColorStop(0,'rgba(255,240,190,.13)');g.addColorStop(1,'rgba(255,240,190,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+70,0);ctx.lineTo(x+250,H);ctx.lineTo(x+60,H);ctx.fill()}ctx.restore()}
 drawWx();if(th.tint){ctx.fillStyle=th.tint;ctx.fillRect(0,0,W,H)}
 ctx.fillStyle=VG;ctx.fillRect(0,0,W,H);
 if(!menu)hud();
 else{const f=t%1100,fa=f<30?1-f/30:f>1070?(f-1070)/30:0;if(fa>0){ctx.fillStyle=`rgba(0,0,0,${fa})`;ctx.fillRect(0,0,W,H)}}
 ctx.restore()}
const VG=(()=>{const g=ctx.createRadialGradient(W/2,H/2,H*.45,W/2,H/2,H*.95);g.addColorStop(0,'rgba(30,0,40,0)');g.addColorStop(1,'rgba(30,0,40,.38)');return g})();
let last=0,acc=0,fr=0;
function loop(ts){ts=ts||performance.now();acc+=Math.min(ts-last,50);last=ts;while(acc>=16.667){acc-=16.667;gp();if(st==='play'){gm==='plat'?update():gm==='arena'?arUpd():gm==='m3'?m3Upd():gm==='mem'?memUpd():gm==='rain'?rainUpd():gm==='fly'?flyUpd():gm==='snake'?snkUpd():EX[gm]?EX[gm].upd():gm==='care'?careUpd():petUpd()}else t++;updParts();if(t%90===0)chk()}if(!MENUS.includes(st)||(fr++&1))render();requestAnimationFrame(loop)}

/* ===== interface ===== */
function show(id){document.querySelectorAll('.scr').forEach(s=>s.classList.toggle('on',s.id===id))}
function endScr(title,p,btns){$('e-t').innerHTML=title;$('e-p').innerHTML=p;const b=$('e-b');b.innerHTML='';btns.forEach(x=>{const e=document.createElement('button');e.className='btn'+(x[2]?' g':'');e.textContent=x[0];e.onclick=x[1];b.appendChild(e)});show('s-end')}
const cards=$('cards');PR.forEach((p,i)=>{const d=document.createElement('div');d.className='card';d.innerHTML='<canvas width="140" height="170"></canvas><h3>'+p.n+'</h3><p>'+p.d+'</p>';d.onclick=()=>{sel=i;upCards()};cards.appendChild(d)});
const pcs=[...cards.querySelectorAll('canvas')].map(c=>c.getContext('2d'));
function upCards(){[...cards.children].forEach((d,i)=>d.classList.toggle('on',i===sel))}
function buildLv(){const g=$('lvs');g.innerHTML='';TH.forEach((T,i)=>{const b=document.createElement('button'),ok=i<unlocked;b.className='lv'+(ok?'':' lk');b.style.background='linear-gradient(135deg,'+T.sky[0]+','+T.sky[2]+')';b.innerHTML='<b>'+(i+1)+'</b>'+T.n+'<i>'+(ok?(BOSS.includes(i)?'Chefe: '+BN[i]:'Aventura'):'Bloqueada')+(rate[i]?'  '+'★'.repeat(rate[i]):'')+'</i>';if(ok)b.onclick=()=>startLv(i,0);g.appendChild(b)})}
function toMenu(){upW();chestUI();st='title';curMenu=-1;show('s-title');setMus(8);$('rec').textContent=best?'Recorde: '+best+' pontos':''}
function pauseT(){if(st==='play'&&gm!=='care'&&gm!=='petc'){st='pause';show('s-pause')}else if(st==='pause'){st='play';show('')}}
$('b-play').onclick=()=>{ia();setMus(8);st='sel';$('nm').value=pname;upCards();show('s-sel')};
$('b-back1').onclick=toMenu;
$('b-go').onclick=()=>{pname=($('nm').value.trim()||'Julia').slice(0,12);save();buildModes();st='mode';show('s-mode')};
$('b-back2').onclick=()=>{buildModes();st='mode';show('s-mode')};
$('b-res').onclick=pauseT;$('b-menu').onclick=()=>{setMus(8);toMenu()};
$('b-p').onclick=()=>{ia();pauseT()};$('b-m').onclick=()=>{ia();setM()};
addEventListener('pointerdown',ia);
addEventListener('blur',()=>{if(st==='play')pauseT()});
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'){if(e.key==='Enter')$('b-go').click();return}ia();const k=e.key.toLowerCase();
 if(k==='arrowleft'||k==='a')K.l=1;if(k==='arrowright'||k==='d')K.r=1;if(k==='arrowup'||k==='w')K.u=1;if(k==='arrowdown'||k==='s')K.d=1;if(k===' ')K.sp=1;if(st==='upg'&&'123'.includes(k)&&$('upc').children[+k-1])$('upc').children[+k-1].click();
 if(k===' '||k==='arrowup'||k==='w'){K.j=1;e.preventDefault()}
 if(k==='f'||k==='x'||k==='z'){K.a=1;if(!e.repeat)fire()}
 if(k==='p'||k==='escape')pauseT();if(k==='m')setM();
 if(k==='enter'){if(st==='title')$('b-play').click();else if(st==='over'||st==='win'){const b=$('e-b').firstChild;if(b)b.click()}}});
addEventListener('keyup',e=>{const k=e.key.toLowerCase();
 if(k==='arrowleft'||k==='a')K.l=0;if(k==='arrowright'||k==='d')K.r=0;if(k==='arrowup'||k==='w')K.u=0;if(k==='arrowdown'||k==='s')K.d=0;if(k===' ')K.sp=0;
 if(k===' '||k==='arrowup'||k==='w')K.j=0;if(k==='f'||k==='x'||k==='z')K.a=0});
document.querySelectorAll('#pad button').forEach(b=>{const k=b.dataset.k;
 b.addEventListener('pointerdown',e=>{e.preventDefault();ia();K[k]=1;if(k==='j')K.sp=1;b.classList.add('on');if(k==='a')fire()});
 ['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>{K[k]=0;if(k==='j')K.sp=0;b.classList.remove('on')}))});
/* ===== v5: loja, conquistas, config, PWA, Arena Mágica, Cristais ===== */
const MENUS=['title','sel','lv','mode','shop','ach','set','how','cart','inst'];
let gm='plat',deferred=null,bodyCls='',shopTab='dr',dd='',sk=0,ms={d:'',b:{},ok:[0,0,0]},A={},M={},JX=0,JY=0,jid=null,jo=null,bq=[],bb=0;
const S0=()=>({kills:0,coins:0,orbs:0,deaths:0,done:0,buys:0,cmb:0,bm:0,lv:0,nh:0,t3:0,pr:0,aw:0,ml:0,mc:0,pet:0,mem:0,rain:0,rs:0,fly:0,snk:0,chest:0,tr:0,care:0,pcare:0});
S=S0();
const TUT=[[40,'Setas ou A/D andam · Espaço pula'],[700,'Pegue as bolinhas 🔥 para ter energia'],[1300,'Aperte F (ou o botão Fogo) para atirar'],[2100,'Pule nos monstros ou queime-os!']];
const SHOP={
dr:{n:'Vestidos',it:[{n:'Padrão',p:0},{n:'Rainha Dourada',p:150,c:{d0:'#ffe27a',d1:'#e0a010',tr:'#fff8dc',sh:'#c98a00'}},{n:'Noite Estrelada',p:200,c:{d0:'#8a7af0',d1:'#2a2a7a',tr:'#d8d8ff',sh:'#ffd23f'}},{n:'Sakura',p:180,c:{d0:'#ffd6e4',d1:'#ff8ab0',tr:'#ffffff',sh:'#ff6a9a'}},{n:'Esmeralda',p:220,c:{d0:'#5fe0b0',d1:'#0f8a62',tr:'#e8fff4',sh:'#0f8a62'}},{n:'Vermelho Real',p:260,c:{d0:'#ff6a7a',d1:'#b0102a',tr:'#fff0f0',sh:'#ffd23f'}},{n:'Aurora Boreal',p:280,c:{d0:'#7af0d0',d1:'#7a5ae8',tr:'#e8fff8',sh:'#7a5ae8'}},{n:'Morango Doce',p:200,c:{d0:'#ff9ab0',d1:'#e0245e',tr:'#fff0f4',sh:'#e0245e'}},{n:'Oceano Profundo',p:240,c:{d0:'#6ac8ff',d1:'#0a4a9a',tr:'#e0f4ff',sh:'#0a4a9a'}},{n:'Pôr do Sol',p:300,c:{d0:'#ffd06a',d1:'#ff4a6a',tr:'#fff4e0',sh:'#ff4a6a'}}]},
hr:{n:'Cabelos',it:[{n:'Padrão',p:0},{n:'Loiro Solar',p:120,c:{h0:'#ffe9a0',h1:'#d9a53a'}},{n:'Ruivo Fogo',p:120,c:{h0:'#e8602a',h1:'#8a2a10'}},{n:'Rosa Chiclete',p:160,c:{h0:'#ffb0d8',h1:'#e0509a'}},{n:'Azul Oceano',p:160,c:{h0:'#6ab8ff',h1:'#1f5fb0'}},{n:'Roxo Místico',p:180,c:{h0:'#b58cff',h1:'#5a2aa8'}},{n:'Prata Lunar',p:200,c:{h0:'#f6f6ff',h1:'#a8a8c8'}},{n:'Verde Menta',p:160,c:{h0:'#b0ffd8',h1:'#3ab88a'}},{n:'Turquesa',p:160,c:{h0:'#7af0f0',h1:'#1a9ab0'}},{n:'Dourado Real',p:220,c:{h0:'#ffd96a',h1:'#b8801a'}},{n:'Vinho',p:180,c:{h0:'#c0407a',h1:'#5a1038'}}]},
cr:{n:'Coroas',it:[{n:'Padrão',p:0},{n:'Tiara de Safira',p:150,c:{cs:1,cr:'#e6eef8',gm:'#3f8cff'}},{n:'Coroa de Flores',p:180,c:{cs:2,cr:'#7ed36a',gm:'#ff7ab0'}},{n:'Coroa Real',p:300,c:{cs:3,cr:'#ffd23f',gm:'#e0245e'}},{n:'Coroa de Cristal',p:350,c:{cs:3,cr:'#bfeaff',gm:'#ffffff'}},{n:'Tiara Rosa',p:170,c:{cs:1,cr:'#ffd0e8',gm:'#ff4f9a'}},{n:'Coroa Gelada',p:320,c:{cs:3,cr:'#a8e8ff',gm:'#3f8cff'}}]},
ac:{n:'Acessórios',it:[{n:'Nenhum',p:0},{n:'Laço de Seda',p:100,c:{acc:'bow'},e:'🎀'},{n:'Capa Real',p:250,c:{acc:'cape'},e:'🧣'},{n:'Asas de Fada',p:300,c:{acc:'wings'},e:'🧚'},{n:'Auréola Estelar',p:350,c:{acc:'halo'},e:'✨'},{n:'Colar de Pérolas',p:120,c:{acc:'pearl'},e:'📿'},{n:'Óculos de Sol',p:150,c:{acc:'shades'},e:'🕶️'}]},
pt:{n:'Bichinhos',it:[{n:'Nenhum',p:0},{n:'Coelhinho',p:0,e:'🐰'},{n:'Gatinho',p:250,e:'🐱'},{n:'Dragãozinho',p:350,e:'🐲'},{n:'Fada Amiga',p:400,e:'🧚'},{n:'Pintinho',p:150,e:'🐥'},{n:'Unicórnio',p:500,e:'🦄'},{n:'Raposinha',p:300,e:'🦊'},{n:'Cachorrinho',p:0,e:'🐶'},{n:'Panda',p:350,e:'🐼'},{n:'Hamster',p:180,e:'🐹'}]},
sp:{n:'Sapatos',it:[{n:'Padrão',p:0},{n:'Sapatilha Dourada',p:80,c:{sh:'#e0a010'}},{n:'Sapato de Cristal',p:150,c:{sh:'#9ad8ff'}},{n:'Botas Vermelhas',p:120,c:{sh:'#d01a3a'}},{n:'Tênis Neon',p:140,c:{sh:'#39ff88'}},{n:'Sapatilha Roxa',p:100,c:{sh:'#8a4ad8'}}]},
wd:{n:'Varinhas',it:[{n:'Varinha Dourada',p:0},{n:'Varinha de Rosa',p:150,c:{wd:'#ff7ab8'}},{n:'Varinha de Gelo',p:150,c:{wd:'#9ad8ff'}},{n:'Varinha Esmeralda',p:180,c:{wd:'#5fe08a'}},{n:'Varinha Arco-íris',p:300,c:{wd:'rainbow'}}]},
rs:{n:'Rastros',it:[{n:'Nenhum',p:0,e:'–'},{n:'Corações',p:250,e:'💕'},{n:'Estrelas',p:250,e:'⭐'},{n:'Pétalas',p:200,e:'🌸'},{n:'Arco-íris',p:350,e:'🌈'},{n:'Faíscas',p:300,e:'🔥'}]},
fx:{n:'Fogo',it:[{n:'Fogo Clássico',p:0,f:['255,150,40','255,205,70','255,110,220']},{n:'Chama Azul',p:200,f:['70,150,255','120,210,255','200,140,255']},{n:'Fogo Verde',p:200,f:['80,200,90','170,240,100','60,230,200']},{n:'Chama Dourada',p:250,f:['255,190,40','255,230,110','255,255,200']},{n:'Fogo Rosa',p:250,f:['255,100,170','255,150,210','255,220,240']},{n:'Chama Roxa',p:220,f:['170,80,255','210,140,255','255,180,255']},{n:'Fogo Branco',p:300,f:['255,255,255','230,240,255','200,220,255']}]}
};
const FCS=()=>SHOP.fx.it[eq.fx].f,FHX=()=>FCS().map(s=>'rgb('+s+')');
const cpal=i=>Object.assign({},PR[i].pal,...['dr','hr','cr','ac','sp','wd'].map(k=>(SHOP[k].it[eq[k]]||{}).c||{}));
const PT={x:0,y:0};

const TG=()=>gm==='arena'?A:P;
function back(p,run,air){
 if(p.acc==='wings'){ctx.save();ctx.translate(-4,-33);const fl=Math.sin(t*.25)*.2+(air?.25:0);ctx.globalAlpha=.85;
  [[-.9-fl,20,9],[-.2-fl*.6,15,7]].forEach(w=>{ctx.save();ctx.rotate(w[0]);ctx.fillStyle=rg(-w[1]*.6,0,1,w[1],'rgba(255,255,255,.95)','rgba(160,225,255,.5)');ctx.beginPath();ctx.ellipse(-w[1]*.6,0,w[1],w[2],0,0,7);ctx.fill();ctx.restore()});ctx.restore()}
 else if(p.acc==='cape'){const sw=Math.sin(t*.12)*2+(run?4:0)+(air?3:0);ctx.fillStyle=lgv(-34,-6,'#e0245e','#7a0a2a');ctx.beginPath();ctx.moveTo(-3,-34);ctx.lineTo(4,-34);ctx.quadraticCurveTo(-8-sw,-20,-14-sw*1.5,-4);ctx.lineTo(-4-sw*.5,-6);ctx.quadraticCurveTo(-2,-18,-3,-34);ctx.fill();ctx.strokeStyle='#ffd23f';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-14-sw*1.5,-4);ctx.lineTo(-4-sw*.5,-6);ctx.stroke()}}
function crown(p){const cs=p.cs||0;ctx.fillStyle=p.cr;ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=.8;ctx.beginPath();
 if(cs===0){ctx.moveTo(-7,-51);ctx.lineTo(-7.5,-57.5);ctx.lineTo(-3.5,-54.5);ctx.lineTo(0,-61);ctx.lineTo(3.5,-54.5);ctx.lineTo(7.5,-57.5);ctx.lineTo(7,-51);ctx.closePath();ctx.fill();ctx.stroke();circ(0,-55.5,1.7,p.gm);circ(-5.2,-54.5,1,'#7ad7ff');circ(5.2,-54.5,1,'#7ad7ff')}
 else if(cs===1){ctx.moveTo(-9,-48);ctx.quadraticCurveTo(0,-60,9,-48);ctx.lineTo(8,-50);ctx.quadraticCurveTo(0,-57,-8,-50);ctx.closePath();ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(0,-57);ctx.lineTo(3,-54);ctx.lineTo(0,-51);ctx.lineTo(-3,-54);ctx.closePath();ctx.fillStyle=p.gm;ctx.fill();glow(0,-54,6,'200,230,255',.5)}
 else if(cs===2){ctx.strokeStyle=p.cr;ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(-9,-50);ctx.quadraticCurveTo(0,-53,9,-50);ctx.stroke();for(let i=-2;i<=2;i++){const x=i*4.2,y=-51-(2-Math.abs(i))*1.2;circ(x,y,2.6,i%2?p.gm:'#fff');circ(x,y,1,'#ffd23f')}}
 else{ctx.moveTo(-8,-50);ctx.lineTo(-9,-60);ctx.lineTo(-4.5,-55);ctx.lineTo(-2,-62);ctx.lineTo(0,-55.5);ctx.lineTo(2,-62);ctx.lineTo(4.5,-55);ctx.lineTo(9,-60);ctx.lineTo(8,-50);ctx.closePath();ctx.fill();ctx.stroke();circ(0,-52.5,1.8,p.gm);circ(-5,-52.5,1.2,p.gm);circ(5,-52.5,1.2,p.gm);circ(-2,-61.5,1,'#fff');circ(2,-61.5,1,'#fff')}}
const p_wd=p=>p.wd==='rainbow'?'hsl('+((t*6)%360)+',90%,62%)':(p.wd||'#ffd23f');
function front(p){if(p.acc==='bow'){ctx.fillStyle=p.sh;ctx.beginPath();ctx.moveTo(-8,-48);ctx.lineTo(-15,-53);ctx.lineTo(-15,-43);ctx.closePath();ctx.moveTo(-8,-48);ctx.lineTo(-1,-53);ctx.lineTo(-1,-43);ctx.closePath();ctx.fill();circ(-8,-48,2.4,'#fff')}
 else if(p.acc==='pearl'){for(let i=-3;i<=3;i++)circ(i*1.7,-32.6+Math.abs(i)*.35,1.15,'#fff')}
 else if(p.acc==='shades'){ctx.fillStyle='rgba(20,10,30,.9)';ctx.beginPath();ctx.ellipse(1.6,-37,3.4,3,0,0,7);ctx.ellipse(8,-37,3.4,3,0,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.5)';ctx.fillRect(.4,-38.4,1.6,.8);ctx.fillRect(6.8,-38.4,1.6,.8)}
 else if(p.acc==='halo'){for(let i=0;i<4;i++){const a=t*.05+i*1.57;star(Math.cos(a)*11,-67+Math.sin(a)*3,2.8,'#ffe27a')}}}

/* ----- dados salvos ----- */
function load(){try{const d=JSON.parse(localStorage.getItem('jw4')||'{}');unlocked=d.u||1;best=d.b||0;rate=d.r||rate;pname=d.n||'Julia';sel=d.s||0;wallet=d.w||0;own=d.o||[];eq=Object.assign(eq,d.e||{});S=Object.assign(S0(),d.S||{});AU=d.A||{};vol=Object.assign(vol,d.v||{});tutDone=d.t||0;bestA=d.ba||0;dd=d.dd||'';sk=d.sk||0;ms=d.ms||ms;chd=d.chd||'';cst=Object.assign(cst,d.cst||{});pcr=d.pcr||{};musPick=d.mp===undefined?'auto':d.mp}catch(e){}}
function save(){try{stamp();localStorage.setItem('jw4',JSON.stringify({u:unlocked,b:best,n:pname,s:sel,r:rate,w:wallet,o:own,e:eq,S,A:AU,v:vol,t:tutDone,ba:bestA,dd,sk,ms,chd,cst,pcr,mp:musPick}))}catch(e){}}
const upW=()=>{$('w1').textContent=wallet};
function applyVol(){if(MB){MB.gain.value=.55*vol.m;SB.gain.value=.55*vol.s}}

/* ----- conquistas ----- */
const AD=[
['first','👑','Primeiros Passos','Termine uma fase da Aventura',25,s=>s.done>=1],
['st100','⭐','Caçadora de Estrelas','Colete 100 estrelas',30,s=>s.coins>=100],
['st1000','🌟','Tesouro Real','Colete 1000 estrelas',150,s=>s.coins>=1000],
['k50','👾','Domadora de Monstros','Derrote 50 monstros',40,s=>s.kills>=50],
['k300','💀','Terror dos Monstros','Derrote 300 monstros',120,s=>s.kills>=300],
['boss1','🐉','Derrubou o Chefe','Derrote um chefe',50,s=>s.bm>0],
['boss3','👸','Rainha dos Chefes','Derrote os 4 chefes da Aventura',150,s=>(s.bm&15)===15],
['orb50','🔥','Mestre do Fogo','Pegue 50 bolinhas de fogo',40,s=>s.orbs>=50],
['nohit','🛡️','Intocável','Termine uma fase sem tomar dano',60,s=>s.nh>=1],
['three','🏅','Perfeccionista','Ganhe 3 estrelas em uma fase',60,s=>s.t3>=1],
['cmb5','💥','Combo Mágico','Faça um combo x5 na Aventura',50,s=>s.cmb>=5],
['all','🏰','Conquistadora do Reino','Termine as 12 fases',250,s=>s.lv===4095],
['shop3','👗','Fashionista','Compre 3 itens na loja',50,s=>s.buys>=3],
['pr3','🎭','Três Princesas','Vença fases com as 3 princesas',80,s=>s.pr===7],
['pet','🐾','Melhor Amigo','Compre um bichinho na loja',40,s=>s.pet>=1],
['mem3','🃏','Boa Memória','Chegue ao nível 3 da Memória Mágica',40,s=>s.mem>=3],
['mem6','🧠','Mente de Princesa','Chegue ao nível 6 da Memória Mágica',100,s=>s.mem>=6],
['rain1','⭐','Chuva de Ouro','Faça 500 pontos na Chuva de Estrelas',50,s=>s.rain>=500],
['rain2','🌠','Rainha da Chuva','Faça 1500 pontos na Chuva de Estrelas',120,s=>s.rain>=1500],
['m10','💠','Cristal Supremo','Chegue ao nível 10 dos Cristais',150,s=>s.ml>=10],
['stk','🔥','Fiel ao Reino','Jogue 3 dias seguidos',60,s=>sk>=3],
['fly10','🧚','Fada Veloz','Passe 10 cristais no Voo da Fada',50,s=>s.fly>=10],
['fly30','🌈','Rainha dos Céus','Passe 30 cristais no Voo da Fada',130,s=>s.fly>=30],
['snk15','🐍','Cobrinha Real','Faça 15 pontos na Cobrinha Mágica',50,s=>s.snk>=15],
['snk40','🐲','Serpente Lendária','Faça 40 pontos na Cobrinha Mágica',130,s=>s.snk>=40],
['chest','🎁','Presente de Hoje','Abra o baú diário',20,s=>s.chest>=1],
['trail','✨','Rastro de Estrelas','Compre um rastro na loja',40,s=>s.tr>=1],
['care50','🎀','Mãe de Princesa','Cuide da princesa 50 vezes',60,s=>s.care>=50],
['pcare30','🐾','Amiga dos Bichos','Cuide dos bichinhos 30 vezes',60,s=>s.pcare>=30],
['ar5','💥','Aquecimento','Chegue à onda 5 na Arena',40,s=>s.aw>=5],
['ar10','⚔️','Sobrevivente da Arena','Chegue à onda 10 na Arena',100,s=>s.aw>=10],
['ar15','🌋','Lenda da Arena','Chegue à onda 15 na Arena',200,s=>s.aw>=15],
['m5','💎','Mestre dos Cristais','Chegue ao nível 5 dos Cristais',80,s=>s.ml>=5],
['mc4','🌈','Cascata','Faça uma cascata de 4 combos nos Cristais',70,s=>s.mc>=4]];
function chk(){MS.forEach((m,i)=>{if(ms.ok&&!ms.ok[i]&&S[m[0]]-(ms.b[m[0]]||0)>=m[2]){ms.ok[i]=1;wallet+=m[3];banner(['m','📅','Missão: '+m[1],'',m[3]],'Missão cumprida');save();sfx('heart')}});for(const a of AD)if(!AU[a[0]]&&a[5](S)){AU[a[0]]=1;wallet+=a[4];banner(a,'Conquista');save();sfx('heart')}}
function banner(a,lb){bq.push([a,lb]);if(!bb)nextB()}
function nextB(){const q=bq.shift();if(!q){bb=0;return}bb=1;$('ban').innerHTML=q[0][1]+' <small>'+q[1]+'</small> <b>'+q[0][2]+'</b><i>+'+q[0][4]+' ★</i>';$('ban').classList.add('on');setTimeout(()=>{$('ban').classList.remove('on');setTimeout(nextB,450)},3200)}
function openAch(){st='ach';const g=$('achs');g.innerHTML='';let n=0;AD.forEach(a=>{const ok=AU[a[0]];if(ok)n++;const d=document.createElement('div');d.className='ac'+(ok?'':' lk');d.innerHTML='<b>'+a[1]+'</b><div><h4>'+a[2]+'</h4><p>'+a[3]+'</p><span>'+(ok?'Conquistada':'+'+a[4]+' ★')+'</span></div>';g.appendChild(d)});$('acn').textContent=n+'/'+AD.length;$('mis').innerHTML='<b>Missões do dia</b> · '+MS.map((m,i)=>(ms.ok[i]?'✅ ':'⬜ ')+m[1]+' ('+Math.min(m[2],S[m[0]]-(ms.b[m[0]]||0))+'/'+m[2]+', +'+m[3]+'★)').join(' · ')+'<br>Totais: '+S.coins+' estrelas · '+S.kills+' monstros · '+S.orbs+' bolinhas de fogo · sequência: '+sk+' dia(s)';show('s-ach')}

/* ----- loja ----- */
function openShop(){st='shop';show('s-shop');shopUI()}
function shopUI(){$('wal').textContent='★ '+wallet;const tabs=$('tabs');tabs.innerHTML='';
 Object.keys(SHOP).forEach(k=>{const b=document.createElement('button');b.className='tab'+(k===shopTab?' on':'');b.textContent=SHOP[k].n;b.onclick=()=>{shopTab=k;shopUI()};tabs.appendChild(b)});
 const g=$('items');g.innerHTML='';
 SHOP[shopTab].it.forEach((it,i)=>{const id=shopTab+i,has=!it.p||own.includes(id),on=eq[shopTab]===i,c=it.c||{},d=document.createElement('div');d.className='it'+(on?' on':'');
  let sw='#ffffff44',em='';
  if(shopTab==='dr')sw='linear-gradient(135deg,'+(c.d0||'#ff93c8')+','+(c.d1||'#ff4f9a')+')';
  else if(shopTab==='hr')sw='linear-gradient(135deg,'+(c.h0||'#2a2740')+','+(c.h1||'#050509')+')';
  else if(shopTab==='cr'){sw=c.cr||'#ffd23f';em='♛'}
  else if(shopTab==='ac'||shopTab==='pt'||shopTab==='rs')em=it.e||'–';
  else if(shopTab==='sp')sw=c.sh||'#ff3d8f';
  else if(shopTab==='wd')sw=c.wd==='rainbow'?'linear-gradient(135deg,#ff6a6a,#ffd23f,#5fe08a,#6ab8ff,#b58cff)':(c.wd||'#ffd23f');
  else sw='linear-gradient(135deg,rgb('+it.f[0]+'),rgb('+it.f[2]+'))';
  d.innerHTML='<div class="sw" style="background:'+sw+'">'+em+'</div><b>'+it.n+'</b><span>'+(on?'Equipado':has?'Equipar':'★ '+it.p)+'</span>';
  d.onclick=()=>{if(on)return;if(has){eq[shopTab]=i;save();sfx('cp');shopUI()}else if(wallet>=it.p){wallet-=it.p;own.push(id);S.buys++;if(shopTab==='pt')S.pet=1;if(shopTab==='rs')S.tr=1;eq[shopTab]=i;save();sfx('heart');shopUI();chk()}else{sfx('empty');$('smsg').textContent='Faltam '+(it.p-wallet)+' estrelas — jogue mais para juntar!'}};
  g.appendChild(d)});$('smsg').textContent=''}

/* ----- configurações / PWA / tela cheia / controle ----- */
function setUI(){$('vm').value=vol.m;$('vs').value=vol.s}
function fs(){const d=document,e=d.documentElement;try{if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d)}else{const r=(e.requestFullscreen||e.webkitRequestFullscreen).call(e);if(r&&r.then)r.then(()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(x){}}).catch(()=>{})}}catch(x){}}
const gpv={};
function gp(){const g=navigator.getGamepads?navigator.getGamepads():[];let p=null;for(const x of g)if(x){p=x;break}if(!p)return;
 const ax=p.axes[0]||0,ay=p.axes[1]||0,b=i=>p.buttons[i]&&p.buttons[i].pressed;
 const n={l:ax<-.4||b(14),r:ax>.4||b(15),u:ay<-.4||b(12),d:ay>.4||b(13),j:b(0),sp:b(0)||b(5),a:b(2)||b(1)||b(7)};
 for(const k in n)if(n[k]!==gpv[k]){gpv[k]=n[k];K[k]=n[k]?1:0;if(k==='a'&&n[k])fire();if(k==='j'&&n[k])ia()}
 if(b(9)&&!gpv.st){gpv.st=1;pauseT()}else if(!b(9))gpv.st=0}
function setPad(){const a=document.querySelector('#pad [data-k=a]'),j=document.querySelector('#pad [data-k=j]');if(a)a.textContent=gm==='arena'?'💥 Nova':'🔥 Fogo';if(j)j.textContent=gm==='arena'?'Dash':'Pular'}

/* ----- ARENA MÁGICA ----- */
const UP=[['spd','⚡','Disparo Veloz','Atira bem mais rápido',4],['dmg','🔥','Fogo Intenso','+1 de dano por tiro',4],['multi','✨','Tiro Múltiplo','+1 projétil por disparo',3],['pierce','🌠','Tiro Perfurante','Atravessa +1 monstro',3],['orbit','🔮','Orbes Guardiãs','+1 orbe de fogo girando',4],['mag','🧲','Ímã de Estrelas','Coleta de mais longe',3],['nova','💥','Nova Maior','Nova com mais alcance e dano',3],['hp','💖','Vida Extra','+1 vida máxima e cura 2',4]];
const BNA=['Rei Gosma','Escorpião Real','Dragão do Vulcão','Bruxa da Tempestade'];
function arStart(){gm='arena';A={x:W/2,y:H/2+60,vx:0,vy:0,face:1,hp:5,mhp:5,inv:60,wave:0,kills:0,sc:0,stars:0,en:[],sh:[],eb:[],pk:[],cd:0,dash:0,dcd:0,ch:3,wk:0,fc2:0,ti:-1,clr:0,rest:0,q:0,qt:0,boss:0,bn:'',nv:null,up:{spd:0,dmg:0,multi:0,pierce:0,orbit:0,mag:0,nova:0,hp:0}};
 parts=[];pops=[];cam=0;jid=null;jo=null;JX=JY=0;st='play';show('');setMus(6);arWave()}
function arWave(){const a=A;a.wave++;const ti=((a.wave-1)/3|0)%12;if(ti!==a.ti){a.ti=ti;L=build(ti,1);th=TH[ti];mkCloud()}
 a.boss=a.wave%5===0;a.q=Math.min(34,a.boss?4+a.wave:4+a.wave*2);a.qt=40;a.clr=0;if(a.boss)arBoss();
 toast(a.boss?'⚠ Chefe da Arena!':'Onda '+a.wave);if(a.wave>S.aw)S.aw=a.wave}
function arBoss(){const e={k:'b',w:110,h:100,hp:60+A.wave*10,sp:.8,sc:1,x:W/2-55,y:-130,hf:0,bt:0,ot:0};e.mhp=e.hp;A.en.push(e);A.bn=BNA[((A.wave/5-1)|0)%4]}
function arSpawn(){const side=Math.random()*4|0,m=40;let x,y;if(side===0){x=Math.random()*W;y=-m}else if(side===1){x=Math.random()*W;y=H+m}else if(side===2){x=-m;y=Math.random()*H}else{x=W+m;y=Math.random()*H}
 const w=A.wave,r=Math.random();let e;
 if(w>=3&&r<.18)e={k:'w',sub:'t',w:58,h:48,hp:8+w,sp:.6,sc:1.7};
 else if(w>=2&&r<.38)e={k:'f',w:34,h:26,hp:1+(w/6|0),sp:1.9+w*.03,sc:1};
 else if(w>=4&&r<.52)e={k:'f',sub:'s',w:34,h:26,hp:3+(w/4|0),sp:.9,sc:1,fc:60+(Math.random()*60|0)};
 else e={k:'w',w:34,h:28,hp:2+(w/3|0),sp:1+w*.035,sc:1};
 e.x=x-e.w/2;e.y=y-e.h/2;e.mhp=e.hp;e.hf=0;e.ot=0;A.en.push(e)}
function arHit(e,d){if(e.dead)return;e.hp-=d;e.hf=6;if(e.hp<=0){e.dead=1;arKill(e);if(e.k==='b')for(const o of A.en)o.dead=1}}
function arKill(e){const a=A,cx=e.x+e.w/2,cy=e.y+e.h/2,b=e.k==='b';a.kills++;S.kills++;a.sc+=b?1000:10*(1+(a.wave/4|0));sfx(b?'boom':'stomp');
 emit(cx,cy,b?60:12,{c:[th.en,'#fff','#ffd23f'],v:b?6:3.4,l:b?70:26,s:b?4:3});if(b){shake=22;toast('Chefe derrotado!')}
 const ns=b?10:(Math.random()<.65?1:0);for(let i=0;i<ns;i++)a.pk.push({x:cx+(Math.random()-.5)*30,y:cy+(Math.random()-.5)*30,t:'s'});
 if(Math.random()<(b?1:.12))a.pk.push({x:cx,y:cy,t:'o'});if(Math.random()<.04||(b&&a.hp<a.mhp))a.pk.push({x:cx,y:cy,t:'h'})}
function arHurt(n){const a=A;if(a.inv>0||a.dash>0)return;a.hp-=n;a.inv=80;shake=10;sfx('hit');emit(a.x,a.y-20,10,{c:['#ff4f9a','#fff'],sh:'h',v:3,g:.05,l:36});if(a.hp<=0)arOver()}
function arNova(){const a=A;if(a.ch<4){sfx('empty');pop(a.x,a.y-80,'Nova precisa de 4 energia','#ffd0a0');return}a.ch-=4;const R=150+a.up.nova*50;sfx('boom');shake=14;a.nv={r:10,R,l:22};
 for(const e of a.en)if(!e.dead&&Math.hypot(e.x+e.w/2-a.x,e.y+e.h/2-a.y)<R+e.w/2)arHit(e,8+a.up.nova*4+a.up.dmg*2);
 a.eb=a.eb.filter(b=>Math.hypot(b.x-a.x,b.y-a.y)>R);emit(a.x,a.y-20,40,{c:['#ffd23f','#ff6a1a','#fff'],v:7,g:0,l:30,s:3.5})}
const arOb=i=>{const n=A.up.orbit,an=t*.07+i*6.283/n;return[A.x+Math.cos(an)*64,A.y-20+Math.sin(an)*50]};
function arUpd(){t++;const a=A,pr=PR[sel];if(mt>0)mt--;if(a.inv>0)a.inv--;if(a.cd>0)a.cd--;if(a.dcd>0)a.dcd--;
 let dx=(K.r-K.l)+JX,dy=(K.d-K.u)+JY;const m=Math.hypot(dx,dy);if(m>1){dx/=m;dy/=m}
 if(K.sp&&a.dcd<=0&&m>.1){a.dash=9;a.dcd=55;a.inv=Math.max(a.inv,14);sfx('dj');emit(a.x,a.y,10,{c:['#fff','#ffd23f'],sh:'s',v:2.5,g:0,l:20,s:3})}
 const spd=pr.sp*.95*(a.dash>0?2.6:1);if(a.dash>0)a.dash--;
 a.vx=dx*spd;a.vy=dy*spd;a.x=Math.max(24,Math.min(W-24,a.x+a.vx));a.y=Math.max(70,Math.min(H-26,a.y+a.vy));if(dx)a.face=dx>0?1:-1;if(m>.1){a.wk+=.3;trail(a.x,a.y-4)}
 let tg=null,bd=1e9;for(const e of a.en){if(e.dead)continue;const d=Math.hypot(e.x+e.w/2-a.x,e.y+e.h/2-(a.y-20));if(d<bd){bd=d;tg=e}}
 if(tg&&bd<540&&a.cd<=0){a.cd=Math.max(7,22-a.up.spd*4);const ang=Math.atan2(tg.y+tg.h/2-(a.y-20),tg.x+tg.w/2-a.x),n=1+a.up.multi;a.face=Math.cos(ang)>=0?1:-1;
  for(let i=0;i<n;i++){const o=(i-(n-1)/2)*.2;a.sh.push({x:a.x,y:a.y-20,vx:Math.cos(ang+o)*9.5,vy:Math.sin(ang+o)*9.5,r:7+a.up.dmg*1.5,dmg:1+a.up.dmg,pi:a.up.pierce,l:70,hit:[]})}
  if(++a.fc2%2===0)sfx('fire')}
 for(let i=a.sh.length-1;i>=0;i--){const s=a.sh[i];s.x+=s.vx;s.y+=s.vy;s.l--;let dead=s.l<=0||s.x<-20||s.x>W+20||s.y<-20||s.y>H+20;
  if(!dead)for(const e of a.en){if(e.dead||s.hit.includes(e))continue;if(Math.abs(s.x-(e.x+e.w/2))<s.r+e.w*e.sc/2&&Math.abs(s.y-(e.y+e.h/2))<s.r+e.h*e.sc/2){s.hit.push(e);arHit(e,s.dmg);if(s.pi>0)s.pi--;else{dead=true;break}}}
  if(dead){emit(s.x,s.y,4,{c:['#ffd23f','#ff8a30'],v:2,g:0,l:14,s:2});a.sh.splice(i,1)}}
 for(let i=0;i<a.up.orbit;i++){const o=arOb(i);for(const e of a.en)if(!e.dead&&e.ot<=0&&Math.hypot(e.x+e.w/2-o[0],e.y+e.h/2-o[1])<e.w*e.sc/2+14){arHit(e,2+a.up.dmg);e.ot=16}}
 if(a.q>0&&--a.qt<=0){arSpawn();a.q--;a.qt=Math.max(10,34-a.wave)}
 for(const e of a.en){if(e.dead)continue;if(e.hf>0)e.hf--;if(e.ot>0)e.ot--;const cx=e.x+e.w/2,cy=e.y+e.h/2,ex=a.x-cx,ey=a.y-20-cy,d=Math.hypot(ex,ey)||1;
  if(e.k==='b'){e.bt++;if(e.bt<120)e.y+=1.5;else{const rg2=e.hp<e.mhp/2?1.4:1;e.x+=ex/d*e.sp*rg2;e.y+=ey/d*e.sp*.6*rg2}
   if(e.bt>120&&e.bt%150===0){const n=e.hp<e.mhp/2?16:10;for(let i=0;i<n;i++){const an=i/n*6.283+e.bt*.01;a.eb.push({x:cx,y:cy+20,vx:Math.cos(an)*3,vy:Math.sin(an)*3,r:9})}sfx('boom')}
   if(e.bt>120&&e.bt%260===0)for(let i=0;i<3;i++)arSpawn()}
  else if(e.sub==='s'){const want=d>260?1:d<200?-1:0;e.x+=ex/d*e.sp*want;e.y+=ey/d*e.sp*want;if(--e.fc<=0){e.fc=110;a.eb.push({x:cx,y:cy,vx:ex/d*3.4,vy:ey/d*3.4,r:8})}}
  else{e.x+=ex/d*e.sp;e.y+=ey/d*e.sp}
  if(e.k!=='b'||e.bt>120){e.x=Math.max(-80,Math.min(W+80-e.w,e.x))}
  if(d<(e.w*e.sc+20)/2&&a.inv<=0)arHurt(e.k==='b'?2:1)}
 for(let i=a.eb.length-1;i>=0;i--){const b=a.eb[i];b.x+=b.vx;b.y+=b.vy;if(b.x<-40||b.x>W+40||b.y<-40||b.y>H+40){a.eb.splice(i,1);continue}
  if(Math.hypot(b.x-a.x,b.y-(a.y-20))<b.r+12){a.eb.splice(i,1);arHurt(1)}}
 const R=80+(eq.pt?40:0)+a.up.mag*60;for(let i=a.pk.length-1;i>=0;i--){const p=a.pk[i],d=Math.hypot(a.x-p.x,a.y-20-p.y);if(d<R&&d>1){p.x+=(a.x-p.x)/d*Math.min(d,6.5);p.y+=(a.y-20-p.y)/d*Math.min(d,6.5)}
  if(d<24){a.pk.splice(i,1);if(p.t==='s'){wallet++;S.coins++;a.stars++;a.sc+=5;sfx('star')}else if(p.t==='o'){a.ch=Math.min(10,a.ch+2);S.orbs++;sfx('orb')}else{a.hp=Math.min(a.mhp,a.hp+1);sfx('heart')}}}
 a.en=a.en.filter(e=>!e.dead);
 if(!a.clr&&a.q<=0&&!a.en.length){a.clr=1;a.rest=70;if(a.boss){a.hp=a.mhp;pop(a.x,a.y-80,'Vida restaurada!','#ff9ab8')}else toast('Onda '+a.wave+' limpa!')}
 if(a.clr&&--a.rest<=0){a.clr=0;arUpg()}}
function arUpg(){const a=A,av=UP.filter(u=>a.up[u[0]]<u[4]);if(!av.length){arWave();return}
 const c=[];while(c.length<3&&av.length){c.push(av.splice(Math.random()*av.length|0,1)[0])}
 st='upg';const box=$('upc');box.innerHTML='';
 c.forEach((u,i)=>{const d=document.createElement('div');d.className='card up';d.innerHTML='<b style="font-size:4.5cqw">'+u[1]+'</b><h3>'+u[2]+'</h3><p>'+u[3]+'<br>nível '+(a.up[u[0]]+1)+'/'+u[4]+' · tecla '+(i+1)+'</p>';
  d.onclick=()=>{if(st!=='upg')return;a.up[u[0]]++;if(u[0]==='hp'){a.mhp++;a.hp=Math.min(a.mhp,a.hp+2)}st='play';show('');sfx('orb');arWave()};box.appendChild(d)});show('s-up')}
const toModes=()=>{gm='plat';curMenu=-1;setMus(8);buildModes();st='mode';show('s-mode')};
function arOver(){st='over';S.deaths++;sfx('over');setMus(-1);const a=A;bestA=Math.max(bestA,a.wave);S.aw=Math.max(S.aw,a.wave);const bonus=a.wave*3;wallet+=bonus;save();
 endScr('Fim da Arena!','Você chegou à <b>onda '+a.wave+'</b> e derrotou <b>'+a.kills+'</b> monstros.<br>★ '+a.stars+' coletadas (+'+bonus+' de bônus) · Recorde: onda '+bestA,[['Jogar de novo',arStart],['Modos',toModes,1]])}
function drawArena(){const a=A,T=th;let g=ctx.createRadialGradient(W/2,H/2,40,W/2,H/2,640);g.addColorStop(0,T.gr[1]);g.addColorStop(1,T.gr[3]);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 ctx.strokeStyle='rgba(255,255,255,.06)';ctx.lineWidth=1;ctx.beginPath();for(let x=0;x<=W;x+=60){ctx.moveTo(x,0);ctx.lineTo(x,H)}for(let y=0;y<=H;y+=60){ctx.moveTo(0,y);ctx.lineTo(W,y)}ctx.stroke();
 for(let i=0;i<46;i++){ctx.fillStyle='rgba(255,255,255,'+(.04+.06*hs(i+3))+')';ctx.beginPath();ctx.arc(hs(i)*W,hs(i+50)*H,2+hs(i+9)*5,0,7);ctx.fill()}
 ctx.strokeStyle=T.pl[1];ctx.lineWidth=6;ctx.globalAlpha=.55;ctx.beginPath();ctx.roundRect(8,50,W-16,H-58,24);ctx.stroke();ctx.globalAlpha=1;
 for(const p of a.pk){if(p.t==='s'){glow(p.x,p.y,16,'255,220,80',.4);star(p.x,p.y+Math.sin(t*.1+p.x)*2,9,'#ffd23f')}else if(p.t==='o')orbDraw(p.x,p.y,.8);else{glow(p.x,p.y,18,'255,60,110',.4);heart(p.x,p.y,11,'#ff2d6f')}}
 if(a.nv){a.nv.r+=(a.nv.R-a.nv.r)*.25;a.nv.l--;ctx.strokeStyle='rgba(255,210,90,'+Math.max(0,a.nv.l/22)+')';ctx.lineWidth=10;ctx.beginPath();ctx.arc(a.x,a.y-20,a.nv.r,0,7);ctx.stroke();glow(a.x,a.y-20,a.nv.r,'255,140,40',.25*Math.max(0,a.nv.l/22));if(a.nv.l<=0)a.nv=null}
 for(const e of a.en){if(e.dead)continue;const cx=e.x+e.w/2,cb=e.y+e.h;ctx.save();ctx.translate(cx,cb);ctx.scale(e.sc,e.sc);ctx.translate(-cx,-cb);if(e.sub==='s')glow(cx,e.y+e.h/2,26,'200,60,255',.35+.2*Math.sin(t*.2));drawEn(e);ctx.restore();
  if((e.sub==='t'||e.k==='b')&&e.hp<e.mhp){const bw=e.w*e.sc;ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(cx-bw/2,e.y-8*e.sc-6,bw,5);ctx.fillStyle='#ff5a8a';ctx.fillRect(cx-bw/2,e.y-8*e.sc-6,bw*e.hp/e.mhp,5)}}
 for(let i=0;i<a.up.orbit;i++){const o=arOb(i);orbDraw(o[0],o[1],.9)}
 if(!(a.inv>0&&Math.floor(t/4)%2)){ctx.save();ctx.translate(a.x,a.y);drawPrincess(cpal(sel),a.face,{ph:a.wk,run:Math.hypot(a.vx,a.vy)>.3?1:0,air:0,atk:a.cd>12?.8:0,hx:-a.vx*.4,hy:0,wp:1,wc:FCS()[Math.min(2,a.up.dmg)]});ctx.restore()}
 petDraw(a.x-a.face*38,a.y-24);ctx.font='600 14px Fredoka,sans-serif';ctx.textAlign='center';const nw=ctx.measureText(pname).width+18;ctx.fillStyle='rgba(40,0,30,.5)';ctx.beginPath();ctx.roundRect(a.x-nw/2,a.y-86,nw,20,10);ctx.fill();ctx.fillStyle='#fff';ctx.fillText(pname,a.x,a.y-71.5);
 for(const s of a.sh){const c=FCS()[Math.min(2,a.up.dmg)];glow(s.x,s.y,s.r*3,c,.5);ctx.fillStyle=rg(s.x,s.y,0,s.r,'#fff','rgb('+c+')');ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,7);ctx.fill()}
 for(const b of a.eb){glow(b.x,b.y,b.r*3,'200,60,255',.55);circ(b.x,b.y,b.r,'#8a2ad8');circ(b.x-2,b.y-2,b.r*.4,'#fff')}
 drawParts();drawWx();if(T.tint){ctx.fillStyle=T.tint;ctx.fillRect(0,0,W,H)}ctx.fillStyle=VG;ctx.fillRect(0,0,W,H);arHud()}
function arHud(){const a=A;
 pnl(10,10,196,60);const sp=Math.min(34,176/a.mhp);for(let i=0;i<a.mhp;i++)heart(26+i*sp,30,Math.min(12,sp*.38),i<a.hp?'#ff3b72':'rgba(255,255,255,.28)');txt('♛ '+pname,22,59,17,'#fff','left');
 pnl(W/2-120,10,240,36);txt('Onda '+a.wave+' · '+a.sc+' pts',W/2,36,20,'#fff');
 pnl(W-150,10,140,36);star(W-126,28,11,'#ffd23f');txt('× '+a.stars,W-106,36,20,'#fff','left');
 pnl(10,76,272,34);orbDraw(28,94,.62);for(let i=0;i<10;i++){ctx.fillStyle=i<a.ch?(a.ch>=4?'#ffe14a':'#ffb03a'):'rgba(255,255,255,.2)';ctx.beginPath();ctx.roundRect(46+i*15.5,86,12,16,4);ctx.fill()}txt(a.ch>=4?'NOVA!':'NOVA',210,98,13,'#fff','left');
 const b=a.en.find(e=>e.k==='b'&&!e.dead);if(b){ctx.fillStyle='rgba(40,8,50,.55)';ctx.beginPath();ctx.roundRect(W/2-170,52,340,22,11);ctx.fill();ctx.fillStyle=lgv(52,74,'#ff7ac0','#d6246e');ctx.beginPath();ctx.roundRect(W/2-167,55,Math.max(0,334*b.hp/b.mhp),16,8);ctx.fill();txt(a.bn,W/2,69,14,'#fff')}
 let n=0;for(const u of UP)if(a.up[u[0]]>0){txt(u[1]+a.up[u[0]],24+n*54,H-16,18,'#fff','left',3);n++}
 if(jo){ctx.globalAlpha=.35;circ(jo[0]-JX*60,jo[1]-JY*60,60,'#fff');ctx.globalAlpha=.6;circ(jo[0],jo[1],26,'#fff');ctx.globalAlpha=1}
 if(mt>0){ctx.globalAlpha=Math.min(1,mt/30);txt(msg,W/2,150,msg.length<26?34:24,'#fff','center',6);ctx.globalAlpha=1}}

/* ----- CRISTAIS MÁGICOS (3 em linha) ----- */
const GC=8,GR=8,CS=56,BX=440,BY=72;
const GCL=[['#ff9ab8','#e0245e'],['#fff0a0','#e0a010'],['#9ad8ff','#1f6fe0'],['#a0f0a0','#1f9a3a'],['#d8b0ff','#6a2ad8'],['#ffc080','#e0501a']];
const mg=()=>({t:Math.floor(Math.random()*6),s:0,ox:0,oy:0,sc:1});
function mFind(g){const mk=new Set(),sp=[];
 for(let r=0;r<GR;r++){let c=0;while(c<GC){const a=g[r*GC+c];if(!a||a.s===2){c++;continue}let n=1;while(c+n<GC&&g[r*GC+c+n]&&g[r*GC+c+n].s!==2&&g[r*GC+c+n].t===a.t)n++;if(n>=3){for(let k=0;k<n;k++)mk.add(r*GC+c+k);if(n>=4)sp.push([r*GC+c+(n>>1),a.t,n>=5?2:1])}c+=n}}
 for(let c=0;c<GC;c++){let r=0;while(r<GR){const a=g[r*GC+c];if(!a||a.s===2){r++;continue}let n=1;while(r+n<GR&&g[(r+n)*GC+c]&&g[(r+n)*GC+c].s!==2&&g[(r+n)*GC+c].t===a.t)n++;if(n>=3){for(let k=0;k<n;k++)mk.add((r+k)*GC+c);if(n>=4)sp.push([(r+(n>>1))*GC+c,a.t,n>=5?2:1])}r+=n}}
 return{mk,sp}}
function mMove(g){for(let r=0;r<GR;r++)for(let c=0;c<GC;c++){const i=r*GC+c;for(const j of [c<GC-1?i+1:-1,r<GR-1?i+GC:-1]){if(j<0)continue;if(g[i].s===2||g[j].s===2)return[i,j];[g[i],g[j]]=[g[j],g[i]];const ok=mFind(g).mk.size>0;[g[i],g[j]]=[g[j],g[i]];if(ok)return[i,j]}}return null}
function mBoard(){let g;do{g=[];for(let r=0;r<GR;r++)for(let c=0;c<GC;c++){let x;do{x=mg()}while((c>1&&g[r*GC+c-1].t===x.t&&g[r*GC+c-2].t===x.t)||(r>1&&g[(r-1)*GC+c].t===x.t&&g[(r-2)*GC+c].t===x.t));g.push(x)}}while(!mMove(g));return g}
function m3Start(lv){gm='m3';const ti=(lv-1)%12;L=build(ti,1);th=TH[ti];mkCloud();
 M={lv,mv:20,goal:1200+lv*650,sc:0,g:mBoard(),sel:null,ph:'idle',dl:0,cmb:0,idle:0,hint:null,a:0,b:0,force:null,drag:null};
 parts=[];pops=[];st='play';show('');setMus(2);toast('Nível '+lv+': faça '+M.goal+' pontos')}
function mSw(i,j){const a=M.g[i],b=M.g[j],dx=(j%GC-i%GC)*CS,dy=((j/GC|0)-(i/GC|0))*CS;M.g[i]=b;M.g[j]=a;a.ox=-dx;a.oy=-dy;b.ox=dx;b.oy=dy}
function mTry(i,j){if(M.ph!=='idle'||M.mv<=0)return;M.sel=null;M.drag=null;M.a=i;M.b=j;mSw(i,j);M.ph='swapped';M.idle=0;M.hint=null;sfx('jump')}
function m3Upd(){t++;const m=M;if(mt>0)mt--;let an=false;for(const c of m.g)if(c){c.ox*=.72;c.oy*=.72;if(Math.abs(c.ox)<.7)c.ox=0;if(Math.abs(c.oy)<.7)c.oy=0;if(c.ox||c.oy)an=true;if(c.sc<1)c.sc=Math.min(1,c.sc+.12)}
 if(m.dl>0){m.dl--;return}if(an)return;
 if(m.ph==='idle'){m.idle++;if(m.idle===320)m.hint=mMove(m.g);return}
 if(m.ph==='swapped'){const ga=m.g[m.a],gb=m.g[m.b];
  if(ga.s===2||gb.s===2){const o=ga.s===2?gb:ga,rb=ga.s===2?ga:gb;m.force=new Set();m.g.forEach((c,i)=>{if(c&&(c===rb||o.s===2||c.t===o.t))m.force.add(i)});m.mv--;m.cmb=0;m.ph='clear';sfx('boom')}
  else if(mFind(m.g).mk.size){m.mv--;m.cmb=0;m.ph='clear'}
  else{mSw(m.a,m.b);m.ph='back';sfx('empty')}return}
 if(m.ph==='back'){m.ph='idle';return}
 if(m.ph==='clear'){let mk,sp=[];if(m.force){mk=m.force;m.force=null}else{const f=mFind(m.g);mk=f.mk;sp=f.sp}
  if(!mk.size){m.ph='check';return}
  const q=[...mk];while(q.length){const i=q.pop(),c=m.g[i];if(c&&c.s===1){const r=i/GC|0,cc=i%GC;for(let y=r-1;y<=r+1;y++)for(let x=cc-1;x<=cc+1;x++)if(y>=0&&y<GR&&x>=0&&x<GC){const k=y*GC+x;if(!mk.has(k)){mk.add(k);q.push(k)}}}}
  m.cmb++;S.mc=Math.max(S.mc,m.cmb);const pts=Math.round(mk.size*10*(1+(m.cmb-1)*.5));m.sc+=pts;
  let sx=0,sy=0;mk.forEach(i=>{const c=m.g[i];if(!c)return;const x=BX+(i%GC)*CS+CS/2,y=BY+(i/GC|0)*CS+CS/2;sx+=x;sy+=y;emit(x,y,6,{c:GCL[c.t%6],v:3,l:26,s:3,sh:'s'});m.g[i]=null});
  pop(sx/mk.size,sy/mk.size,'+'+pts+(m.cmb>1?'  combo x'+m.cmb:''),'#ffd23f');sfx(m.cmb>1?'orb':'star');if(m.cmb>2)shake=6;
  for(const k of sp)if(m.g[k[0]]===null){const c=mg();c.t=k[2]===2?6:k[1];c.s=k[2];c.sc=.2;m.g[k[0]]=c}
  m.ph='fall';m.dl=10;return}
 if(m.ph==='fall'){for(let c=0;c<GC;c++){let w=GR-1;for(let r=GR-1;r>=0;r--){const g=m.g[r*GC+c];if(g){if(w!==r){m.g[w*GC+c]=g;m.g[r*GC+c]=null;g.oy=-(w-r)*CS}w--}}
   for(let r=w;r>=0;r--){const g=mg();g.oy=-(w+1)*CS;m.g[r*GC+c]=g}}
  m.ph='clear';m.dl=6;return}
 if(m.ph==='check'){m.cmb=0;if(m.sc>=m.goal){m3Win();return}if(m.mv<=0){m3Lose();return}
  if(!mMove(m.g)){m.g=mBoard();m.g.forEach(c=>c.sc=.2);pop(BX+GC*CS/2,BY+GC*CS/2,'Embaralhando!','#fff')}
  m.ph='idle';m.idle=0}}
function m3Win(){const m=M;st='over';sfx('win');S.ml=Math.max(S.ml,m.lv);const bonus=15+m.lv*5+m.mv*3;wallet+=bonus;save();emit(W/2,H/2,60,{c:['#ffd23f','#ff6ad0','#fff','#7ad7ff'],sh:'s',v:6,g:.1,l:80,s:4});
 endScr('Nível '+m.lv+' concluído!','<b>'+m.sc+'</b> pontos · sobraram <b>'+m.mv+'</b> movimentos<br>+'+bonus+' ★ na carteira',[['Próximo nível',()=>m3Start(m.lv+1)],['Modos',toModes,1]])}
function m3Lose(){const m=M;st='over';sfx('over');save();endScr('Acabaram os movimentos','Você fez <b>'+m.sc+'</b> de <b>'+m.goal+'</b> pontos.',[['Tentar de novo',()=>m3Start(m.lv)],['Modos',toModes,1]])}
function drawGem(ty,x,y,r,s){ctx.save();ctx.translate(x,y);const cl=GCL[ty]||['#fff','#888'];
 if(s===1)glow(0,0,r*2,'255,150,40',.45+.2*Math.sin(t*.2));if(s===2)glow(0,0,r*2.1,'255,255,255',.5);
 ctx.fillStyle=s===2?rg(-r*.3,-r*.3,1,r*1.4,'#fff','hsl('+((t*5)%360)+',95%,62%)'):rg(-r*.3,-r*.35,1,r*1.5,cl[0],cl[1]);ctx.strokeStyle='rgba(40,0,50,.55)';ctx.lineWidth=2;ctx.beginPath();
 const k=s===2?1:ty;
 if(k===0){ctx.moveTo(0,r*.9);ctx.bezierCurveTo(-r*1.5,-r*.1,-r*.9,-r*1.1,0,-r*.4);ctx.bezierCurveTo(r*.9,-r*1.1,r*1.5,-r*.1,0,r*.9)}
 else if(k===1){for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.5:r*1.1;ctx.lineTo(Math.cos(a)*q,Math.sin(a)*q)}ctx.closePath()}
 else if(k===2){ctx.moveTo(0,-r*1.1);ctx.lineTo(r*.95,0);ctx.lineTo(0,r*1.1);ctx.lineTo(-r*.95,0);ctx.closePath()}
 else if(k===3){for(let i=0;i<6;i++){const a=i*Math.PI/3+Math.PI/6;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}ctx.closePath()}
 else if(k===4){for(let i=0;i<5;i++){const a=-Math.PI/2+i*1.2566;ctx.lineTo(Math.cos(a)*r*1.05,Math.sin(a)*r*1.05)}ctx.closePath()}
 else{ctx.moveTo(0,-r*1.2);ctx.bezierCurveTo(r*.9,-r*.3,r*1.1,r*.5,0,r*1.0);ctx.bezierCurveTo(-r*1.1,r*.5,-r*.9,-r*.3,0,-r*1.2)}
 ctx.fill();ctx.stroke();ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.ellipse(-r*.3,-r*.35,r*.28,r*.16,-.6,0,7);ctx.fill();
 if(s===1){ctx.strokeStyle='rgba(255,230,120,.95)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,r*1.25,0,7);ctx.stroke()}
 ctx.restore()}
function drawM3(){const m=M;cam=t*.8;drawBG();ctx.fillStyle='rgba(20,4,36,.4)';ctx.fillRect(0,0,W,H);
 pnl(24,24,380,H-48);
 ctx.save();ctx.translate(110,310);ctx.scale(3,3);drawPrincess(cpal(sel),1,{ph:0,run:0,hx:0,hy:0,wp:1});ctx.restore();txt('♛ '+pname,110,346,20,'#fff');
 txt('Nível '+m.lv,300,78,36,'#ffd23f','center',5);
 txt('Movimentos',300,130,16,'#fff');txt(''+m.mv,300,184,52,m.mv<=5?'#ff7a8a':'#fff','center',5);
 txt('Pontos',300,226,16,'#fff');txt(m.sc+' / '+m.goal,300,258,26,'#fff','center',4);
 ctx.fillStyle='rgba(255,255,255,.25)';ctx.beginPath();ctx.roundRect(200,274,200,12,6);ctx.fill();ctx.fillStyle=lgv(274,286,'#ffe27a','#ff9a30');ctx.beginPath();ctx.roundRect(200,274,Math.max(8,200*Math.min(1,m.sc/m.goal)),12,6);ctx.fill();
 if(m.cmb>1)txt('Combo x'+m.cmb,300,330,26,'#ff9ad0','center',4);
 txt('Toque ou arraste as gemas',214,H-48,15,'#ffffffcc','center');
 ctx.fillStyle='rgba(30,8,48,.72)';ctx.beginPath();ctx.roundRect(BX-12,BY-12,GC*CS+24,GR*CS+24,22);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.45)';ctx.lineWidth=2.5;ctx.stroke();
 for(let r=0;r<GR;r++)for(let c=0;c<GC;c++){ctx.fillStyle=(r+c)%2?'rgba(255,255,255,.07)':'rgba(255,255,255,.14)';ctx.beginPath();ctx.roundRect(BX+c*CS+2,BY+r*CS+2,CS-4,CS-4,10);ctx.fill()}
 ctx.save();ctx.beginPath();ctx.roundRect(BX-4,BY-4,GC*CS+8,GR*CS+8,14);ctx.clip();
 m.g.forEach((c,i)=>{if(!c)return;drawGem(c.t,BX+(i%GC)*CS+CS/2+c.ox,BY+(i/GC|0)*CS+CS/2+c.oy,CS*.38*c.sc,c.s)});
 if(m.sel!==null){ctx.strokeStyle='#fff';ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(BX+(m.sel%GC)*CS+3,BY+(m.sel/GC|0)*CS+3,CS-6,CS-6,10);ctx.stroke()}
 if(m.hint&&m.ph==='idle'){ctx.strokeStyle='rgba(255,240,120,'+(.4+.4*Math.sin(t*.15))+')';ctx.lineWidth=4;m.hint.forEach(i=>{ctx.beginPath();ctx.roundRect(BX+(i%GC)*CS+3,BY+(i/GC|0)*CS+3,CS-6,CS-6,10);ctx.stroke()})}
 ctx.restore();drawParts();ctx.fillStyle=VG;ctx.fillRect(0,0,W,H);
 if(mt>0){ctx.globalAlpha=Math.min(1,mt/30);txt(msg,W/2,40,msg.length<26?30:22,'#fff','center',6);ctx.globalAlpha=1}}

/* ----- ponteiro no canvas (joystick da Arena e gemas) ----- */
function cvPos(e){const b=cv.getBoundingClientRect();return[(e.clientX-b.left)*W/b.width,(e.clientY-b.top)*H/b.height]}
cv.addEventListener('pointerdown',e=>{ia();const p=cvPos(e),x=p[0],y=p[1];
 if(gm==='arena'&&st==='play'){jid=e.pointerId;jo=[x,y];JX=JY=0;try{cv.setPointerCapture(jid)}catch(_){}}
 else if(gm==='m3'&&st==='play'){const c=Math.floor((x-BX)/CS),r=Math.floor((y-BY)/CS);if(c<0||c>=GC||r<0||r>=GR||M.ph!=='idle')return;const i=r*GC+c;
  if(M.sel===null){M.sel=i;M.drag=[x,y]}else if(M.sel===i){M.sel=null}else if(Math.abs(M.sel%GC-c)+Math.abs((M.sel/GC|0)-r)===1){mTry(M.sel,i)}else{M.sel=i;M.drag=[x,y]}}});
cv.addEventListener('pointermove',e=>{const p=cvPos(e),x=p[0],y=p[1];
 if(gm==='arena'&&e.pointerId===jid&&jo){let dx=x-jo[0],dy=y-jo[1];const d=Math.hypot(dx,dy),mx=60;if(d>mx){jo[0]=x-dx/d*mx;jo[1]=y-dy/d*mx;dx=x-jo[0];dy=y-jo[1]}JX=d<8?0:dx/mx;JY=d<8?0:dy/mx}
 else if(gm==='m3'&&st==='play'&&M.sel!==null&&M.drag&&M.ph==='idle'){const dx=x-M.drag[0],dy=y-M.drag[1];if(Math.hypot(dx,dy)>CS*.5){const c=M.sel%GC,r=M.sel/GC|0;let nc=c,nr=r;if(Math.abs(dx)>Math.abs(dy))nc+=dx>0?1:-1;else nr+=dy>0?1:-1;if(nc>=0&&nc<GC&&nr>=0&&nr<GR){const s=M.sel;M.drag=null;mTry(s,nr*GC+nc)}}}});
['pointerup','pointercancel'].forEach(ev=>cv.addEventListener(ev,e=>{if(e.pointerId===jid){jid=null;jo=null;JX=JY=0}if(gm==='m3')M.drag=null}));

/* ----- menus novos ----- */
function buildModes(){const g=$('modes');g.innerHTML='';
 [['🏰','Aventura','12 fases de plataforma, 4 chefes e fogo mágico.',()=>{buildLv();st='lv';show('s-lv')},'Fases liberadas: '+unlocked+'/12'],
  ['💥','Arena Mágica','Sobreviva a ondas, escolha upgrades e use a Nova.',arStart,'Recorde: onda '+bestA],
  ['💎','Cristais Mágicos','Quebra-cabeça de 3 em linha com combos e gemas especiais.',()=>m3Start(1),'Melhor nível: '+(S.ml||0)],
  ['🃏','Memória Mágica','Encontre os pares de cartas no menor número de jogadas.',()=>memStart(1),'Melhor nível: '+(S.mem||0)],
  ['⭐','Chuva de Estrelas','Pegue estrelas caindo e desvie das gosmas em 45 segundos.',rainStart,'Recorde: '+(S.rain||0)],
  ['🧚','Voo da Fada','Toque para voar entre os cristais e junte estrelas.',flyStart,'Recorde: '+(S.fly||0)],
  ['🐍','Cobrinha Mágica','Coma estrelas, cresça e desvie dos cristais.',snakeStart,'Recorde: '+(S.snk||0)]].concat(EXTRA_MODES.map(f=>f()))
 .forEach(m=>{const d=document.createElement('div');d.className='card mode';d.innerHTML='<b>'+m[0]+'</b><h3>'+m[1]+'</h3><p>'+m[2]+'</p><p style="color:#ffd23f">'+m[4]+'</p>';d.onclick=()=>{ia();m[3]()};g.appendChild(d)})}
$('b-shop').onclick=()=>{ia();openShop()};$('b-ach').onclick=()=>{ia();openAch()};$('b-set').onclick=()=>{ia();st='set';setUI();show('s-set')};
$('b-back3').onclick=()=>{st='sel';show('s-sel')};['b-back4','b-back5','b-back6'].forEach(id=>$(id).onclick=toMenu);
$('shc').onclick=()=>{sel=(sel+1)%3;save()};
$('vm').oninput=e=>{vol.m=+e.target.value;applyVol();save()};$('vs').oninput=e=>{vol.s=+e.target.value;applyVol();save();sfx('star')};
$('b-fs').onclick=fs;$('b-f').onclick=fs;
$('b-rst').onclick=()=>{if(confirm('Apagar todo o progresso, loja e conquistas?')){try{localStorage.removeItem('jw4')}catch(e){}location.reload()}};
addEventListener('pagehide',save);

/* ===== v7: Memória Mágica, Chuva de Estrelas, missões diárias ===== */
const LM=[0,1,2,3,4,5,6,7,9,10,11,12];
const MS=[['kills','Derrote 15 monstros',15,25],['coins','Colete 40 estrelas',40,25],['orbs','Pegue 8 bolinhas de fogo',8,30]];
const MEMOJI=['🍓','⭐','💎','🔥','🌸','🦄','🍭','🎀','🐰','🐱','🐲','🧚','👑','🌈','🍒','🦋','🍩','🌙'];
let MM={},RN={};

/* ----- MEMÓRIA MÁGICA ----- */
function memStart(lv){gm='mem';const d=[[4,3],[4,4],[5,4],[6,4],[6,5]][Math.min(lv,5)-1],cols=d[0],rows=d[1],pairs=cols*rows/2;
 const pool=MEMOJI.slice().sort(()=>Math.random()-.5).slice(0,pairs),cards=[];pool.forEach(e=>{cards.push({e,f:0,tf:0,m:0},{e,f:0,tf:0,m:0})});cards.sort(()=>Math.random()-.5);
 const ti=(lv-1)%12;L=build(ti,1);th=TH[ti];mkCloud();
 MM={lv,cols,rows,pairs,cards,a:-1,b:-1,lock:0,mv:0,sc:0,time:0,done:0,dl:0};parts=[];pops=[];st='play';show('');setMus(10);toast('Memória: nível '+lv)}
function memPos(i){const m=MM,cw=Math.min(108,(W-120)/m.cols-12),ch=Math.min(130,(H-170)/m.rows-12),tw=m.cols*(cw+12)-12;return{x:(W-tw)/2+(i%m.cols)*(cw+12),y:104+(i/m.cols|0)*(ch+12),w:cw,h:ch}}
function memClick(x,y){const m=MM;if(m.lock||m.done)return;
 for(let i=0;i<m.cards.length;i++){const p=memPos(i);if(x>=p.x&&x<=p.x+p.w&&y>=p.y&&y<=p.y+p.h){const c=m.cards[i];if(c.m||c.tf===1)return;c.tf=1;sfx('jump');
  if(m.a<0){m.a=i}else{m.b=i;m.mv++;const a=m.cards[m.a];
   if(a.e===c.e){a.m=c.m=1;m.sc+=100+Math.max(0,50-m.mv);sfx('star');[memPos(m.a),p].forEach(q=>emit(q.x+q.w/2,q.y+q.h/2,10,{c:['#ffd23f','#fff','#ff9ad0'],sh:'s',v:3,g:.03,l:34,s:3}));m.a=m.b=-1}
   else m.lock=48}
  return}}}
function memUpd(){t++;const m=MM;if(mt>0)mt--;for(const c of m.cards)c.f+=(c.tf-c.f)*.25;if(!m.done)m.time++;
 if(m.lock>0&&--m.lock===0){m.cards[m.a].tf=0;m.cards[m.b].tf=0;m.a=m.b=-1;sfx('empty')}
 if(!m.done&&m.cards.every(c=>c.m)){m.done=1;m.dl=50}
 if(m.done&&m.dl>0&&--m.dl===0)memWin()}
function memWin(){const m=MM;st='over';sfx('win');S.mem=Math.max(S.mem,m.lv);const rw=10+m.lv*6+Math.max(0,m.pairs*2-m.mv)*2;wallet+=rw;save();emit(W/2,H/2,60,{c:['#ffd23f','#ff6ad0','#fff','#7ad7ff'],sh:'s',v:6,g:.1,l:80,s:4});
 endScr('Memória nível '+m.lv+' concluída!',m.mv+' jogadas · '+(m.time/60|0)+'s · '+m.sc+' pontos<br>+'+rw+' ★ na carteira',[['Próximo nível',()=>memStart(m.lv+1)],['Modos',toModes,1]])}
function drawMem(){const m=MM;cam=t*.6;drawBG();ctx.fillStyle='rgba(20,4,36,.45)';ctx.fillRect(0,0,W,H);
 txt('Memória Mágica · Nível '+m.lv,W/2,50,30,'#ffd23f','center',5);txt('Jogadas: '+m.mv+'   Tempo: '+(m.time/60|0)+'s   Pontos: '+m.sc,W/2,82,18,'#fff','center',3);
 m.cards.forEach((c,i)=>{const p=memPos(i),sx=Math.abs(Math.cos(c.f*Math.PI)),face=c.f>.5;ctx.save();ctx.translate(p.x+p.w/2,p.y+p.h/2);ctx.scale(Math.max(.02,sx),1);
  if(face){ctx.fillStyle=c.m?'#fff8d8':'#fff';ctx.strokeStyle=c.m?'#ffd23f':'#ff9ad0'}else{ctx.fillStyle=lgv(-p.h/2,p.h/2,'#ff86bf','#c03a9a');ctx.strokeStyle='#fff'}
  ctx.lineWidth=4;ctx.beginPath();ctx.roundRect(-p.w/2,-p.h/2,p.w,p.h,14);ctx.fill();ctx.stroke();
  if(face){ctx.font=(p.h*.5|0)+'px sans-serif';ctx.textAlign='center';ctx.fillStyle='#000';ctx.fillText(c.e,0,p.h*.17)}else star(0,0,p.h*.22,'rgba(255,255,255,.75)');
  ctx.restore()});
 drawParts();ctx.fillStyle=VG;ctx.fillRect(0,0,W,H);
 if(mt>0){ctx.globalAlpha=Math.min(1,mt/30);txt(msg,W/2,H-24,26,'#fff','center',5);ctx.globalAlpha=1}}

/* ----- CHUVA DE ESTRELAS ----- */
function rainStart(){gm='rain';const ti=Math.floor(Math.random()*12);L=build(ti,1);th=TH[ti];mkCloud();
 RN={x:W/2,face:1,vx:0,tx:null,lives:3,sc:0,combo:0,cmax:0,stars:0,time:0,items:[],fire:0,hit:0,wk:0,dur:2700};parts=[];pops=[];st='play';show('');setMus(2);toast('Pegue as estrelas! Fuja das gosmas')}
function rainUpd(){t++;const r=RN,pr=PR[sel];if(mt>0)mt--;r.time++;if(r.hit>0)r.hit--;if(r.fire>0)r.fire--;
 let dx=K.r-K.l;if(r.tx!==null&&!dx){const d=r.tx-r.x;dx=Math.abs(d)<8?0:Math.sign(d)}
 r.vx=dx*pr.sp*1.5;r.x=Math.max(30,Math.min(W-30,r.x+r.vx));if(dx){r.face=dx>0?1:-1;r.wk+=.3;trail(r.x,H-48)}
 const sr=Math.max(14,(40-r.time/90)|0);
 if(r.time%sr===0){const q=Math.random(),bomb=Math.min(.28,.12+r.time/12000);let k='s';if(q<bomb)k='b';else if(q<bomb+.06)k='o';else if(q<bomb+.1)k='h';else if(q<bomb+.15)k='g';r.items.push({k,x:40+Math.random()*(W-80),y:-30,v:2.6+r.time/700+Math.random()*1.2})}
 const cw=r.fire>0?62:38;
 for(let i=r.items.length-1;i>=0;i--){const it=r.items[i];it.y+=it.v;if(r.fire>0&&it.k!=='b'&&Math.abs(it.x-r.x)<150)it.x+=(r.x-it.x)*.06;
  if(Math.abs(it.x-r.x)<cw&&it.y>H-140&&it.y<H-30){r.items.splice(i,1);
   if(it.k==='b'){r.lives--;r.hit=60;r.combo=0;shake=10;sfx('hit');emit(it.x,it.y,12,{c:['#c060ff','#fff'],v:3,l:30});if(r.lives<=0){rainEnd();return}}
   else if(it.k==='h'){if(r.lives<5)r.lives++;sfx('heart');pop(it.x,it.y,'+1 vida','#ff9ab8')}
   else if(it.k==='o'){r.fire=300;r.sc+=25;sfx('orb');pop(it.x,it.y,'Super ímã!','#ffb03a')}
   else{r.combo++;r.cmax=Math.max(r.cmax,r.combo);const mu=1+Math.min(4,(r.combo/5)|0),p=(it.k==='g'?50:10)*mu;r.sc+=p;r.stars+=it.k==='g'?5:1;sfx('star');pop(it.x,it.y,'+'+p,'#ffd23f');emit(it.x,it.y,6,{c:['#ffd23f','#fff'],sh:'s',v:2.4,g:.03,l:24,s:3})}
   continue}
  if(it.y>H+30){if(it.k==='s'||it.k==='g')r.combo=0;r.items.splice(i,1)}}
 if(r.time>=r.dur)rainEnd()}
function rainEnd(){const r=RN;if(st==='over')return;st='over';sfx(r.lives>0?'win':'over');setMus(-1);const rw=r.stars+Math.floor(r.sc/100);wallet+=rw;S.rain=Math.max(S.rain,r.sc);S.rs=(S.rs||0)+r.stars;save();
 endScr(r.lives>0?'Tempo esgotado!':'Ops, sem vidas!','Pontos: <b>'+r.sc+'</b> · estrelas: <b>'+r.stars+'</b> · melhor combo: <b>'+r.cmax+'</b><br>Recorde: '+S.rain+' · +'+rw+' ★ na carteira',[['Jogar de novo',rainStart],['Modos',toModes,1]])}
function drawRain(){const r=RN;cam=t*1.2;drawBG();
 ctx.fillStyle=lgv(H-46,H,th.gr[0],th.gr[3]);ctx.fillRect(0,H-46,W,46);
 for(const it of r.items){const y=it.y;
  if(it.k==='s'){glow(it.x,y,20,'255,220,80',.4);star(it.x,y,13,'#e0a800');star(it.x,y,10,'#ffd23f')}
  else if(it.k==='g'){glow(it.x,y,34,'255,230,120',.6);star(it.x,y,22,'#e0a800');star(it.x,y,18,'#fff0a0')}
  else if(it.k==='o')orbDraw(it.x,y);
  else if(it.k==='h'){glow(it.x,y,24,'255,60,110',.4);heart(it.x,y,15,'#ff2d6f')}
  else{glow(it.x,y,26,'160,60,255',.45);circ(it.x,y,16,'#5a1a8a');circ(it.x-5,y-3,4,'#fff');circ(it.x+5,y-3,4,'#fff');circ(it.x-5,y-3,2,'#1a0a22');circ(it.x+5,y-3,2,'#1a0a22')}}
 if(r.fire>0)glow(r.x,H-100,90,'255,150,40',.3);
 if(!(r.hit>0&&Math.floor(t/4)%2)){ctx.save();ctx.translate(r.x,H-44);ctx.scale(1.3,1.3);drawPrincess(cpal(sel),r.face,{ph:r.wk,run:r.vx?1:0,air:0,atk:0,hx:-r.vx*.4,hy:0,wp:1,wc:FCS()[r.fire>0?2:0]});ctx.restore()}
 petDraw(r.x-r.face*56,H-90);
 ctx.font='600 14px Fredoka,sans-serif';ctx.textAlign='center';const nw=ctx.measureText(pname).width+18;ctx.fillStyle='rgba(40,0,30,.5)';ctx.beginPath();ctx.roundRect(r.x-nw/2,H-148,nw,20,10);ctx.fill();ctx.fillStyle='#fff';ctx.fillText(pname,r.x,H-133.5);
 drawParts();drawWx();ctx.fillStyle=VG;ctx.fillRect(0,0,W,H);
 pnl(10,10,196,40);for(let i=0;i<5;i++)heart(32+i*34,30,12,i<r.lives?'#ff3b72':'rgba(255,255,255,.28)');
 pnl(W/2-110,10,220,36);txt(r.sc+' pts · '+Math.ceil((r.dur-r.time)/60)+'s',W/2,36,20,'#fff');
 pnl(W-150,10,140,36);star(W-126,28,11,'#ffd23f');txt('× '+r.stars,W-106,36,20,'#fff','left');
 if(r.combo>1)txt('Combo x'+r.combo,W/2,80,24,'#ff9ad0','center',4);
 if(mt>0){ctx.globalAlpha=Math.min(1,mt/30);txt(msg,W/2,150,msg.length<26?34:24,'#fff','center',6);ctx.globalAlpha=1}}

cv.addEventListener('pointerdown',e=>{if(st!=='play')return;const p=cvPos(e);if(gm==='mem')memClick(p[0],p[1]);else if(gm==='rain'){RN.tx=p[0];try{cv.setPointerCapture(e.pointerId)}catch(_){}}});
cv.addEventListener('pointermove',e=>{if(gm==='rain'&&st==='play'&&e.buttons)RN.tx=cvPos(e)[0]});
['pointerup','pointercancel'].forEach(ev=>cv.addEventListener(ev,()=>{if(gm==='rain'&&RN.tx!==undefined)RN.tx=null}));

/* ===== v8: Voo da Fada, Cobrinha Mágica, rastros, baú diário ===== */
let F={},SN={},chd='',sw0=null;
const todayK=()=>new Date().toDateString();
function trail(x,y){const k=eq.rs;if(!k||t%3)return;
 const o=[null,{c:'#ff6a9a',sh:'h'},{c:['#ffd23f','#fff'],sh:'s'},{c:['#ffc4e2','#fff'],sh:'c'},{c:'hsl('+((t*9)%360)+',90%,62%)',sh:'c'},{c:['#ffb03a','#ff6a1a'],sh:'c'}][k];
 if(o)emit(x,y,1,{c:o.c,sh:o.sh,v:.8,g:k===5?-.03:.02,l:28,s:3})}
function chestUI(){const b=$('b-chest'),d=chd===todayK();$('chest-l').textContent=d?'Volte amanhã':'Baú diário';b.disabled=d}
function openChest(){if(chd===todayK())return;ia();const r=[20,30,40,50,75,120,250][Math.min(6,Math.floor(Math.pow(Math.random(),2.2)*7))];
 wallet+=r;chd=todayK();S.chest++;save();upW();chestUI();banner(['c','🎁','Baú diário','',r],'Recompensa');sfx('orb')}

/* ----- VOO DA FADA ----- */
function flyStart(){gm='fly';F={y:H/2,vy:0,x:250,obs:[],sc:0,stars:0,time:0,spd:3,ti:-1,pj:1,tap:0};
 parts=[];pops=[];cam=0;st='play';show('');setMus(7);toast('Toque ou Espaço para voar')}
function flyEnd(){if(st==='over')return;const f=F;st='over';shake=10;sfx('over');setMus(-1);S.fly=Math.max(S.fly,f.sc);const rw=Math.floor(f.sc/2);wallet+=rw;save();
 endScr('Que voo!','Cristais passados: <b>'+f.sc+'</b> · estrelas: <b>'+f.stars+'</b><br>Recorde: '+S.fly+' · +'+rw+' ★ de bônus',[['Voar de novo',flyStart],['Modos',toModes,1]])}
function flyUpd(){t++;const f=F;if(mt>0)mt--;f.time++;cam+=f.spd;
 const fl=K.j||K.sp;if((fl&&!f.pj)||f.tap){f.vy=-7.4;f.tap=0;sfx('jump');emit(f.x-10,f.y+14,6,{c:['#fff','#bfe6ff'],v:1.6,g:.04,l:20,s:2.5})}f.pj=fl;
 f.vy=Math.min(f.vy+.42,9);f.y+=f.vy;f.spd=3+Math.min(3,f.sc*.04);trail(f.x-8,f.y+12);
 const gap=Math.max(128,175-f.sc*1.2),lo=f.obs[f.obs.length-1];
 if(!lo||lo.x<W-240)f.obs.push({x:W+50,gy:150+Math.random()*(H-330),gap,pass:0,star:1});
 for(let i=f.obs.length-1;i>=0;i--){const o=f.obs[i];o.x-=f.spd;
  if(!o.pass&&o.x+68<f.x){o.pass=1;f.sc++;sfx('star');pop(f.x,f.y-30,'+1','#fff')}
  if(o.star&&Math.abs(o.x+34-f.x)<26&&Math.abs(o.gy-f.y)<30){o.star=0;f.stars++;S.coins++;wallet++;sfx('orb');emit(o.x+34,o.gy,8,{c:['#ffd23f','#fff'],sh:'s',v:2.4,g:.03,l:24,s:3})}
  if(f.x+14>o.x&&f.x-14<o.x+68&&(f.y-14<o.gy-o.gap/2||f.y+14>o.gy+o.gap/2)){flyEnd();return}
  if(o.x<-100)f.obs.splice(i,1)}
 if(f.y<10||f.y>H-52){flyEnd();return}
 const ti=((f.sc/8)|0)%12;if(ti!==f.ti){f.ti=ti;L=build(ti,1);th=TH[ti];mkCloud()}}
function drawFly(){const f=F,T=th;drawBG();
 ctx.fillStyle=lgv(H-46,H,T.gr[0],T.gr[3]);ctx.fillRect(0,H-46,W,46);
 for(const o of f.obs){const top=o.gy-o.gap/2,bot=o.gy+o.gap/2;
  ctx.fillStyle=lgv(0,H,T.pl[1],T.pl[0]);ctx.fillRect(o.x,0,68,top);ctx.fillRect(o.x,bot,68,H-bot);
  ctx.fillStyle='rgba(255,255,255,.22)';ctx.fillRect(o.x+8,0,8,top);ctx.fillRect(o.x+8,bot,8,H-bot);ctx.fillStyle='rgba(0,0,0,.2)';ctx.fillRect(o.x+52,0,16,top);ctx.fillRect(o.x+52,bot,16,H-bot);
  ctx.fillStyle=T.pl[1];ctx.beginPath();ctx.roundRect(o.x-6,top-22,80,22,8);ctx.fill();ctx.beginPath();ctx.roundRect(o.x-6,bot,80,22,8);ctx.fill();
  if(o.star){glow(o.x+34,o.gy,22,'255,220,80',.45);star(o.x+34,o.gy,13,'#e0a800');star(o.x+34,o.gy,10,'#ffd23f')}}
 ctx.save();ctx.translate(f.x,f.y+30);ctx.rotate(Math.max(-.5,Math.min(.9,f.vy*.07)));ctx.scale(1.1,1.1);drawPrincess(Object.assign(cpal(sel),{acc:'wings'}),1,{ph:0,run:0,air:1,vy:f.vy,atk:0,hx:-3,hy:0,wp:1,wc:FCS()[0]});ctx.restore();
 petDraw(f.x-48,f.y+2);drawParts();drawWx();ctx.fillStyle=VG;ctx.fillRect(0,0,W,H);
 txt(''+f.sc,W/2,76,60,'#fff','center',8);pnl(W-150,10,140,36);star(W-126,28,11,'#ffd23f');txt('× '+f.stars,W-106,36,20,'#fff','left');
 if(mt>0){ctx.globalAlpha=Math.min(1,mt/30);txt(msg,W/2,150,34,'#fff','center',6);ctx.globalAlpha=1}}

/* ----- COBRINHA MÁGICA ----- */
const SKG=30,SKC=24,SKR=16,SKX=120,SKY=52;
function snFree(){let x,y,n=0;do{x=Math.floor(Math.random()*SKC);y=Math.floor(Math.random()*SKR);n++}while(n<400&&(SN.b.some(s=>s[0]===x&&s[1]===y)||SN.ob.some(s=>s[0]===x&&s[1]===y)));return[x,y]}
function snFood(){const p=snFree();SN.f={x:p[0],y:p[1],g:Math.random()<.15}}
function snakeStart(){gm='snake';SN={b:[[8,8],[7,8],[6,8]],d:[1,0],nd:[1,0],f:null,ob:[],sc:0,wait:0,step:9,eaten:0};snFood();
 const ti=Math.floor(Math.random()*12);L=build(ti,1);th=TH[ti];mkCloud();parts=[];pops=[];cam=0;st='play';show('');setMus(10);toast('Setas, WASD ou deslize o dedo')}
function snkEnd(){if(st==='over')return;const n=SN;st='over';shake=10;sfx('over');setMus(-1);S.snk=Math.max(S.snk,n.sc);const rw=Math.floor(n.sc/3);wallet+=rw;save();
 endScr('Fim de jogo!','Pontos: <b>'+n.sc+'</b> · comprimento: <b>'+n.b.length+'</b><br>Recorde: '+S.snk+' · +'+rw+' ★ de bônus',[['Jogar de novo',snakeStart],['Modos',toModes,1]])}
function snkUpd(){t++;const n=SN;if(mt>0)mt--;
 if(K.l&&n.d[0]!==1)n.nd=[-1,0];else if(K.r&&n.d[0]!==-1)n.nd=[1,0];else if(K.u&&n.d[1]!==1)n.nd=[0,-1];else if(K.d&&n.d[1]!==-1)n.nd=[0,1];
 if(++n.wait<n.step)return;n.wait=0;
 if(!(n.nd[0]===-n.d[0]&&n.nd[1]===-n.d[1]))n.d=n.nd;
 const h=n.b[0],nx=h[0]+n.d[0],ny=h[1]+n.d[1];
 if(nx<0||ny<0||nx>=SKC||ny>=SKR||n.b.some(s=>s[0]===nx&&s[1]===ny)||n.ob.some(s=>s[0]===nx&&s[1]===ny)){snkEnd();return}
 n.b.unshift([nx,ny]);
 if(nx===n.f.x&&ny===n.f.y){const g=n.f.g,px=SKX+nx*SKG+SKG/2,py=SKY+ny*SKG+SKG/2;n.sc+=g?5:1;n.eaten++;S.coins++;wallet++;sfx(g?'orb':'star');
  emit(px,py,8,{c:['#ffd23f','#fff'],sh:'s',v:2.6,g:.03,l:26,s:3});pop(px,py,'+'+(g?5:1),'#ffd23f');
  if(g)for(let i=0;i<4;i++)n.b.push(n.b[n.b.length-1].slice());
  if(n.eaten%5===0)n.ob.push(snFree());
  n.step=Math.max(4,9-((n.eaten/6)|0));snFood()}
 else n.b.pop()}
function drawSnake(){const n=SN,pal=cpal(sel);cam=t*.5;drawBG();ctx.fillStyle='rgba(20,4,36,.5)';ctx.fillRect(0,0,W,H);
 ctx.fillStyle='rgba(30,8,48,.72)';ctx.beginPath();ctx.roundRect(SKX-10,SKY-10,SKC*SKG+20,SKR*SKG+20,18);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.45)';ctx.lineWidth=2.5;ctx.stroke();
 for(let y=0;y<SKR;y++)for(let x=0;x<SKC;x++){ctx.fillStyle=(x+y)%2?'rgba(255,255,255,.05)':'rgba(255,255,255,.1)';ctx.fillRect(SKX+x*SKG,SKY+y*SKG,SKG,SKG)}
 for(const o of n.ob)drawGem(4,SKX+o[0]*SKG+SKG/2,SKY+o[1]*SKG+SKG/2,SKG*.38,0);
 const f=n.f,fx=SKX+f.x*SKG+SKG/2,fy=SKY+f.y*SKG+SKG/2;if(f.g)orbDraw(fx,fy,.9);else{glow(fx,fy,20,'255,220,80',.45);star(fx,fy,SKG*.42,'#e0a800');star(fx,fy,SKG*.34,'#ffd23f')}
 for(let i=n.b.length-1;i>=1;i--){const s=n.b[i],r=SKG*.42*(1-.3*i/n.b.length);ctx.fillStyle=rg(SKX+s[0]*SKG+SKG/2-3,SKY+s[1]*SKG+SKG/2-3,1,r*1.3,pal.d0,pal.d1);ctx.beginPath();ctx.arc(SKX+s[0]*SKG+SKG/2,SKY+s[1]*SKG+SKG/2,r,0,7);ctx.fill()}
 const h=n.b[0],hx=SKX+h[0]*SKG+SKG/2,hy=SKY+h[1]*SKG+SKG/2;circ(hx,hy,SKG*.52,pal.h1);circ(hx,hy+1,SKG*.4,pal.sk);
 circ(hx+n.d[0]*4-4,hy+n.d[1]*4-2,2,pal.ey);circ(hx+n.d[0]*4+4,hy+n.d[1]*4-2,2,pal.ey);
 ctx.fillStyle=pal.cr;ctx.beginPath();ctx.moveTo(hx-8,hy-12);ctx.lineTo(hx-6,hy-19);ctx.lineTo(hx-2,hy-14);ctx.lineTo(hx,hy-21);ctx.lineTo(hx+2,hy-14);ctx.lineTo(hx+6,hy-19);ctx.lineTo(hx+8,hy-12);ctx.closePath();ctx.fill();
 drawParts();ctx.fillStyle=VG;ctx.fillRect(0,0,W,H);
 pnl(W/2-110,8,220,36);txt(n.sc+' pts · '+n.b.length+' seg',W/2,34,20,'#fff');
 if(mt>0){ctx.globalAlpha=Math.min(1,mt/30);txt(msg,W/2,H-14,22,'#fff','center',5);ctx.globalAlpha=1}}
cv.addEventListener('pointerdown',e=>{if(st!=='play')return;const p=cvPos(e);if(gm==='fly')F.tap=1;else if(gm==='snake')sw0=p});
cv.addEventListener('pointermove',e=>{if(gm==='snake'&&st==='play'&&sw0&&e.buttons){const p=cvPos(e),dx=p[0]-sw0[0],dy=p[1]-sw0[1];
 if(Math.hypot(dx,dy)>26){const n=SN,d=Math.abs(dx)>Math.abs(dy)?[Math.sign(dx),0]:[0,Math.sign(dy)];if(!(d[0]===-n.d[0]&&d[1]===-n.d[1]))n.nd=d;sw0=p}}});
['pointerup','pointercancel'].forEach(ev=>cv.addEventListener(ev,()=>{sw0=null}));
$('b-how').onclick=()=>{ia();st='how';show('s-how')};$('b-back7').onclick=toMenu;$('b-chest').onclick=openChest;
/* ===== v9: Cantinho da Princesa e Bichinhos (cuidar, vestir, alimentar) ===== */
let cst={h:80,b:80,e:80,j:80,ts:0},pcr={},CR={},PE={},ck='dr';
const FOODS=[['🍓','Morango',22,8,0],['🍰','Bolo',34,18,-4],['🍭','Pirulito',14,22,-3],['🥛','Leite',20,6,0],['🍕','Pizza',38,10,-6],['🍪','Biscoito',16,12,-2],['🍦','Sorvete',18,22,-2],['🍎','Maçã',20,6,0]];
const PFAV={'🐰':'🥕','🐱':'🐟','🐶':'🦴','🐥':'🌾','🦄':'🍎','🐲':'🍖','🦊':'🍇','🐼':'🎋','🐹':'🌻','🧚':'🍯'};
const PFOOD=[['🥕','Cenoura'],['🐟','Peixinho'],['🦴','Ossinho'],['🌾','Ração'],['🍎','Maçã'],['🍖','Carne'],['🍇','Uvas'],['🎋','Bambu'],['🌻','Sementes'],['🍯','Mel']];
const isNight=()=>{const h=new Date().getHours();return h>=19||h<6};
const moodTxt=()=>{const m=Math.min(cst.h,cst.b,cst.e,cst.j);return m>=70?'😊 Feliz':m>=40?'😐 Ok':'😢 Precisa de você'};
function decay(o,m,k){const r=k||1;o.h=Math.max(5,o.h-m*.35*r);o.e=Math.max(5,o.e-m*.2*r);o.j=Math.max(5,o.j-m*.3*r);if(o.b!==undefined)o.b=Math.max(5,o.b-m*.25*r)}
function offline(){const n=Date.now();if(cst.ts)decay(cst,Math.min(480,(n-cst.ts)/60000),.5);cst.ts=n;for(const k in pcr){const p=pcr[k];if(p.ts)decay(p,Math.min(480,(n-p.ts)/60000),.5);p.ts=n}}
function stamp(){const n=Date.now();cst.ts=n;for(const k in pcr)pcr[k].ts=n}
function swOf(k,it){const c=it.c||{};let sw='#ffffff44',em='';
 if(k==='dr')sw='linear-gradient(135deg,'+(c.d0||'#ff93c8')+','+(c.d1||'#ff4f9a')+')';
 else if(k==='hr')sw='linear-gradient(135deg,'+(c.h0||'#2a2740')+','+(c.h1||'#050509')+')';
 else if(k==='cr'){sw=c.cr||'#ffd23f';em='♛'}
 else if(k==='ac'||k==='pt'||k==='rs')em=it.e||'–';
 else if(k==='sp')sw=c.sh||'#ff3d8f';
 else if(k==='wd')sw=c.wd==='rainbow'?'linear-gradient(135deg,#ff6a6a,#ffd23f,#5fe08a,#6ab8ff,#b58cff)':(c.wd||'#ffd23f');
 else if(it.f)sw='linear-gradient(135deg,rgb('+it.f[0]+'),rgb('+it.f[2]+'))';
 return[sw,em]}

/* ----- CANTINHO DA PRINCESA ----- */
function careStart(){gm='care';offline();CR={mode:'idle',eat:0,food:'',dance:0,hug:0,tick:0,panel:null,msg:'',msgT:0,py:470,ps:3.2,spots:[]};
 for(let i=0;i<14;i++)CR.spots.push({x:(hs(i)-.5)*20,y:-6-hs(i+9)*46,r:1.1+hs(i+3)*1.7});
 parts=[];pops=[];cam=0;st='play';show('s-care');careUI();setMus(8);cMsg('Oi! Cuide de mim 💖');psnd('oi')}
function cMsg(s){CR.msg=s;CR.msgT=170}
function careUI(){const p=CR.panel;$('cfood').style.display=p==='food'?'flex':'none';$('ccl').style.display=p==='closet'?'block':'none';
 const d=$('cb-done');d.style.display=CR.mode!=='idle'?'':'none';d.innerHTML=CR.mode==='sleep'?'<b>☀️</b>Acordar':'<b>✅</b>Pronto';
 if(p==='food'){const f=$('cfood');f.innerHTML='';FOODS.forEach(x=>{const b=document.createElement('button');b.className='chip';b.innerHTML='<span>'+x[0]+'</span>'+x[1];b.onclick=()=>feed(x);f.appendChild(b)})}
 if(p==='closet')closetUI()}
function feed(f){if(CR.mode!=='idle'||CR.eat>0)return;if(cst.h>=96){cMsg('Estou cheinha! 😋');sfx('empty');return}
 CR.eat=75;CR.food=f[0];cst.h=Math.min(100,cst.h+f[2]);cst.j=Math.min(100,cst.j+f[3]);cst.b=Math.max(5,cst.b+f[4]);S.care++;if(Math.random()<.5)wallet++;cMsg('Hmm, que delícia!');sfx('orb');psnd('nham')}
function closetUI(){const T=$('ctabs'),G=$('citems');T.innerHTML='';G.innerHTML='';
 ['dr','hr','cr','ac','sp','wd','rs'].forEach(k=>{const b=document.createElement('button');b.className='tab'+(k===ck?' on':'');b.textContent=SHOP[k].n;b.onclick=()=>{ck=k;closetUI()};T.appendChild(b)});
 SHOP[ck].it.forEach((it,i)=>{const id=ck+i,has=!it.p||own.includes(id),on=eq[ck]===i,sw=swOf(ck,it),d=document.createElement('div');d.className='it'+(on?' on':'');
  d.innerHTML='<div class="sw" style="background:'+sw[0]+'">'+sw[1]+'</div><b>'+it.n+'</b><span>'+(on?'Vestindo':has?'Vestir':'★ '+it.p)+'</span>';
  d.onclick=()=>{if(on)return;if(has){eq[ck]=i;save();sfx('cp');closetUI();cst.j=Math.min(100,cst.j+3);emit(480,300,8,{c:['#fff','#ffd23f'],sh:'s',v:3,g:.02,l:30,s:3})}
   else if(wallet>=it.p){wallet-=it.p;own.push(id);S.buys++;if(ck==='rs')S.tr=1;eq[ck]=i;save();sfx('heart');closetUI();chk();cst.j=Math.min(100,cst.j+10);cMsg('Amei! Obrigada! 💖');psnd('giggle')}
   else{sfx('empty');cMsg('Faltam '+(it.p-wallet)+' estrelas')}};G.appendChild(d)})}

function careUpd(){t++;const R=CR;if(t%420===0&&R.mode==='idle'&&Math.min(cst.h,cst.b,cst.e,cst.j)<35)psnd('sad');decay(cst,1/3600);if(mt>0)mt--;if(R.msgT>0)R.msgT--;if(R.eat>0){R.eat--;if(R.eat%12===0)emit(497,R.py-110,2,{c:'#ffd9a0',v:1.4,g:.1,l:20,s:2})}if(R.dance>0)R.dance--;if(R.hug>0)R.hug--;
 if(R.mode==='sleep'){cst.e=Math.min(100,cst.e+.08);cst.h=Math.max(5,cst.h-.002);if(t%70===0)pop(520,R.py-200,'Z','#dcd0ff');if(cst.e>=100){cMsg('Dormi super bem! ☀️');careDone()}}
 if(++R.tick%1800===0&&Math.min(cst.h,cst.b,cst.e,cst.j)>=60){wallet++;pop(480,R.py-230,'+1 ★ carinho em dia','#ffd23f')}}

/* ----- CANTINHO DOS BICHINHOS ----- */
function petsOwned(){const r=[];SHOP.pt.it.forEach((it,i)=>{if(i>0&&it.e&&(!it.p||own.includes('pt'+i)))r.push(i)});return r}
function petStat(i){if(!pcr[i])pcr[i]={h:75,j:75,e:75,n:SHOP.pt.it[i].n,ts:Date.now()};return pcr[i]}
function petStart(){gm='petc';offline();const o=petsOwned();PE={sel:o.indexOf(eq.pt)>=0?eq.pt:(o[0]||1),mode:'idle',panel:null,x:480,y:420,tx:480,ty:420,face:1,ball:null,eat:0,food:'',hug:0,sleep:0,mv:0,wt:120,tick:0,msg:'',msgT:0};
 parts=[];pops=[];cam=0;st='play';show('s-petc');petUI();setMus(8);pMsg('Escolha um bichinho para cuidar');asnd(SHOP.pt.it[PE.sel].e,'call')}
function pMsg(s){PE.msg=s;PE.msgT=170}
function petUI(){const e=PE,s=$('pstrip');s.innerHTML='';petsOwned().forEach(i=>{const b=document.createElement('button');b.className='cb sm'+(i===e.sel?' on':'');b.innerHTML='<b>'+SHOP.pt.it[i].e+'</b>';b.onclick=()=>{e.sel=i;e.x=480;e.tx=480;e.sleep=0;asnd(SHOP.pt.it[i].e,'call');petUI()};s.appendChild(b)});
 const a=document.createElement('button');a.className='cb sm';a.innerHTML='<b>＋</b>Adotar';a.onclick=()=>{e.panel=e.panel==='adopt'?null:'adopt';petUI()};s.appendChild(a);
 const p=$('ppan');p.style.display=e.panel?'flex':'none';p.innerHTML='';
 if(e.panel==='food')PFOOD.forEach(x=>{const b=document.createElement('button');b.className='chip';b.innerHTML='<span>'+x[0]+'</span>'+x[1];b.onclick=()=>petFeed(x);p.appendChild(b)});
 if(e.panel==='adopt'){const own2=petsOwned();let n=0;SHOP.pt.it.forEach((it,i)=>{if(i<1||!it.e||own2.includes(i))return;n++;const b=document.createElement('button');b.className='chip';b.innerHTML='<span>'+it.e+'</span>'+it.n+'<br>★ '+it.p;b.onclick=()=>{if(wallet>=it.p){wallet-=it.p;own.push('pt'+i);S.buys++;S.pet=1;e.sel=i;e.panel=null;save();sfx('heart');chk();pMsg(it.n+' adotado! 💖');asnd(it.e,'happy');petUI()}else{sfx('empty');pMsg('Faltam '+(it.p-wallet)+' estrelas')}};p.appendChild(b)});if(!n)p.textContent='Você já adotou todos os bichinhos! 🎉'}
 $('pb-done').style.display=e.sleep?'':'none'}
function petFeed(f){const e=PE,ps=petStat(e.sel);if(e.sleep||e.eat>0)return;if(ps.h>=96){pMsg('Estou sem fome! 😋');sfx('empty');return}
 const fav=PFAV[SHOP.pt.it[e.sel].e]===f[0];e.eat=60;e.food=f[0];ps.h=Math.min(100,ps.h+(fav?40:22));ps.j=Math.min(100,ps.j+(fav?24:6));S.pcare++;wallet+=fav?2:1;pMsg(fav?'Amou! Era o preferido! 💖':'Nham nham!');sfx(fav?'orb':'star');asnd(SHOP.pt.it[e.sel].e,fav?'happy':'eat');if(fav)emit(e.x,e.y-70,10,{c:'#ff6a9a',sh:'h',v:2.4,g:-.03,l:44,s:4})}
function petAct(a){const e=PE;if(e.sleep)return;
 if(a==='eat'){e.panel=e.panel==='food'?null:'food';e.mode='idle'}
 else if(a==='play'){e.panel=null;e.mode=e.mode==='play'?'idle':'play';pMsg(e.mode==='play'?'Toque na tela para jogar a bolinha! 🎾':'Brincadeira encerrada')}
 else if(a==='sleep'){const ps=petStat(e.sel);e.panel=null;if(ps.e>=92){pMsg('Ainda não está com sono 😊');sfx('empty')}else{e.sleep=1;setMus(-1);pMsg('Shhh... zzz');asnd(SHOP.pt.it[e.sel].e,'sleep')}}
 else if(a==='take'){eq.pt=e.sel;save();sfx('cp');pMsg(SHOP.pt.it[e.sel].e+' vai com você nas aventuras!')}
 else if(a==='name'){const ps=petStat(e.sel);let n=null;try{n=prompt('Nome do bichinho:',ps.n)}catch(x){}if(n&&n.trim()){ps.n=n.trim().slice(0,12);save()}}
 petUI()}
function petWake(){PE.sleep=0;setMus(8);asnd(SHOP.pt.it[PE.sel].e,'call');petUI()}
function petPtr(x,y,down){const e=PE,ps=petStat(e.sel);if(e.sleep){if(down)petWake();return}
 if(Math.abs(x-e.x)<100&&y>e.y-170&&y<e.y+20){if(down||t%8===0){ps.j=Math.min(100,ps.j+(down?3:.6));emit(e.x,e.y-80,2,{c:'#ff6a9a',sh:'h',v:1.6,g:-.03,l:40,s:4});if(down){e.hug=24;sfx('heart');S.pcare++;asnd(SHOP.pt.it[e.sel].e,'call')}}return}
 if(!down)return;
 if(e.mode==='play'){if(y<250)y=250;const gy=Math.max(380,Math.min(470,y+60));e.ball={x:Math.max(40,Math.min(W-40,x)),y:Math.max(60,y-100),vy:0,gy,rest:0};e.tx=e.ball.x;e.ty=gy;sfx('jump')}
 else{e.tx=Math.max(60,Math.min(W-60,x));e.ty=Math.max(380,Math.min(470,y))}}
function petUpd(){t++;const e=PE,ps=petStat(e.sel);if(!e.sleep&&t%480===0&&Math.min(ps.h,ps.j,ps.e)<35)asnd(SHOP.pt.it[e.sel].e,'sad');else if(!e.sleep&&t%1000===0)asnd(SHOP.pt.it[e.sel].e,'call');decay(ps,1/3600);if(mt>0)mt--;if(e.msgT>0)e.msgT--;if(e.eat>0)e.eat--;if(e.hug>0)e.hug--;
 if(e.sleep){ps.e=Math.min(100,ps.e+.08);if(t%70===0)pop(e.x+30,e.y-100,'Z','#dcd0ff');if(ps.e>=100){pMsg('Acordou cheio de energia! ☀️');petWake()}return}
 const b=e.ball;if(b&&!b.rest){b.vy+=.5;b.y+=b.vy;if(b.y>=b.gy){b.y=b.gy;if(b.vy>3)b.vy=-b.vy*.45;else{b.vy=0;b.rest=1}}}
 const dx=e.tx-e.x,dy=e.ty-e.y,d=Math.hypot(dx,dy);e.mv=d>5;
 if(d>5){const sp=b?3:1.7;e.x+=dx/d*sp;e.y+=dy/d*sp;if(Math.abs(dx)>3)e.face=dx>0?1:-1}
 else if(!b&&--e.wt<=0){e.tx=100+Math.random()*760;e.ty=385+Math.random()*80;e.wt=160+Math.random()*220}
 if(b&&b.rest&&d<40){e.ball=null;ps.j=Math.min(100,ps.j+14);ps.e=Math.max(5,ps.e-5);S.pcare++;if(Math.random()<.4)wallet++;sfx('star');emit(e.x,e.y-70,8,{c:['#ffd23f','#fff'],sh:'s',v:2.6,g:.03,l:28,s:3});pop(e.x,e.y-110,'Pegou!','#fff');asnd(SHOP.pt.it[e.sel].e,'happy')}
 if(++e.tick%1800===0&&Math.min(ps.h,ps.j,ps.e)>=60){wallet++;pop(e.x,e.y-150,'+1 ★ carinho em dia','#ffd23f')}}

cv.addEventListener('pointerdown',e=>{if(st!=='play')return;const p=cvPos(e);if(gm==='care')carePtr(p[0],p[1],true);else if(gm==='petc')petPtr(p[0],p[1],true)});
cv.addEventListener('pointermove',e=>{if(st!=='play'||!e.buttons)return;const p=cvPos(e);if(gm==='care')carePtr(p[0],p[1],false);else if(gm==='petc')petPtr(p[0],p[1],false)});
[['cb-eat','eat'],['cb-bath','bath'],['cb-sleep','sleep'],['cb-dance','dance'],['cb-closet','closet']].forEach(a=>$(a[0]).onclick=()=>{ia();careAct(a[1])});
$('cb-done').onclick=careDone;$('cb-exit').onclick=toMenu;$('cb-pets').onclick=()=>{petStart()};
[['pb-eat','eat'],['pb-play','play'],['pb-sleep','sleep'],['pb-take','take'],['pb-name','name']].forEach(a=>$(a[0]).onclick=()=>{ia();petAct(a[1])});
$('pb-done').onclick=petWake;$('pb-care').onclick=()=>{careStart()};$('pb-exit').onclick=toMenu;
/* ===== v10: vozes da princesa e sons dos animais (sintetizados) ===== */
function vox(f0,f1,d,v,fq,ty){if(!AC||mute||!SB)return;const n=AC.currentTime,o=AC.createOscillator(),g=AC.createGain(),b=AC.createBiquadFilter(),lf=AC.createOscillator(),lg=AC.createGain();
 o.type=ty||'sawtooth';o.frequency.setValueAtTime(f0,n);o.frequency.exponentialRampToValueAtTime(Math.max(30,f1),n+d);
 b.type='bandpass';b.frequency.value=fq||900;b.Q.value=2.5;
 lf.frequency.value=22;lg.gain.value=f0*.025;lf.connect(lg);lg.connect(o.frequency);lf.start(n);lf.stop(n+d+.05);
 g.gain.setValueAtTime(.0001,n);g.gain.linearRampToValueAtTime(v,n+.02);g.gain.exponentialRampToValueAtTime(.0001,n+d);
 o.connect(b);b.connect(g);g.connect(SB);o.start(n);o.stop(n+d+.05)}
function nzS(d,v,fq){if(!AC||mute||!SB||!NB)return;const n=AC.currentTime,s=AC.createBufferSource(),g=AC.createGain(),f=AC.createBiquadFilter();
 s.buffer=NB;f.type='bandpass';f.frequency.value=fq;f.Q.value=1.2;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);s.connect(f);f.connect(g);g.connect(SB);s.start(n);s.stop(n+d+.02)}
const later=(ms,f)=>setTimeout(f,ms);
function asnd(e,kind){if(!AC||mute)return;kind=kind||'call';
 const base={
 '🐰':()=>{vox(1300,1700,.08,.16,2400,'sine');later(110,()=>vox(1500,1900,.07,.14,2600,'sine'))},
 '🐱':()=>{vox(520,900,.16,.2,1300);later(160,()=>vox(900,430,.38,.2,1000))},
 '🐶':()=>{vox(260,150,.13,.26,800);nzS(.1,.12,900);later(210,()=>{vox(280,160,.13,.26,800);nzS(.1,.12,900)})},
 '🐥':()=>{[0,90,180].forEach(m=>later(m,()=>vox(2400,3000,.06,.12,3200,'triangle')))},
 '🦄':()=>{vox(500,1100,.25,.2,1500);later(240,()=>vox(1100,420,.5,.2,1200))},
 '🐲':()=>{vox(120,70,.7,.3,500);nzS(.6,.12,300)},
 '🦊':()=>{vox(900,1500,.1,.2,1800);later(130,()=>vox(1500,800,.18,.2,1500))},
 '🐼':()=>{vox(220,190,.4,.2,500,'sine');later(300,()=>vox(330,270,.35,.18,600,'sine'))},
 '🐹':()=>{vox(1800,2300,.05,.14,2800,'triangle');later(90,()=>vox(1900,2400,.05,.14,2800,'triangle'))},
 '🧚':()=>{[1568,2093,2637].forEach((f,i)=>later(i*90,()=>tn(f,AC.currentTime,.35,'sine',.16,SB)))}}[e];
 if(!base)return;
 if(kind==='call')base();
 else if(kind==='happy'){base();later(380,base)}
 else if(kind==='sad'){vox(760,360,.55,.15,1000,'sine');later(500,()=>vox(660,320,.6,.13,900,'sine'))}
 else if(kind==='eat'){[0,150,300].forEach(m=>later(m,()=>nzS(.07,.14,700)));later(120,()=>vox(300,260,.2,.1,700,'sine'))}
 else if(kind==='sleep'){vox(140,100,.8,.12,300,'sine');later(900,()=>vox(130,95,.8,.1,300,'sine'))}}
function psnd(k){if(!AC||mute)return;
 if(k==='giggle')[0,90,180,270,360].forEach((m,i)=>later(m,()=>vox(700+i*90,(700+i*90)*1.15,.07,.15,2200,'triangle')));
 else if(k==='nham'){[0,140,280].forEach(m=>later(m,()=>nzS(.06,.15,650)));later(100,()=>vox(240,310,.4,.14,700,'sine'))}
 else if(k==='yawn')vox(520,210,.95,.16,900,'sine');
 else if(k==='oi'){vox(520,640,.12,.2,1500,'triangle');later(140,()=>vox(660,500,.2,.2,1400,'triangle'))}
 else if(k==='sad'){vox(620,330,.5,.14,1000,'sine');later(600,()=>vox(560,300,.55,.12,900,'sine'))}
 else if(k==='cheer'){[0,100,200].forEach((m,i)=>later(m,()=>vox(600+i*150,(600+i*150)*1.2,.09,.16,2000,'triangle')));later(380,()=>vox(500,950,.35,.2,1800,'triangle'))}
 else if(k==='splash')nzS(.12,.12,1800);
 else if(k==='ai')vox(720,340,.22,.22,1200)}
/* ===== animais desenhados (sombreados, animados) ===== */
const AN={
'🐰':{c:['#ffffff','#e4d8e2'],b:'#fff4f7',ear:'long',ei:'#ffb0c4',tail:'puff',nose:'#ff8fb0',wh:1},
'🐱':{c:['#ffcb8c','#df8a3c'],b:'#fff0dc',ear:'point',ei:'#ffb0b8',tail:'curve',nose:'#ff8fa0',pat:'stripes',wh:1},
'🐶':{c:['#ebbd7e','#b5773a'],b:'#fff0d6',ear:'floppy',ei:'#7a4420',tail:'wag',nose:'#2a1a1a',pat:'patch',tongue:1},
'🐥':{c:['#fff27a','#ffc72e'],b:'#fff9b8',ear:'none',tail:'tuft',nose:'#ff9a30',beak:1,rb:1.15},
'🦄':{c:['#ffffff','#e2d8f2'],b:'#ffffff',ear:'point',ei:'#ffc4e4',tail:'flow',nose:'#ffb0c8',horn:1,mane:1},
'🐲':{c:['#80e48e','#2f9e5a'],b:'#f0fbb0',ear:'horn',tail:'flame',nose:'#1f7a40',wings:1,spikes:1},
'🦊':{c:['#ffa655','#df5f18'],b:'#fff4e8',ear:'point',ei:'#2a1a1a',tail:'bush',nose:'#2a1a1a',wh:1,dark:'#3a2018'},
'🐼':{c:['#ffffff','#dcdce6'],b:'#ffffff',ear:'round',ei:'#222',tail:'puff',nose:'#222',pat:'panda'},
'🐹':{c:['#ffdca6','#e0aa62'],b:'#fff6e8',ear:'roundsm',ei:'#ffb0b8',tail:'none',nose:'#ff9aa8',cheek:1,rb:1.2}};
function drawAnimal(em,o){const a=AN[em];if(!a){drawFairy(o);return}
 const ph=o.ph||0,mv=o.mv?1:0,sl=o.sl,rb=a.rb||1,br=Math.sin(t*.06)*.8,bounce=mv?Math.abs(Math.sin(ph))*2:0,hap=o.hap,eat=o.eat||0;
 const c0=a.c[0],c1=a.c[1],dk=shade(c1,-.35),fur=(x,y,r)=>rg(x-r*.3,y-r*.4,r*.1,r*1.2,c0,c1);
 ctx.save();ctx.lineCap='round';ctx.lineJoin='round';
 ctx.save();ctx.scale(1,.24);ctx.fillStyle=rg(0,0,1,24,'rgba(20,10,20,.4)','rgba(20,10,20,0)');ctx.beginPath();ctx.arc(0,0,24,0,7);ctx.fill();ctx.restore();
 ctx.translate(0,-bounce);
 const wag=Math.sin(t*(hap?.5:.14))*(hap?10:5);
 // cauda
 if(a.tail==='puff'){ctx.fillStyle=fur(-21,-20,6);ctx.beginPath();ctx.arc(-21,-20,6.5,0,7);ctx.fill()}
 else if(a.tail==='curve'){ctx.strokeStyle=c1;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-17,-18);ctx.bezierCurveTo(-30,-18+wag*.4,-32,-38,-24,-42+wag*.3);ctx.stroke();ctx.strokeStyle=dk;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-27,-39);ctx.lineTo(-24,-42);ctx.stroke()}
 else if(a.tail==='wag'){ctx.strokeStyle=c1;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-18,-22);ctx.quadraticCurveTo(-26+wag*.2,-26,-27+wag*.6,-36);ctx.stroke()}
 else if(a.tail==='bush'||a.tail==='flow'||a.tail==='flame'){const bw=a.tail==='bush'?1:a.tail==='flow'?.8:.6;ctx.fillStyle=a.tail==='flow'?lgv(-40,-8,'#ffb0e0','#9ad8ff'):fur(-27,-24,12);ctx.beginPath();ctx.moveTo(-16,-20);ctx.bezierCurveTo(-30,-12+wag*.4,-40,-26+wag*.5,-34,-40+wag*.4);ctx.bezierCurveTo(-28,-34,-24,-32,-16,-26);ctx.closePath();ctx.fill();
  if(a.tail==='bush'){ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(-31,-35+wag*.3);ctx.bezierCurveTo(-36,-30,-39,-26,-34,-40+wag*.4);ctx.bezierCurveTo(-30,-42,-27,-38,-31,-35);ctx.fill()}
  if(a.tail==='flame'){const fx=-34,fy=-40+wag*.4;glow(fx,fy,12,'255,160,40',.6);ctx.fillStyle='#ff9a30';ctx.beginPath();ctx.moveTo(fx-4,fy);ctx.quadraticCurveTo(fx,fy-12-Math.sin(t*.3)*2,fx+4,fy);ctx.fill();ctx.fillStyle='#fff3a0';ctx.beginPath();ctx.moveTo(fx-2,fy);ctx.quadraticCurveTo(fx,fy-7,fx+2,fy);ctx.fill()}}
 else if(a.tail==='tuft'){ctx.fillStyle=c1;ctx.beginPath();ctx.moveTo(-19,-24);ctx.lineTo(-26,-30);ctx.lineTo(-22,-22);ctx.lineTo(-27,-22);ctx.lineTo(-19,-18);ctx.fill()}
 // asas atrás
 if(a.wings){ctx.fillStyle=shade(c1,-.2);[-1].forEach(()=>{ctx.beginPath();ctx.moveTo(-8,-30);ctx.quadraticCurveTo(-16,-52-Math.sin(t*.15)*3,-4,-50);ctx.quadraticCurveTo(-8,-44,-2,-36);ctx.closePath();ctx.fill()})}
 // pernas de trás
 const lg=(x,s)=>{const sw=Math.sin(ph+s)*4*mv;ctx.fillStyle=shade(c1,-.1);ctx.beginPath();ctx.ellipse(x+sw*.5,-4,5.5,7,0,0,7);ctx.fill();ctx.fillStyle=fur(x+sw,-1.5,6);ctx.beginPath();ctx.ellipse(x+sw+1.5,-2,6.5,3.6,0,0,7);ctx.fill()};
 lg(-14,0);lg(-5,Math.PI);
 // corpo
 const bx=-3,by=-19+br*.3,brx=17*rb,bry=13*rb;
 ctx.fillStyle=fur(bx,by,brx);ctx.beginPath();ctx.ellipse(bx,by,brx,bry,0,0,7);ctx.fill();
 ctx.fillStyle=a.b;ctx.globalAlpha=.9;ctx.beginPath();ctx.ellipse(bx+3,by+5,brx*.62,bry*.5,0,0,7);ctx.fill();ctx.globalAlpha=1;
 if(a.pat==='stripes'){ctx.strokeStyle=dk;ctx.globalAlpha=.5;ctx.lineWidth=2.2;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(-14+i*5,-31);ctx.quadraticCurveTo(-13+i*5,-26,-15+i*5.4,-22);ctx.stroke()}ctx.globalAlpha=1}
 if(a.pat==='patch'){ctx.fillStyle=shade(c1,-.22);ctx.globalAlpha=.85;ctx.beginPath();ctx.ellipse(-10,-24,6.5,5,.3,0,7);ctx.fill();ctx.globalAlpha=1}
 if(a.pat==='panda'){ctx.fillStyle='#262630';ctx.beginPath();ctx.ellipse(8,-23,6,9,0,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(-15,-22,6,9,0,0,7);ctx.fill()}
 if(a.spikes){ctx.fillStyle='#ffd23f';for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(-16+i*6,-31-Math.abs(i-2)*-.4);ctx.lineTo(-13+i*6,-37);ctx.lineTo(-10+i*6,-31);ctx.fill()}}
 ctx.fillStyle='rgba(255,255,255,.2)';ctx.beginPath();ctx.ellipse(-8,-27,8,3.4,-.2,0,7);ctx.fill();
 // pernas da frente
 lg(6,Math.PI*.5);lg(14,Math.PI*1.5);
 if(a.wings){ctx.fillStyle=c1;ctx.beginPath();ctx.moveTo(-2,-28);ctx.quadraticCurveTo(-12,-46-Math.sin(t*.15)*3,6,-46);ctx.quadraticCurveTo(0,-40,4,-32);ctx.closePath();ctx.fill()}
 if(a.beak){ctx.fillStyle=lgv(-30,-12,c0,c1);ctx.beginPath();ctx.ellipse(-4,-18,8+Math.sin(t*.4)*(mv?1.5:0),8,-.5,0,7);ctx.fill();ctx.fillStyle=shade(c1,-.12);ctx.beginPath();ctx.ellipse(-6,-20,7,5,.4,0,7);ctx.fill()}
 // cabeça
 const hx=11,hy=-35+br*.4,hr=12.5*(a.cheek?1.08:1);
 if(a.mane){ctx.fillStyle=lgv(-52,-18,'#ff9ad0','#8ad0ff');ctx.beginPath();ctx.moveTo(2,-44);ctx.bezierCurveTo(-8,-46,-10,-32,-8,-24);ctx.bezierCurveTo(-2,-30,2,-34,6,-40);ctx.closePath();ctx.fill()}
 const ear=(x,y,w,h,r,inn)=>{ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.fillStyle=fur(0,-h/2,h);ctx.beginPath();ctx.ellipse(0,-h/2,w,h/2,0,0,7);ctx.fill();if(inn){ctx.fillStyle=inn;ctx.beginPath();ctx.ellipse(0,-h/2+1,w*.55,h*.38,0,0,7);ctx.fill()}ctx.restore()};
 const flick=Math.sin(t*.09)*.08+(hap?Math.sin(t*.4)*.1:0);
 if(a.ear==='long'){ear(5,hy-9,4.4,22,-.25+flick,a.ei);ear(13,hy-10,4.2,22,.18+flick,a.ei)}
 else if(a.ear==='round'){ear(3,hy-8,5.2,7,-.3,a.ei);ear(17,hy-8,5.2,7,.3,a.ei)}
 else if(a.ear==='roundsm'){ear(4,hy-9,4.2,6,-.3,a.ei);ear(17,hy-9,4.2,6,.3,a.ei)}
 else if(a.ear==='point'){const tri=(x,s)=>{ctx.fillStyle=fur(x,hy-14,12);ctx.beginPath();ctx.moveTo(x-5,hy-8);ctx.lineTo(x+s*2+flick*20,hy-22);ctx.lineTo(x+5.5,hy-9);ctx.closePath();ctx.fill();ctx.fillStyle=a.dark||a.ei;ctx.globalAlpha=.85;ctx.beginPath();ctx.moveTo(x-2.6,hy-9);ctx.lineTo(x+s*1.6+flick*16,hy-18);ctx.lineTo(x+3,hy-9.4);ctx.closePath();ctx.fill();ctx.globalAlpha=1};tri(4,-1);tri(15,1)}
 else if(a.ear==='horn'){ctx.fillStyle='#ffe6a0';[[4,-1],[16,1]].forEach(h=>{ctx.beginPath();ctx.moveTo(h[0]-3,hy-9);ctx.lineTo(h[0]+h[1]*2,hy-20);ctx.lineTo(h[0]+3,hy-9);ctx.fill()})}
 ctx.fillStyle=fur(hx,hy,hr);ctx.beginPath();ctx.arc(hx,hy,hr,0,7);ctx.fill();
 if(a.cheek){ctx.fillStyle=shade(c0,.2);[[4,hy+5],[19,hy+5]].forEach(p=>{ctx.beginPath();ctx.arc(p[0],p[1],6,0,7);ctx.fill()})}
 if(a.pat==='panda'){ctx.fillStyle='#262630';ctx.beginPath();ctx.ellipse(6,hy-1,3.4,4.6,.4,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(16.5,hy-1.5,3,4.2,-.4,0,7);ctx.fill()}
 if(a.pat==='stripes'){ctx.strokeStyle=dk;ctx.globalAlpha=.5;ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(hx-2,hy-12);ctx.lineTo(hx-1,hy-8);ctx.moveTo(hx+3,hy-12);ctx.lineTo(hx+3,hy-8);ctx.moveTo(hx-5,hy-11);ctx.lineTo(hx-4,hy-8);ctx.stroke();ctx.globalAlpha=1}
 if(a.pat==='patch'){ctx.fillStyle=shade(c1,-.22);ctx.beginPath();ctx.ellipse(hx-6,hy-3,5,6,.2,0,7);ctx.fill()}
 if(a.ear==='floppy'){ctx.fillStyle=lgv(hy-10,hy+12,shade(c1,-.2),shade(c1,-.45));ctx.beginPath();ctx.ellipse(2,hy+2+Math.sin(t*.1)*.6,4.6,9,.2,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(19.5,hy+1,3.6,8,-.15,0,7);ctx.fill()}
 // focinho
 if(a.beak){ctx.fillStyle=lgv(hy-2,hy+6,'#ffb040','#ff8a1a');ctx.beginPath();ctx.moveTo(hx+9,hy+1);ctx.lineTo(hx+17,hy+3.5+(eat?Math.sin(t*.7)*1.5:0));ctx.lineTo(hx+9,hy+6);ctx.closePath();ctx.fill()}
 else{ctx.fillStyle=a.b;ctx.beginPath();ctx.ellipse(hx+6.5,hy+4.5,6,4.6,0,0,7);ctx.fill();
  ctx.fillStyle=a.nose;ctx.beginPath();ctx.ellipse(hx+10.8,hy+2.4,2.2,1.6,0,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.6)';ctx.beginPath();ctx.arc(hx+10.2,hy+1.9,.6,0,7);ctx.fill();
  ctx.strokeStyle='rgba(60,20,30,.75)';ctx.lineWidth=.9;ctx.beginPath();
  if(eat>0){ctx.fillStyle='#5a1428';ctx.beginPath();ctx.ellipse(hx+8,hy+7,2.6,1.4+Math.abs(Math.sin(t*.6))*1.6,0,0,7);ctx.fill();ctx.fillStyle='#ff7a9a';ctx.beginPath();ctx.ellipse(hx+8,hy+8,1.6,.8,0,0,7);ctx.fill()}
  else if(o.sad){ctx.moveTo(hx+5,hy+7.6);ctx.quadraticCurveTo(hx+8,hy+5.6,hx+11,hy+7.6);ctx.stroke()}
  else{ctx.moveTo(hx+6,hy+5.5);ctx.quadraticCurveTo(hx+8,hy+8.2,hx+10.6,hy+5.2);ctx.stroke();if(a.tongue&&hap){ctx.fillStyle='#ff7a9a';ctx.beginPath();ctx.ellipse(hx+8.6,hy+8.2,1.8,2.4,0,0,7);ctx.fill()}}}
 // olhos
 const bl=sl||(t%230<7),eye=(x,y,r)=>{if(bl||hap){ctx.strokeStyle='#2a1420';ctx.lineWidth=1.3;ctx.beginPath();ctx.arc(x,y+(hap?1.2:0),r*.9,hap?3.5:.2,hap?5.9:2.9);ctx.stroke();return}
  ctx.fillStyle=rg(x,y,.5,r,'#4a3028','#120a0e');ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();circ(x-r*.32,y-r*.36,r*.38,'rgba(255,255,255,.95)');circ(x+r*.34,y+r*.38,r*.17,'rgba(255,255,255,.7)')};
 eye(hx-2.4,hy-1.8,3.1);eye(hx+6.4,hy-2,2.6);
 if(a.wh){ctx.strokeStyle='rgba(60,40,40,.45)';ctx.lineWidth=.6;for(let i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(hx+8,hy+4+i);ctx.lineTo(hx+17,hy+2+i*2.5);ctx.stroke()}}
 ctx.fillStyle='rgba(255,120,150,.4)';ctx.beginPath();ctx.arc(hx+1,hy+5,2.6,0,7);ctx.fill();
 if(a.horn){ctx.fillStyle=lgv(hy-26,hy-10,'#fff4a8','#e0a010');ctx.beginPath();ctx.moveTo(hx+1,hy-10);ctx.lineTo(hx+4,hy-28);ctx.lineTo(hx+7,hy-10);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(160,100,0,.45)';ctx.lineWidth=.8;for(let i=0;i<3;i++){ctx.beginPath();ctx.moveTo(hx+1.8+i*.3,hy-13-i*5);ctx.lineTo(hx+6.2-i*.3,hy-16-i*5);ctx.stroke()}glow(hx+4,hy-26,8,'255,240,160',.5)}
 if(a.ear==='horn')glow(hx,hy-14,8,'255,230,160',.3);
 ctx.restore()}
function drawFairy(o){const fl=Math.sin(t*.25)*.35,bob=Math.sin(t*.1)*3;ctx.save();ctx.translate(0,-30+bob);
 ctx.save();ctx.scale(1,.24);ctx.translate(0,(30-bob)/.24);ctx.fillStyle=rg(0,0,1,16,'rgba(20,10,20,.3)','rgba(20,10,20,0)');ctx.beginPath();ctx.arc(0,0,16,0,7);ctx.fill();ctx.restore();
 glow(0,-6,32,'200,230,255',.35);
 [-1,1].forEach(s=>{ctx.save();ctx.translate(s*2,-8);ctx.rotate(s*(.6+fl));ctx.fillStyle=rg(0,-8,1,16,'rgba(255,255,255,.95)','rgba(170,220,255,.5)');ctx.beginPath();ctx.ellipse(0,-9,5,12,0,0,7);ctx.fill();ctx.rotate(s*.5);ctx.beginPath();ctx.ellipse(0,-6,3.6,8,0,0,7);ctx.fill();ctx.restore()});
 ctx.fillStyle=lgv(-8,16,'#ffb0e0','#c070e8');ctx.beginPath();ctx.moveTo(-3,-6);ctx.lineTo(3,-6);ctx.lineTo(8,12);ctx.quadraticCurveTo(0,15,-8,12);ctx.closePath();ctx.fill();
 ctx.fillStyle='#ffe0cc';ctx.beginPath();ctx.arc(0,-13,7,0,7);ctx.fill();ctx.fillStyle=lgv(-22,-8,'#ffd96a','#d9a53a');ctx.beginPath();ctx.arc(0,-15,7.4,3.3,6.1);ctx.fill();
 const bl=o.sl||(t%230<7);if(bl){ctx.strokeStyle='#3a2018';ctx.lineWidth=1;ctx.beginPath();ctx.arc(-2.6,-12.4,1.4,.2,2.9);ctx.arc(2.8,-12.4,1.4,.2,2.9);ctx.stroke()}else{circ(-2.6,-12.6,1.5,'#2a1a2e');circ(2.8,-12.6,1.5,'#2a1a2e');circ(-3,-13.1,.5,'#fff');circ(2.4,-13.1,.5,'#fff')}
 ctx.strokeStyle='#d04a7a';ctx.lineWidth=.8;ctx.beginPath();ctx.arc(0,-10.4,1.4,.3,2.8);ctx.stroke();circ(-4.6,-10.6,1.4,'rgba(255,120,150,.5)');circ(4.8,-10.6,1.4,'rgba(255,120,150,.5)');
 star(9,-20,3+Math.sin(t*.2),'#fff3a0');ctx.restore()}
function petSprite(em,x,y,face,sc,o){ctx.save();ctx.translate(x,y);ctx.scale(face*sc,sc);drawAnimal(em,o||{});ctx.restore()}

/* ===== v11: cenas mais realistas, pentear, escolha de música, HUD ===== */
let musPick='auto',wantMus=-1;
const TRACKS=[['Campo das Flores',0],['Floresta Encantada',1],['Praia Dourada',2],['Deserto do Entardecer',3],['Caverna de Cristal',4],['Montanha Nevada',5],['Vulcão de Fogo',6],['Reino das Nuvens',7],['Pântano Místico',9],['Cidade de Doces',10],['Ruínas Antigas',11],['Galáxia Estelar',12],['Caixinha de Música',13],['Aventura Épica',14],['Festa das Princesas',15],['Noite Estrelada',16],['Calma do Menu',8]];
function pickName(){return musPick==='auto'?'Automática':musPick===-1?'Sem música':(TRACKS.find(x=>x[1]===musPick)||['?'])[0]}
function noteMsg(s){const b=$('ban');b.innerHTML='🎵 <b>'+s+'</b>';b.classList.add('on');clearTimeout(noteMsg.h);noteMsg.h=setTimeout(()=>b.classList.remove('on'),2200)}
function setPick(v){musPick=v;save();const w=wantMus;mus=-2;setMus(w);const s=$('msel');if(s)s.value=String(v)}
function cyclePick(){const L2=['auto',-1].concat(TRACKS.map(x=>x[1])),i=L2.indexOf(musPick);setPick(L2[(i+1)%L2.length]);noteMsg('Música: '+pickName())}
function musUI(){const s=$('msel');s.innerHTML='';[['auto','Automática (muda por fase)'],[-1,'Sem música']].concat(TRACKS.map(x=>[x[1],x[0]])).forEach(o=>{const op=document.createElement('option');op.value=String(o[0]);op.textContent=o[1];s.appendChild(op)});s.value=String(musPick);
 s.onchange=()=>{const v=s.value;setPick(v==='auto'?'auto':+v);ia()}}

/* ----- HUD em vidro ----- */
function pnl(x,y,w,h){ctx.save();ctx.shadowColor='rgba(20,0,30,.35)';ctx.shadowBlur=10;ctx.shadowOffsetY=3;ctx.fillStyle=lgv(y,y+h,'rgba(70,24,86,.6)','rgba(34,8,48,.62)');ctx.beginPath();ctx.roundRect(x,y,w,h,12);ctx.fill();ctx.restore();
 ctx.strokeStyle='rgba(255,255,255,.38)';ctx.lineWidth=1.4;ctx.beginPath();ctx.roundRect(x,y,w,h,12);ctx.stroke();ctx.fillStyle=lgv(y,y+h*.5,'rgba(255,255,255,.16)','rgba(255,255,255,0)');ctx.beginPath();ctx.roundRect(x+2,y+2,w-4,h*.5,[10,10,2,2]);ctx.fill()}
function statBar(x,y,w,v,col){ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.roundRect(x,y,w,12,6);ctx.fill();const c=v<35?'#ff6a7a':col;ctx.fillStyle=lgv(y,y+12,shade(c,.35),shade(c,-.1));ctx.beginPath();ctx.roundRect(x,y,Math.max(8,w*v/100),12,6);ctx.fill();ctx.fillStyle='rgba(255,255,255,.35)';ctx.beginPath();ctx.roundRect(x+2,y+1.5,Math.max(4,w*v/100-4),3.5,2);ctx.fill()}

/* ----- quarto realista ----- */
function roomBG(night){
 let g=ctx.createLinearGradient(0,0,0,400);g.addColorStop(0,night?'#33265f':'#ffc9e3');g.addColorStop(.7,night?'#3a2c6c':'#ffdfee');g.addColorStop(1,night?'#2b2050':'#ffecf4');ctx.fillStyle=g;ctx.fillRect(0,0,W,400);
 ctx.fillStyle=night?'rgba(255,255,255,.03)':'rgba(255,255,255,.26)';for(let x=0;x<W;x+=60)ctx.fillRect(x,0,30,300);
 for(let y=0;y<4;y++)for(let x=0;x<13;x++)star(30+x*78+(y%2)*39,34+y*64,4,night?'rgba(255,255,255,.1)':'rgba(255,255,255,.6)');
 g=ctx.createLinearGradient(0,300,0,396);g.addColorStop(0,night?'#47397d':'#fff7ef');g.addColorStop(1,night?'#392c68':'#f2dfd2');ctx.fillStyle=g;ctx.fillRect(0,300,W,96);
 ctx.strokeStyle=night?'rgba(255,255,255,.12)':'rgba(160,110,90,.25)';ctx.lineWidth=2;for(let x=20;x<W;x+=160){ctx.beginPath();ctx.roundRect(x,314,136,68,6);ctx.stroke()}
 ctx.fillStyle='#fff';ctx.fillRect(0,296,W,8);ctx.fillStyle='rgba(0,0,0,.12)';ctx.fillRect(0,304,W,4);ctx.fillStyle=night?'#7a6ab0':'#fff';ctx.fillRect(0,392,W,13);ctx.fillStyle='rgba(0,0,0,.14)';ctx.fillRect(0,405,W,5);
 g=ctx.createLinearGradient(0,404,0,H);g.addColorStop(0,night?'#6b4a3c':'#eab98a');g.addColorStop(1,night?'#35241c':'#a87646');ctx.fillStyle=g;ctx.fillRect(0,404,W,H-404);
 ctx.strokeStyle='rgba(0,0,0,.14)';ctx.lineWidth=1.6;ctx.beginPath();for(let i=-9;i<=9;i++){ctx.moveTo(480+i*60,404);ctx.lineTo(480+i*150,H)}for(let k=0;k<5;k++){const y=412+k*k*7+k*14;ctx.moveTo(0,y);ctx.lineTo(W,y)}ctx.stroke();
 ctx.fillStyle=rg(480,470,10,420,'rgba(255,255,255,.16)','rgba(255,255,255,0)');ctx.fillRect(0,404,W,H-404);
 const wx=690,wy=58,ww=190,wh=190;
 g=ctx.createLinearGradient(0,wy,0,wy+wh);g.addColorStop(0,night?'#0b0f34':'#5fb8ff');g.addColorStop(1,night?'#2a2a6a':'#d8f0ff');ctx.fillStyle=g;ctx.fillRect(wx,wy,ww,wh);
 if(night){circ(wx+130,wy+58,24,'#fffbe0');circ(wx+141,wy+51,20,'#2a2a6a');for(let i=0;i<12;i++)circ(wx+hs(i)*ww,wy+hs(i+5)*wh*.8,1.2+hs(i)*.8,'#fff')}
 else{glow(wx+58,wy+58,70,'255,240,180',.8);circ(wx+58,wy+58,22,'#fff6c0');ctx.fillStyle='rgba(255,255,255,.9)';for(let i=0;i<2;i++){ctx.beginPath();ctx.ellipse(wx+120+i*26,wy+118-i*40,30,11,0,0,7);ctx.fill()}ctx.fillStyle='#7ac27a';ctx.beginPath();ctx.moveTo(wx,wy+wh);ctx.quadraticCurveTo(wx+60,wy+150,wx+ww,wy+wh);ctx.fill()}
 ctx.strokeStyle='#fff';ctx.lineWidth=9;ctx.strokeRect(wx,wy,ww,wh);ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(wx+ww/2,wy);ctx.lineTo(wx+ww/2,wy+wh);ctx.moveTo(wx,wy+wh/2);ctx.lineTo(wx+ww,wy+wh/2);ctx.stroke();
 ctx.fillStyle='#fff';ctx.fillRect(wx-12,wy+wh,ww+24,10);ctx.fillStyle='rgba(0,0,0,.16)';ctx.fillRect(wx-12,wy+wh+10,ww+24,4);
 const cur=(x0,dir)=>{ctx.fillStyle=lgv(wy,wy+wh,night?'#a05a98':'#ff9fcc',night?'#7a3a78':'#ff6aa8');ctx.beginPath();ctx.moveTo(x0,wy-12);ctx.quadraticCurveTo(x0+dir*34,wy+90,x0,wy+wh+12);ctx.lineTo(x0-dir*14,wy+wh+12);ctx.lineTo(x0-dir*14,wy-12);ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(255,255,255,.28)';ctx.lineWidth=1.2;for(let i=1;i<4;i++){ctx.beginPath();ctx.moveTo(x0-dir*i*3.5,wy-8);ctx.quadraticCurveTo(x0+dir*(i*6+8),wy+90,x0-dir*i*3.5,wy+wh+8);ctx.stroke()}};cur(wx-4,1);cur(wx+ww+4,-1);
 ctx.fillStyle='#d8c2a0';ctx.fillRect(wx-30,wy-20,ww+60,7);
 ctx.save();ctx.globalCompositeOperation='lighter';g=ctx.createLinearGradient(wx,wy,wx-260,wy+360);g.addColorStop(0,night?'rgba(150,170,255,.14)':'rgba(255,240,180,.2)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(wx+8,wy+8);ctx.lineTo(wx+ww-8,wy+8);ctx.lineTo(wx+ww-210,H);ctx.lineTo(wx-210,H);ctx.closePath();ctx.fill();ctx.restore();
 ctx.save();ctx.scale(1,.2);ctx.fillStyle=rg(480,2350,20,330,night?'#a070a8':'#ff92c4','#ff86bf00');ctx.beginPath();ctx.arc(480,2350,330,0,7);ctx.fill();ctx.restore();
 ctx.fillStyle=night?'#a05a8a':'#ff86bf';ctx.beginPath();ctx.ellipse(480,474,316,46,0,0,7);ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=5;ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=2;ctx.setLineDash([8,8]);ctx.beginPath();ctx.ellipse(480,474,276,36,0,0,7);ctx.stroke();ctx.setLineDash([]);
 ctx.strokeStyle=night?'#8a4a7a':'#ffb0d4';ctx.lineWidth=1.2;for(let a=0;a<48;a++){const an=a/48*6.283,x=480+Math.cos(an)*316,y=474+Math.sin(an)*46;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(an)*9,y+Math.sin(an)*2.4);ctx.stroke()}
 // cama
 ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.ellipse(170,408,150,12,0,0,7);ctx.fill();
 ctx.fillStyle=lgv(280,404,'#a06a3a','#6a4222');ctx.beginPath();ctx.roundRect(36,282,18,122,[9,9,0,0]);ctx.fill();ctx.fillStyle='#8a5a30';ctx.fillRect(46,350,250,52);ctx.fillStyle=lgv(330,352,night?'#9a8ad8':'#cfe8ff',night?'#6a5aa8':'#9ac8f0');ctx.beginPath();ctx.roundRect(50,316,240,40,12);ctx.fill();
 ctx.fillStyle=lgv(300,330,'#ffffff','#e2dcf0');ctx.beginPath();ctx.roundRect(58,298,74,32,14);ctx.fill();ctx.beginPath();ctx.roundRect(92,304,64,28,13);ctx.fill();
 ctx.fillStyle=lgv(326,364,night?'#d070b0':'#ff9fcc',night?'#a04888':'#ff6aa8');ctx.beginPath();ctx.moveTo(128,332);ctx.quadraticCurveTo(210,318,292,334);ctx.lineTo(292,366);ctx.lineTo(128,366);ctx.closePath();ctx.fill();for(let i=0;i<5;i++)heart(150+i*30,350+(i%2)*6,5,'rgba(255,255,255,.55)');ctx.strokeStyle='rgba(60,0,40,.15)';ctx.lineWidth=1.4;for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(150+i*45,334);ctx.quadraticCurveTo(155+i*45,350,150+i*45,366);ctx.stroke()}
 ctx.fillStyle='#6a4222';ctx.fillRect(48,396,12,10);ctx.fillRect(282,396,12,10);
 // mesa de cabeceira + abajur
 ctx.fillStyle='rgba(0,0,0,.16)';ctx.beginPath();ctx.ellipse(342,408,44,8,0,0,7);ctx.fill();ctx.fillStyle=lgv(340,404,'#b87a44','#7a4a26');ctx.beginPath();ctx.roundRect(312,346,60,58,6);ctx.fill();ctx.strokeStyle='rgba(0,0,0,.2)';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(312,374);ctx.lineTo(372,374);ctx.stroke();circ(342,360,2.6,'#ffd23f');circ(342,389,2.6,'#ffd23f');
 glow(342,300,night?110:60,'255,226,150',night?.6:.2);ctx.fillStyle='#ffd9a0';ctx.beginPath();ctx.moveTo(322,336);ctx.lineTo(362,336);ctx.lineTo(354,296);ctx.lineTo(330,296);ctx.closePath();ctx.fill();ctx.fillStyle='rgba(255,255,255,.4)';ctx.fillRect(330,296,10,40);ctx.fillStyle='#c98a5a';ctx.fillRect(339,336,6,10);
 // estante, quadros e planta
 ctx.fillStyle='rgba(0,0,0,.14)';ctx.fillRect(404,176,150,8);ctx.fillStyle=lgv(150,176,'#c98a52','#8a5a30');ctx.fillRect(402,166,150,10);
 [['#ff6a8a',16],['#6ac8ff',20],['#ffd23f',14],['#9a7aff',18],['#6ae08a',16]].forEach((b,i)=>{ctx.fillStyle=b[0];ctx.fillRect(412+i*20,166-b[1]-8,16,b[1]+8);ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(412+i*20,166-b[1]-8,3,b[1]+8)});
 ctx.fillStyle=lgv(120,166,'#d9a066','#a86a3a');circ(520,146,13,'#d9a066');circ(512,134,5,'#d9a066');circ(528,134,5,'#d9a066');circ(520,150,6,'#f2d0a0');circ(516,144,1.5,'#2a1a1a');circ(524,144,1.5,'#2a1a1a');
 ctx.fillStyle='#fff';ctx.fillRect(330,60,92,74);ctx.fillStyle='rgba(0,0,0,.14)';ctx.fillRect(334,64,92,74);ctx.fillStyle='#fff';ctx.fillRect(330,60,92,74);ctx.fillStyle=night?'#3a2a6a':'#ffd0e8';ctx.fillRect(338,68,76,58);heart(376,98,15,'#ff4f9a');heart(372,94,4,'rgba(255,255,255,.6)');
 ctx.fillStyle='#fff';ctx.fillRect(440,70,70,56);ctx.fillStyle=night?'#2a3a7a':'#cfe8ff';ctx.fillRect(446,76,58,44);star(475,98,14,'#ffd23f');
 ctx.fillStyle='rgba(0,0,0,.16)';ctx.beginPath();ctx.ellipse(626,410,36,8,0,0,7);ctx.fill();ctx.fillStyle=lgv(370,408,'#ff9a6a','#c85a3a');ctx.beginPath();ctx.moveTo(604,372);ctx.lineTo(648,372);ctx.lineTo(642,408);ctx.lineTo(610,408);ctx.closePath();ctx.fill();
 for(let i=0;i<7;i++){const a=-2.6+i*.65;ctx.fillStyle=lgv(300,372,'#7ae08a','#2f9e5a');ctx.beginPath();ctx.ellipse(626+Math.cos(a)*14,350+Math.sin(a)*22,7,20,a+1.57,0,7);ctx.fill()}
 ctx.strokeStyle=night?'rgba(255,230,170,.6)':'rgba(255,220,120,.9)';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(0,18);ctx.quadraticCurveTo(240,70,480,24);ctx.quadraticCurveTo(720,-14,960,40);ctx.stroke();
 for(let i=0;i<14;i++){const x=i*72+20,y=i<7?18+Math.sin(i/6*3.14)*28+ (i*3):26+Math.sin((i-7)/6*3.14)*-10;glow(x,y+4,night?16:8,'255,230,150',night?.7:.3);star(x,y+4,4.4,'#ffe27a')}}

/* ----- cuidar da princesa (com pentear) ----- */
function careAct(a){if(CR.mode!=='idle')return;
 if(a==='eat'){CR.panel=CR.panel==='food'?null:'food'}
 else if(a==='closet'){CR.panel=CR.panel==='closet'?null:'closet'}
 else if(a==='bath'){CR.panel=null;if(cst.b>=95){cMsg('Já estou limpinha! ✨');sfx('empty')}else{CR.mode='bath';cMsg('Esfregue a princesa com o dedo!')}}
 else if(a==='comb'){CR.panel=null;CR.mode='comb';CR.comb=0;cMsg('Passe o pente no cabelo dela 💇')}
 else if(a==='sleep'){CR.panel=null;if(cst.e>=92){cMsg('Ainda não estou com sono 😊');sfx('empty')}else{CR.mode='sleep';setMus(-1);cMsg('Boa noite... zzz');psnd('yawn')}}
 else if(a==='dance'){CR.panel=null;if(cst.e<15){cMsg('Estou cansada demais 😴');sfx('empty')}else{CR.dance=240;cst.j=Math.min(100,cst.j+25);cst.e=Math.max(5,cst.e-10);S.care++;wallet++;cMsg('Vamos dançar! 💃');sfx('win');psnd('cheer')}}
 careUI()}
function carePtr(x,y,down){const R=CR,top=R.py-61*R.ps,inside=x>480-60*R.ps/3.2*1.2&&x<480+60*R.ps/3.2*1.2&&y>top&&y<R.py;
 if(R.mode==='sleep'){if(down)careDone();return}
 if(!inside)return;
 if(R.mode==='comb'){if(y<R.py-26*R.ps){R.comb++;emit(x,y,2,{c:['#fff','#ffe27a'],sh:'s',v:1.2,g:-.02,l:30,s:3});if(R.comb%8===0)sfx('star');
   if(R.comb>=45){R.mode='idle';cst.j=Math.min(100,cst.j+12);S.care++;wallet++;cMsg('Cabelo lindo! ✨');psnd('giggle');sfx('win');careUI()}}return}
 if(R.mode==='bath'){cst.b=Math.min(100,cst.b+.9);emit(x,y,2,{c:['#fff','#bfe6ff'],v:1.2,g:-.02,l:40,s:5});if(t%6===0){sfx('star');psnd('splash')}
  if(cst.b>=100){R.mode='idle';S.care++;wallet+=2;cMsg('Limpinha e cheirosa! 🛁');sfx('win');psnd('giggle');emit(480,R.py-120,16,{c:'#ff9ab8',sh:'h',v:3,g:-.03,l:50,s:4});careUI()}return}
 if(down&&R.mode==='idle'&&R.hug<=0){R.hug=30;cst.j=Math.min(100,cst.j+2);sfx('heart');psnd('giggle');emit(x,y-20,6,{c:'#ff6a9a',sh:'h',v:2,g:-.03,l:40,s:4})}}
function careDone(){if(CR.mode==='sleep'){setMus(8);psnd('oi')}CR.mode='idle';careUI()}
function drawCare(){const R=CR,night=R.mode==='sleep'||isNight(),mood=Math.min(cst.h,cst.b,cst.e,cst.j),sad=mood<35&&R.mode==='idle';roomBG(night);
 R.py+=((R.panel?400:470)-R.py)*.12;R.ps+=((R.panel==='closet'?2.6:R.panel?3:3.6)-R.ps)*.12;
 const sc=R.ps,hop=(R.hug>0?Math.abs(Math.sin(R.hug*.3))*28:0)+(R.dance>0?Math.abs(Math.sin(t*.25))*26:0),py=R.py-hop;
 ctx.save();ctx.translate(480,py);ctx.scale(sc,sc*(1+Math.sin(t*.05)*.006));
 drawPrincess(cpal(sel),R.dance>0?(Math.floor(t/22)%2?1:-1):1,{ph:R.dance>0?t*.3:0,run:R.dance>0?1:0,air:0,atk:R.eat>0&&Math.floor(t/6)%2?1:0,sl:R.mode==='sleep',sad,hx:R.dance>0?Math.sin(t*.25)*3:0,hy:0,wp:1,wc:FCS()[0]});
 if(cst.b<75){const n=Math.min(14,Math.round((100-cst.b)/100*14));for(let i=0;i<n;i++){const q=R.spots[i];ctx.fillStyle='rgba(110,70,40,.5)';ctx.beginPath();ctx.arc(q.x,q.y,q.r,0,7);ctx.fill()}}
 if(sad){ctx.fillStyle='rgba(150,215,255,.9)';ctx.beginPath();ctx.ellipse(2.2,-35+((t*.15)%5),.9,1.5,0,0,7);ctx.fill()}
 ctx.restore();
 if(R.mode==='comb'){ctx.save();ctx.translate(480+Math.sin(t*.2)*24,py-61*sc+20);ctx.rotate(.5);ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.roundRect(-30,-6,60,12,4);ctx.fill();ctx.fillStyle='#fff';for(let i=-4;i<=4;i++)ctx.fillRect(i*6-1,6,2,10);ctx.restore()}
 if(R.mode==='bath'){for(let i=0;i<14;i++){const a=hs(i)*6.28+t*.01,bx=480+Math.cos(a)*(30+hs(i+4)*70)*sc/3.2,by=py-hs(i+7)*150*sc/3.2,br=6+hs(i+2)*10;ctx.fillStyle=rg(bx-br*.3,by-br*.3,1,br,'rgba(255,255,255,.95)','rgba(190,225,255,.45)');ctx.beginPath();ctx.arc(bx,by,br,0,7);ctx.fill()}}
 if(R.eat>0){const pr=1-R.eat/75;if(pr<.35){const k=pr/.35,mx=480+5.4*sc,my=py-33.6*sc;ctx.font='56px sans-serif';ctx.textAlign='center';ctx.fillStyle='#000';ctx.fillText(R.food,300+(mx-300)*k,520+(my-520)*k-Math.sin(k*3.14)*60)}}
 const v=[cst.h,cst.b,cst.e,cst.j],mi=v.indexOf(Math.min(...v));
 if(v[mi]<35&&R.mode==='idle'){const bx=600,by=py-61*sc-10+Math.sin(t*.1)*4;ctx.fillStyle='rgba(255,255,255,.94)';ctx.beginPath();ctx.ellipse(bx,by,34,28,0,0,7);ctx.fill();circ(bx-30,by+30,6,'rgba(255,255,255,.9)');circ(bx-40,by+42,3,'rgba(255,255,255,.9)');ctx.font='34px sans-serif';ctx.textAlign='center';ctx.fillStyle='#000';ctx.fillText(['🍓','🛁','💤','💖'][mi],bx,by+12)}
 if(R.mode==='sleep'){ctx.fillStyle='rgba(8,0,30,.5)';ctx.fillRect(0,0,W,H)}
 drawParts();ctx.fillStyle=VG;ctx.fillRect(0,0,W,H);
 pnl(10,10,250,118);['🍓','🛁','💤','💖'].forEach((ic,i)=>{ctx.font='18px sans-serif';ctx.textAlign='left';ctx.fillStyle='#fff';ctx.fillText(ic,20,36+i*26);statBar(52,26+i*26,196,v[i],['#ffb03a','#6ac8ff','#a08aff','#ff6a9a'][i])});
 pnl(W/2-120,10,240,36);txt('♛ '+pname,W/2,36,20,'#fff');pnl(W-150,10,140,36);star(W-126,28,11,'#ffd23f');txt('× '+wallet,W-106,36,20,'#fff','left');
 if(R.msgT>0){ctx.globalAlpha=Math.min(1,R.msgT/30);txt(R.msg,W/2,172,28,'#fff','center',6);ctx.globalAlpha=1}}

/* ----- jardim realista ----- */
function petDraw(tx,ty){if(!eq.pt)return;const e=(SHOP.pt.it[eq.pt]||{}).e;if(!e)return;if(!PT.x||Math.hypot(PT.x-tx,PT.y-ty)>400){PT.x=tx;PT.y=ty}
 const dx=tx-PT.x;if(Math.abs(dx)>2)PT.face=dx>0?1:-1;PT.x+=dx*.1;PT.y+=(ty-PT.y)*.1;
 petSprite(e,PT.x,PT.y+24+Math.sin(t*.12)*2,PT.face||1,.5,{ph:t*.3,mv:Math.hypot(dx,ty-PT.y)>6,hap:true})}
function drawPet(){const e=PE,ps=petStat(e.sel),it=SHOP.pt.it[e.sel],night=isNight()||e.sleep;
 if(!e.bg){L=build(0,1);th=TH[0];mkCloud();e.bg=1}
 cam=t*.2;drawBG();
 let g=ctx.createLinearGradient(0,372,0,H);g.addColorStop(0,'#7fd65e');g.addColorStop(.5,'#4fae3e');g.addColorStop(1,'#2f8a34');ctx.fillStyle=g;ctx.fillRect(0,372,W,H-372);
 ctx.fillStyle=rg(480,470,10,460,'rgba(255,255,200,.16)','rgba(255,255,200,0)');ctx.fillRect(0,372,W,H-372);
 for(let i=0;i<260;i++){const x=hs(i)*W,y=376+hs(i+9)*160,k=(y-372)/170,h=5+k*12,sw=Math.sin(t*.04+x*.05)*2.5*k;ctx.strokeStyle=hs(i+3)>.5?'#9ff07a':'#3f9a3a';ctx.lineWidth=1+k;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+sw*.5,y-h*.6,x+sw,y-h);ctx.stroke()}
 for(let i=0;i<22;i++){const x=hs(i+30)*W,y=392+hs(i+40)*140,r=2+(y-380)/40;circ(x,y,r,['#ff9ac8','#fff','#ffd23f','#b58cff'][i%4]);circ(x,y,r*.4,'#ffd23f')}
 ctx.fillStyle='#fff';for(let x=6;x<W;x+=44){ctx.fillStyle=lgv(330,384,'#ffffff','#e6dcd0');ctx.beginPath();ctx.roundRect(x,330,24,56,[10,10,0,0]);ctx.fill()}ctx.fillStyle='#f4ede4';ctx.fillRect(0,346,W,8);ctx.fillRect(0,368,W,8);ctx.fillStyle='rgba(0,0,0,.14)';ctx.fillRect(0,376,W,5);
 tree(110,388,120,'#6fd35a','#2f7a38');tree(850,388,140,'#7ee060','#2d7a38');
 if(night){ctx.fillStyle='rgba(10,20,64,.55)';ctx.fillRect(0,0,W,H);for(let i=0;i<50;i++){ctx.fillStyle='rgba(255,255,255,'+(.4+.4*Math.sin(t*.04+i))+')';ctx.fillRect(hs(i)*W,hs(i+50)*260,1.6,1.6)}glow(790,90,90,'255,250,210',.5);circ(790,90,28,'#fffbe0');circ(802,82,24,'#1c2a60')}
 const b=e.ball;if(b){ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(b.x,b.gy+10,12,4,0,0,7);ctx.fill();ctx.fillStyle=rg(b.x-3,b.y-3,1,12,'#ff9ab0','#d02a4a');ctx.beginPath();ctx.arc(b.x,b.y,11,0,7);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=1.4;ctx.beginPath();ctx.arc(b.x,b.y,8,.4,2.4);ctx.stroke()}
 const bn=e.sleep?0:(e.hug>0?Math.abs(Math.sin(e.hug*.4))*22:0),hap=e.hug>0||(ps.j>85&&!e.mv&&!e.sleep),sad=Math.min(ps.h,ps.j,ps.e)<35;
 petSprite(it.e,e.x,e.y-bn,e.face,2.8,{ph:t*.3,mv:e.mv&&!e.sleep,eat:e.eat>0?1:0,sl:e.sleep,hap,sad});
 if(e.eat>0){ctx.font='40px sans-serif';ctx.textAlign='center';ctx.fillStyle='#000';ctx.fillText(e.food,e.x+e.face*62,e.y-70+Math.sin(t*.5)*5)}
 if(e.sleep){ctx.fillStyle='rgba(8,0,30,.4)';ctx.fillRect(0,0,W,H)}
 ctx.font='600 15px Fredoka,sans-serif';ctx.textAlign='center';const nw=ctx.measureText(ps.n).width+20;ctx.fillStyle='rgba(40,0,30,.55)';ctx.beginPath();ctx.roundRect(e.x-nw/2,e.y-196,nw,22,11);ctx.fill();ctx.fillStyle='#fff';ctx.fillText(ps.n,e.x,e.y-180);
 const v=[ps.h,ps.j,ps.e],mi=v.indexOf(Math.min(...v));
 if(v[mi]<35&&!e.sleep){const bx=e.x+80,by=e.y-212+Math.sin(t*.1)*4;ctx.fillStyle='rgba(255,255,255,.94)';ctx.beginPath();ctx.ellipse(bx,by,30,25,0,0,7);ctx.fill();ctx.font='30px sans-serif';ctx.fillStyle='#000';ctx.fillText(['🍖','💖','💤'][mi],bx,by+10)}
 if(!night){drawWx()}else{for(let i=0;i<16;i++){const x=(hs(i)*W+Math.sin(t*.01+i)*40+W)%W,y=300+hs(i+5)*220+Math.sin(t*.02+i*2)*16,a=.4+.6*Math.abs(Math.sin(t*.03+i));glow(x,y,10,'255,240,120',a*.6);circ(x,y,1.8,'rgba(255,250,170,'+a+')')}}
 drawParts();ctx.fillStyle=VG;ctx.fillRect(0,0,W,H);
 pnl(10,10,250,92);['🍖','💖','💤'].forEach((ic,i)=>{ctx.font='18px sans-serif';ctx.textAlign='left';ctx.fillStyle='#fff';ctx.fillText(ic,20,36+i*26);statBar(52,26+i*26,196,v[i],['#ffb03a','#ff6a9a','#a08aff'][i])});
 pnl(W-150,10,140,36);star(W-126,28,11,'#ffd23f');txt('× '+wallet,W-106,36,20,'#fff','left');
 if(eq.pt===e.sel)txt('🎒 acompanha você',W-80,70,14,'#fff','center',3);
 if(e.msgT>0){ctx.globalAlpha=Math.min(1,e.msgT/30);txt(e.msg,W/2,190,28,'#fff','center',6);ctx.globalAlpha=1}}
function petPtrFix(){}
$('cb-comb').onclick=()=>{ia();careAct('comb')};
$('b-mu').onclick=()=>{ia();cyclePick()};
musUI();

const SHX=$('shc').getContext('2d');
$('b-care').onclick=()=>{ia();careStart()};$('b-pets').onclick=()=>{ia();petStart()};
load();L=build(0,1);th=TH[0];mkCloud();P={x:0,y:0,vx:0,vy:0,w:26,h:46,face:1,ch:0,on:true};
$('rec').textContent=best?'Recorde: '+best+' pontos':'';setMus(8);upCards();
upW();{const dk=new Date().toDateString(),yd=new Date(Date.now()-864e5).toDateString();if(dd!==dk){sk=dd===yd?Math.min(sk+1,7):1;dd=dk;const bn=10+sk*5;wallet+=bn;save();upW();setTimeout(()=>banner(['d','🎁','Bônus diário · dia '+sk,'',bn],'Presente'),1200)}if(ms.d!==dk){ms={d:dk,b:{kills:S.kills,coins:S.coins,orbs:S.orbs},ok:[0,0,0]};save()}}
setPad();chestUI();chk();
requestAnimationFrame(loop);
