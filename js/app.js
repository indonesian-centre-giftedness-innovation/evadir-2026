// Logika game: navigasi, animasi, bar boss, dan suara
const COL=[G,R,Y,C,V];
const pages=[{t:'start'},{t:'select'}];
DATA.forEach((a,i)=>a.forEach(s=>pages.push({p:i,s})));pages.push({t:'end'});
const $=q=>document.querySelector(q),view=$('#view');let i=0;
const team=()=>'<div class="team">'+P.map((p,k)=>`<button class="hero" data-p="${k}" style="--c:${p.c}"><img src="${IMG[p.k]}" alt="${p.n}">${p.n}</button>`).join('')+'</div>';
function show(n){i=Math.max(0,Math.min(pages.length-1,n));const g=pages[i];
 if(g.t)view.innerHTML='<div class="center">'+(g.t=='start'?'<h1>EVALUASI DIRI<br>IT RND</h1>'+team()+'<button class="go">START</button>':g.t=='select'?'<h2>PLAYERS</h2>'+team():'<h1>NOAH<br>SCHUMACHER</h1><button class="go" data-ans="1">Answer</button>')+'</div>';
 else{const p=P[g.p],[title,boxes,swot]=g.s;
  view.innerHTML=`<header style="--c:${p.c}"><img src="${IMG[p.k]}" alt=""><div><h2>${title}</h2><p>${p.n}</p></div></header><div id="body" class="${swot?'swot':''}">`+boxes.map(([h,t],k)=>`<section class="box" style="--b:${COL[swot?[0,1,3,2][k]:[0,1,3][k%3]]};--d:${k*.15}s"><h3>${h}</h3><ul>${t.map((x,j)=>`<li style="--j:${j}">${x}</li>`).join('')}</ul></section>`).join('')+'</div>';
  const b=$('#body');let f=25;while(f>13&&[...b.children].some(x=>x.scrollHeight>x.clientHeight+1))b.style.fontSize=--f+'px';}
 $('#bar i').style.width=i/(pages.length-1)*100+'%';$('#num').textContent=(i+1)+'/'+pages.length}
view.onclick=e=>{const t=e.target.closest('button');if(!t)return;if(t.dataset.ans){beep([523,659,784,1047,1319]);return}show(t.dataset.p!=null?pages.findIndex(x=>x.p==t.dataset.p):1)};
$('#prev').onclick=()=>prev();$('#next').onclick=()=>next();$('#menu').onclick=()=>show(1);
const full=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();$('#full').onclick=full;
addEventListener('keydown',e=>{if(['ArrowRight','PageDown',' '].includes(e.key)){e.preventDefault();next()}else if(['ArrowLeft','PageUp'].includes(e.key))prev();else if(e.key=='f')full()});
const fit=()=>$('#stage').style.transform=`translate(-50%,-50%) scale(${Math.min(innerWidth/1280,innerHeight/720)})`;
addEventListener('resize',fit);fit();show(0);
let ac,on=true;
function beep(notes,type='square'){if(!on)return;ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();
 notes.forEach((f,k)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+k*.07;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.12);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.13)})}
function burst(x,y){for(let k=0;k<14;k++){const d=document.createElement('i'),a=k/14*6.28;d.className='bit';d.style.cssText=`left:${x}px;top:${y}px;background:${[G,R,Y,C,V][k%5]};--x:${Math.cos(a)*90}px;--y:${Math.sin(a)*90}px`;document.body.append(d);setTimeout(()=>d.remove(),750)}}
document.addEventListener('click',e=>{burst(e.clientX,e.clientY);const b=e.target.closest('button');if(!b){beep([440]);return}
 if(b.id=='snd'){on=!on;b.textContent='Suara: '+(on?'on':'off')}
 if(b.matches('.go'))beep([523,659,784,1047]);else if(b.matches('.hero'))beep([392,587,880]);else if(b.id=='prev')beep([520,390]);else beep([660,990])},true);
addEventListener('keydown',e=>{if(['ArrowRight','PageDown',' '].includes(e.key))beep([660,990]);else if(['ArrowLeft','PageUp'].includes(e.key))beep([520,390])});

const done=new Set(),first=p=>pages.findIndex(x=>x.p===p);
function next(){const g=pages[i];
 if(i==1){const p=[0,1,2,3].find(p=>!done.has(p));return show(p==null?pages.length-1:first(p))}
 if(g.p!=null&&pages[i+1].p!==g.p){done.add(g.p);beep([784,659,523,392,1047],'sawtooth');
  const d=document.createElement('div');d.className='ko px';d.textContent='BOSS DEFEATED!';$('#stage').append(d);setTimeout(()=>d.remove(),1100);
  const h=$('.hp i');if(h)h.style.width='0';return show(1,1000)}
 show(i+1)}
function prev(){const g=pages[i];show(i==1?0:(i==pages.length-1||(g.p!=null&&i==first(g.p)))?1:i-1)}
let wait;const draw=show;
show=(n,ms)=>{clearTimeout(wait);if(ms){wait=setTimeout(()=>show(n),ms);return}
 draw(n);const g=pages[i];
 if(i==0)done.clear();
 if(i==1)view.querySelectorAll('.hero').forEach(b=>{if(done.has(+b.dataset.p)){b.classList.add('done');b.append(' ✓')}});
 if(g.p!=null){const t=pages.filter(x=>x.p===g.p).length,k=i-first(g.p),b=document.createElement('div');
  b.className='boss px';b.innerHTML=`<span>BOSS HP ${Math.round((t-k)/t*100)}%</span><div class="hp${k==t-1?' low':''}"><i style="width:${(t-Math.max(k-1,0))/t*100}%"></i></div>`;
  $('header').append(b);const bar=b.querySelector('i');bar.offsetWidth;bar.style.width=(t-k)/t*100+'%'}};
document.fonts.ready.then(()=>show(i));
