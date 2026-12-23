// Christmas touch for every game: falling snow and a string of twinkle lights along the top.
// It only decorates. It never catches taps, never touches saved progress, and turns itself off after New Year's Day.
// To bring it back next year, change the two dates (months count from 0, so 11 is December).
(()=>{
const START=new Date(2026,11,1),END=new Date(2027,0,2);
const isChristmas=()=>{const now=new Date();return now>=START&&now<END;};
if(!isChristmas())return;

const COLORS=['#ff3b5c','#ffc21a','#2fc65b','#3aa0ff','#ff7ad1'];
const FLAKE='<svg viewBox="-10 -10 20 20" width="100%" height="100%"><g stroke="#8cc4ee" stroke-width="4.4" stroke-linecap="round"><path d="M0-8V8M-7-4 7 4M-7 4 7-4"/></g><g stroke="#fff" stroke-width="2.4" stroke-linecap="round"><path d="M0-8V8M-7-4 7 4M-7 4 7-4"/></g></svg>';

const style=document.createElement('style');
style.textContent=`
#xmas{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:50}
#xmas svg{display:block}
#xmas .lights{position:absolute;top:0;left:0}
#xmas .bulb{animation:xmasTwinkle 2.4s ease-in-out infinite}
#xmas .fall{position:absolute;top:-24px;animation:xmasFall linear infinite}
#xmas .sway{animation:xmasSway ease-in-out infinite alternate}
#xmas .dot{border-radius:50%;background:#fff;box-shadow:0 0 0 1px rgba(120,180,230,.55)}
@keyframes xmasFall{to{transform:translateY(calc(100vh + 48px))}}
@keyframes xmasSway{from{transform:translateX(-14px) rotate(-40deg)}to{transform:translateX(14px) rotate(40deg)}}
@keyframes xmasTwinkle{0%,100%{opacity:1}50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){#xmas .fall{display:none}#xmas .bulb{animation:none}}`;

const box=document.createElement('div');
box.id='xmas';
box.setAttribute('aria-hidden','true');
const rand=(a,b)=>a+Math.random()*(b-a);

function lights(w){
  const swags=Math.max(3,Math.round(w/130)),sw=w/swags,sag=7,perSwag=4;
  let wire='M0 1',bulbs='';
  for(let i=0;i<swags;i++){
    wire+=`Q${(i+.5)*sw} ${1+sag*2} ${(i+1)*sw} 1`;
    for(let j=0;j<perSwag;j++){
      const t=(j+.5)/perSwag,x=(i+t)*sw,y=1+4*sag*t*(1-t),n=i*perSwag+j;
      bulbs+=`<g class="bulb" style="animation-delay:${-(n*.7%2.4)}s"><rect x="${x-1.5}" y="${y-1}" width="3" height="3" fill="#2c6e49"/><ellipse cx="${x}" cy="${y+5.5}" rx="3.4" ry="4.6" fill="${COLORS[n%COLORS.length]}"/><ellipse cx="${x-1}" cy="${y+4}" rx="1" ry="1.5" fill="#fff" opacity=".8"/></g>`;
    }
  }
  return `<svg class="lights" width="${w}" height="24"><path d="${wire}" fill="none" stroke="#2c6e49" stroke-width="1.6"/>${bulbs}</svg>`;
}

function snow(w,h){
  const count=Math.min(34,Math.max(14,Math.round(w*h/26000)));
  let out='';
  for(let i=0;i<count;i++){
    const fancy=i%4===0,size=fancy?rand(11,16):rand(4,8),secs=rand(9,17);
    out+=`<div class="fall" style="left:${rand(0,100)}%;width:${size}px;height:${size}px;opacity:${rand(.65,.95)};animation-duration:${secs}s;animation-delay:${-rand(0,secs)}s"><div class="sway${fancy?'':' dot'}" style="width:100%;height:100%;animation-duration:${rand(2.5,4.5)}s">${fancy?FLAKE:''}</div></div>`;
  }
  return out;
}

let lastW=0;
function decorate(){
  if(!isChristmas()){box.remove();return;}
  if(innerWidth===lastW)return;
  lastW=innerWidth;
  box.innerHTML=snow(innerWidth,innerHeight)+lights(innerWidth);
}
document.head.append(style);
document.body.append(box);
decorate();
addEventListener('resize',decorate);
document.addEventListener('visibilitychange',decorate);
})();
