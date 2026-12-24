/* The messy desk on the About page. Things fall in, can be dragged, thrown and tapped, and one button puts them in order.
   Physics by Matter.js (matter.min.js, MIT). With reduced motion the desk starts tidy and stays still.
   To add something: put it in THINGS with a size, and in one of the GROUPS. */
window.messyDesk=function(host){
const M=window.Matter,calm=matchMedia("(prefers-reduced-motion:reduce)").matches,I="var(--navy-900)",P="#fbfaf7",C="var(--coral-500)",B="var(--butter-100)";
const svg=(w,h,m)=>`<svg viewBox="0 0 ${w} ${h}" fill="${P}" stroke="${I}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${m}</svg>`;
const photo=(src,alt,cap)=>`<div class="desk-photo${cap?"":" bare"}"><img src="assets/${src}.webp" alt="${alt}" draggable="false">${cap?`<span>${cap}</span>`:""}</div>`;
const ART={
  pad:svg(170,112,`<path d="M48 14C62 8 70 18 85 18S108 8 122 14C146 24 166 74 158 96C152 112 134 104 118 84H52C36 104 18 112 12 96C4 74 24 24 48 14Z"/><path d="M50 34V58M38 46H62" stroke-width="9"/><circle cx="118" cy="35" r="6.5" fill="${C}"/><circle cx="132" cy="47" r="6.5" fill="${B}"/><circle cx="104" cy="47" r="6.5" fill="${B}"/><circle cx="118" cy="59" r="6.5" fill="${C}"/><path d="M76 38H82M88 38H94M24 70C20 78 18 86 20 92M148 72C152 80 152 86 150 90" stroke-width="3"/>`),
  bell:svg(190,84,`<path d="M52 34H138V50H52Z"/><path d="M66 34V50M78 34V50M90 34V50M102 34V50M114 34V50M126 34V50" stroke-width="2.4"/><path d="M4 34H12V50H4ZM186 34H178V50H186Z"/><rect x="12" y="16" width="16" height="52" rx="5" fill="${I}"/><rect x="28" y="4" width="24" height="76" rx="7" fill="${I}"/><rect x="138" y="4" width="24" height="76" rx="7" fill="${I}"/><rect x="162" y="16" width="16" height="52" rx="5" fill="${I}"/><path d="M36 16V52M146 16V44M19 26V46M169 26V42" stroke="${P}" stroke-width="3"/>`),
  mug:svg(116,112,`<path d="M84 40C116 34 118 82 82 80" fill="none" stroke-width="11"/><path d="M84 40C116 34 118 82 82 80" fill="none" stroke="${P}" stroke-width="4"/><path d="M8 24C10 52 10 78 16 100C36 108 62 108 78 100C84 78 86 52 88 24Z"/><ellipse cx="48" cy="24" rx="40" ry="11" fill="${I}"/><path d="M34 60C34 48 48 50 48 60C48 50 63 48 62 60C62 70 52 76 48 80C44 76 34 70 34 60Z" fill="${C}" stroke-width="3.5"/>`),
  book:svg(150,116,`<path d="M14 12L128 8L138 20V108L24 112L14 100Z"/><path d="M14 12L118 8V98L14 100Z" fill="${C}"/><path d="M30 12V99" /><path d="M46 32H102M46 46H84" stroke="${P}" stroke-width="5"/><path d="M76 98V122L84 114L92 122V97" fill="${B}" stroke-width="3.5"/><path d="M24 106L134 102" stroke-width="2.4"/>`),
  ears:svg(200,44,`<path d="M6 44L22 4L62 40ZM194 44L178 4L138 40Z" fill="${I}"/><path d="M20 38L26 18L46 38ZM180 38L174 18L154 38Z" fill="${C}" stroke="none"/>`),
};
/* id: [width, height, what it looks like, name if it can be tapped] */
const THINGS={
  me:[190,218,photo("desk-aisha","Portrait of Aisha Momand","Hi, that’s me"),"See my portrait bigger"],
  hello:[130,112,`<div class="desk-note" style="--c:var(--coral-200)">Structure first. Then screens.</div>`],
  ora:[172,234,ART.ears.replace("<svg",'<svg class="desk-ears"')+photo("desk-ora-sofa","Ora, Aisha’s cat, slouched on a navy sofa like a person","Ora, project manager"),"See Ora the cat bigger"],
  art1:[126,126,photo("desk-art-1","Digital artwork by Aisha Momand"),"See my digital artwork 1 bigger"],art2:[126,152,photo("desk-art-2","Digital artwork by Aisha Momand"),"See my digital artwork 2 bigger"],art3:[156,122,photo("desk-art-3","Digital artwork by Aisha Momand"),"See my digital artwork 3 bigger"],art4:[122,156,photo("desk-art-4","Digital artwork by Aisha Momand"),"See my digital artwork 4 bigger"],
  pad:[142,94,ART.pad,"Game controller"],bell:[158,70,ART.bell,"Dumbbell"],mug:[94,91,ART.mug,"Mug of coffee"],book:[114,88,ART.book,"Book"],
  red:[116,116,`<div class="desk-red">Do not press</div>`,"Do not press. No really, press me"],
};
["Figma","Figma Make","FigJam","Claude Design","Claude Code","Lovable","MAXQDA"].forEach((t,i)=>THINGS["t"+i]=[34+t.length*10.4,36,`<div class="desk-tag">${t}</div>`]);
[["🇨🇦","Canada"],["🇩🇪","Germany"],["🇩🇰","Denmark"],["🇳🇴","Norway"],["🇪🇸","Spain"],["🇮🇹","Italy"]].forEach(([f,t],i)=>THINGS["f"+i]=[56+t.length*8,36,`<div class="desk-flag"><span aria-hidden="true">${f}</span>${t}</div>`]);
const T=["t0","t1","t2","t3","t4","t5","t6"],F=["f0","f1","f2","f3","f4","f5"],A=["art1","art2","art3","art4"],O=["ora","red","pad","mug","bell","book"];
/* tidy layout: rows of [label, things, share of the width] */
const WIDE=[[["Me",["me","hello"],.19],["My tools",T,.18],["Made for fun",A,.31],["Off the clock",O,.32]],[["Places I’ve been",F,1]]],SLIM=[[["Me",["me","hello"],.46],["My tools",T,.54]],[["Made for fun",A,1]],[["Off the clock",O,1]],[["Places I’ve been",F,1]]];

host.innerHTML='<div class="desk"></div><div class="desk-bar"><button type="button" data-ora-seat class="cta-chip" style="cursor:pointer">Make it make sense</button><p>Drag it. Throw it. Tap things to see what they do.</p></div><div role="status" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"></div>';
const desk=host.children[0],btn=host.querySelector("button"),hint=host.querySelector("p"),live=host.children[2],say=document.createElement("div");say.className="desk-say";say.setAttribute("aria-hidden","true");desk.append(say);
let W=0,H=0,slim=false,tidy=calm,items=[],walls=[],engine,seen=calm,visible=false,raf=0,last=0,acc=0,held=null,jitter=0,cap=38,labels=[];
engine=M.Engine.create({enableSleeping:true,positionIterations:8});
Object.keys(THINGS).forEach(k=>{const [w,h,html,name]=THINGS[k],e=document.createElement(name?"button":"div");e.className="desk-item";if(name){e.type="button";e.setAttribute("aria-label",name)}e.innerHTML=html;desk.append(e);items.push({k,e,w0:w,h0:h,x:0,y:-400,a:0,name,body:null})});
const by=k=>items.find(i=>i.k===k),put=i=>{i.e.style.transform=`translate(${(i.x-i.w/2).toFixed(1)}px,${(i.y-i.h/2).toFixed(1)}px) rotate(${i.a.toFixed(4)}rad)`};

/* where everything goes when tidy; returns the height it needs */
function plan(){
  labels.forEach(l=>l.remove());labels=[];const pad=slim?16:32,gap=slim?9:12;let y=pad;
  for(const row of W<960?SLIM:WIDE){let x=pad,deep=0;const full=W-pad*2-(row.length-1)*(slim?12:28);
    for(const [label,ks,share] of row){const cw=full*share,l=document.createElement("div");l.className="desk-label";l.textContent=label;l.style.transform=`translate(${x}px,${y}px)`;desk.append(l);labels.push(l);
      let cy=y+(label==="Off the clock"?46:30),line=[],lw=0;const flush=()=>{const hh=Math.max(...line.map(i=>i.h));let cx=x;for(const i of line){i.tx=cx+i.w/2;i.ty=cy+hh/2;cx+=i.w+gap}cy+=hh+gap;line=[];lw=0};
      for(const k of ks){const i=by(k);if(line.length&&lw+i.w>cw+1)flush();line.push(i);lw+=i.w+gap}if(line.length)flush();
      deep=Math.max(deep,cy);x+=cw+(slim?12:28)}
    y=deep+(slim?12:16)}
  return Math.ceil(y+pad-20);
}
function size(){
  W=desk.clientWidth;slim=W<760;const s=slim?.57:Math.min(1,Math.max(.84,W/1115));
  items.forEach(i=>{const k=/^[tf]\d/.test(i.k)?(slim?.78:.94):i.k==="red"?Math.max(s,.74):s;const tiny=W<310?.88:1;i.w=i.w0*k*tiny;i.h=i.h0*k*tiny;i.e.style.width=i.w+"px";i.e.style.height=i.h+"px";i.e.style.setProperty("--cap",(i.k==="hello"?20:17)*s+"px");const g=i.e.querySelector(".desk-tag,.desk-flag,.desk-red");if(g)g.style.fontSize=(i.k==="red"?13.5*k:13*k*tiny)+"px"});
  const need=plan();H=tidy?need:slim?Math.max(470,Math.min(580,innerHeight*.66)):Math.max(460,Math.min(600,innerHeight*.68));desk.style.height=H+"px";
  M.Composite.clear(engine.world,false);const wall=(x,y,w,h)=>M.Bodies.rectangle(x,y,w,h,{isStatic:true,friction:.8});
  walls=[wall(W/2,H+100,W+800,200),wall(-100,H/2-900,200,H+2600),wall(W+100,H/2-900,200,H+2600),wall(W/2,-1900,W+800,200)];M.Composite.add(engine.world,walls);
  items.forEach(i=>{i.body=M.Bodies.rectangle(i.x,i.y,i.w,i.h,{restitution:.28,friction:.5,frictionAir:.012,density:i.k==="bell"?.004:.0012,chamfer:{radius:i.k==="red"?i.w*.42:7}});M.Body.setAngle(i.body,i.a)});
}
function wake(){items.forEach(i=>M.Sleeping.set(i.body,false))}
function drop(){ // first time: everything falls in, big things first
  const order=[...items].sort((a,b)=>b.w*b.h-a.w*a.h);order.forEach((i,n)=>{i.x=i.w/2+20+Math.random()*(W-i.w-40);i.y=-120-n*46;i.a=(Math.random()-.5)*1.3;M.Body.setPosition(i.body,i);M.Body.setAngle(i.body,i.a);M.Composite.add(engine.world,i.body)});
}
function order(){
  tidy=true;desk.classList.add("tidy");btn.textContent="Mess it up again";hint.textContent="Better, right? That’s basically my job.";live.textContent="The desk is tidy: me, my tools, things I’ve made, off the clock, and places I’ve been.";hush();
  items.forEach(i=>{i.a=Math.atan2(Math.sin(i.a),Math.cos(i.a))});H=plan();desk.style.height=H+"px";
  const now=performance.now();[...items].sort((a,b)=>a.tx-b.tx).forEach((i,n)=>glide(i,now+n*16,calm?1:720));
  if(!slim)show();run();
}
const glide=(i,at,ms)=>{i.g={at,ms,x:i.x,y:i.y,a:i.a}};
const show=()=>{if(desk.getBoundingClientRect().top<70)desk.scrollIntoView({behavior:"smooth",block:"start"})};
function mess(){
  tidy=false;desk.classList.remove("tidy");btn.textContent="Make it make sense";hint.textContent="Oh no. Drag it, throw it, tap things.";live.textContent="The desk is messy again.";items.forEach(i=>i.g=null);const tall=H;size();cap=11;setTimeout(()=>cap=38,1100);show();
  items.forEach(i=>{M.Body.setPosition(i.body,{x:Math.min(W-i.w/2,Math.max(i.w/2,i.x)),y:Math.min(H-i.h/2,i.y*Math.min(1,H/tall))});M.Composite.add(engine.world,i.body);M.Body.setVelocity(i.body,{x:(Math.random()-.5)*20,y:-4-Math.random()*7});M.Body.setAngularVelocity(i.body,(Math.random()-.5)*.5)});run();
}
function run(){if(!raf&&visible){last=performance.now();raf=requestAnimationFrame(tick)}}
function tick(n){
  raf=0;const dt=Math.min(50,n-last);last=n;let busy=false;
  if(tidy){for(const i of items){if(!i.g)continue;const t=(n-i.g.at)/i.g.ms;busy=true;if(t<=0)continue;const k=t>=1?1:1+2.2*Math.pow(t-1,3)+1.2*Math.pow(t-1,2);i.x=i.g.x+(i.tx-i.g.x)*k;i.y=i.g.y+(i.ty-i.g.y)*k;i.a=i.g.a*(1-k);put(i);if(t>=1)i.g=null}}
  else{acc+=dt;while(acc>=16.6){if(held&&held.pull){held.pull.pointA={x:held.px,y:held.py}}
      if(jitter>n)items.forEach(i=>{M.Sleeping.set(i.body,false);if(Math.random()<.3)M.Body.setVelocity(i.body,{x:i.body.velocity.x+(Math.random()-.5)*5,y:i.body.velocity.y-Math.random()*3.4})});
      M.Engine.update(engine,16.6);acc-=16.6}
    for(const i of items){const b=i.body,v=b.velocity,sp=Math.hypot(v.x,v.y);if(sp>cap)M.Body.setVelocity(b,{x:v.x*cap/sp,y:v.y*cap/sp});
      if(b.position.y>H+300||b.position.x<-260||b.position.x>W+260){M.Body.setPosition(b,{x:W/2,y:-80});M.Body.setVelocity(b,{x:0,y:0})}
      if(!b.isSleeping)busy=true;i.x=b.position.x;i.y=b.position.y;i.a=b.angle;put(i)}}
  if(talk)place();if(busy||held)run();
}
/* anything stuck above the desk gets dropped again where the pile is lowest */
setInterval(()=>{if(tidy||held||!visible||engine.gravity.y<0)return;const up=items.find(i=>i.y+i.h/2<12&&Math.hypot(i.body.velocity.x,i.body.velocity.y)<1.2);if(!up)return;
  let best=W/2,low=-1;for(let x=up.w/2+4;x<=W-up.w/2-4;x+=12){let top=H;for(const o of items)if(o!==up&&o.body.bounds.min.x<x+up.w/2&&o.body.bounds.max.x>x-up.w/2)top=Math.min(top,o.body.bounds.min.y);if(top>low){low=top;best=x}}
  wake();M.Body.setPosition(up.body,{x:best,y:Math.min(-up.h/2,low-up.h)});M.Body.setAngle(up.body,0);M.Body.setVelocity(up.body,{x:0,y:4});run()},450);
/* speech bubble */
let talk=null,timer=0;const place=()=>{const w=say.offsetWidth,h=say.offsetHeight,x=Math.min(W-w-8,Math.max(8,talk.x-w/2)),y=talk.y-talk.h/2-h-26;say.style.transform=`translate(${x}px,${y<8?Math.min(H-h-8,talk.y+talk.h/2+10):y}px)`};
const speak=(i,t)=>{talk=i;say.textContent=live.textContent=t;place();say.classList.add("on");clearTimeout(timer);timer=setTimeout(hush,2600)},hush=()=>{talk=null;say.classList.remove("on")};
const LINES=["Needs more naps.","Approved. I was asleep.","Have you tried snacks?","I moved your meeting. It’s under the couch.","Circle back after dinner.","This is my desk now.","Fine. You’re hired. Keep petting."];let pets=0;
const shove=(f)=>{if(tidy||calm)return;wake();items.forEach(i=>M.Body.setVelocity(i.body,f(i)));run()};
function tap(i){
  if(i.k==="pad"){speak(i,tidy||calm?"Mess up the desk first. Then press me.":"Cheat code: no gravity.");if(!tidy&&!calm){engine.gravity.y=-.12;shove(()=>({x:(Math.random()-.5)*7,y:-2-Math.random()*6}));setTimeout(()=>{engine.gravity.y=1;wake();run()},4200)}}
  if(i.k==="bell"){speak(i,"One more rep.");shove(o=>o===i?{x:0,y:-17}:{x:(Math.random()-.5)*6,y:-5-Math.random()*7})}
  if(i.k==="mug"){speak(i,"Too much coffee.");if(!tidy&&!calm){jitter=performance.now()+1900;wake();run()}}
  if(i.k==="book")speak(i,"Five more pages. (It’s 2 a.m.)");
  if(i.k==="red")y2k();
  if(BIG[i.k])enlarge(i.k);
}
/* every picture opens big in one window; arrows go through all of them. Ora says something new each time. id: [file, description, caption] */
const BIG={me:["aisha-portrait-2","Portrait of Aisha Momand","Hi, that’s me"],ora:["case-ora","Ora, Aisha’s cat, slouched on a navy sofa like a person"]};[1,2,3,4].forEach(n=>BIG["art"+n]=[`desk-art-${n}-large`,`Digital artwork ${n} of 4 by Aisha Momand`,"My digital artwork"]);
const KEYS=Object.keys(BIG),big=document.createElement("dialog");big.className="desk-big";big.setAttribute("aria-label","Pictures from my desk");big.innerHTML='<img alt=""><p aria-live="polite"></p><div><button type="button" aria-label="Previous picture">←</button><button type="button">Close</button><button type="button" aria-label="Next picture">→</button></div>';host.append(big);let at=0;
const fresh=k=>{const i=new Image();i.src=`assets/${BIG[k][0]}.webp`;return i},reach=n=>(n+KEYS.length)%KEYS.length;
/* put a picture in the window. way: 1 or -1 slides it in from that side while the last one leaves; the frame itself stays still */
const turn=(n,way=0)=>{at=reach(n);const k=KEYS[at],[src,alt,cap]=BIG[k],img=big.querySelector("img:not(.old)");big.querySelectorAll(".old").forEach(o=>o.remove());
  if(way){const old=img.cloneNode();old.className="old";old.alt="";old.setAttribute("aria-hidden","true");old.style.cssText=`position:absolute;left:${img.offsetLeft}px;top:${img.offsetTop}px;width:${img.offsetWidth}px;height:${img.offsetHeight}px`;img.after(old);
    const x=calm?0:24,css=getComputedStyle(document.documentElement),o={duration:parseFloat(css.getPropertyValue("--duration-base")),easing:css.getPropertyValue("--ease-out").trim(),fill:"both"};
    old.animate([{opacity:1,transform:"none"},{opacity:0,transform:`translateX(${-x*way}px)`}],o).onfinish=()=>old.remove();img.getAnimations().forEach(a=>a.cancel());img.animate([{opacity:0,transform:`translateX(${x*way}px)`},{opacity:1,transform:"none"}],o)}
  img.src=`assets/${src}.webp`;img.alt=alt;big.querySelector("p").textContent=cap||`Ora: “${LINES[pets++%LINES.length]}”`;fresh(KEYS[reach(at+1)]);fresh(KEYS[reach(at-1)])};
/* it grows out of the picture on the desk, and goes back to whichever one is showing */
const enlarge=k=>{if(big.open)return;hush();turn(KEYS.indexOf(k));openDialog(big,()=>by(KEYS[at]).e)};
KEYS.forEach(k=>by(k).e.addEventListener("pointerdown",()=>fresh(k),{once:true}));
{const [a,b,c]=big.querySelectorAll("button");a.onclick=()=>turn(at-1,-1);c.onclick=()=>turn(at+1,1);b.onclick=()=>big.leave();big.onclick=v=>{if(v.target===big)big.leave()};big.onkeydown=v=>{if(v.key==="ArrowLeft")turn(at-1,-1);if(v.key==="ArrowRight")turn(at+1,1)}}
/* dragging */
items.forEach(i=>{const e=i.e;let sx,sy,far;
  e.addEventListener("dragstart",v=>v.preventDefault());
  e.addEventListener("pointerdown",v=>{if(v.button)return;const r=desk.getBoundingClientRect(),x=v.clientX-r.left-desk.clientLeft,y=v.clientY-r.top-desk.clientTop;sx=v.clientX;sy=v.clientY;far=false;if(calm)return;e.setPointerCapture(v.pointerId);
    held={i,px:x,py:y,ox:x-i.x,oy:y-i.y};e.classList.add("held");items.forEach(o=>o.e.style.zIndex=o===i?20:Math.min(+o.e.style.zIndex||0,9));
    if(!tidy){wake();const c=Math.cos(-i.a),s=Math.sin(-i.a);held.pull=M.Constraint.create({pointA:{x,y},bodyB:i.body,pointB:{x:held.ox,y:held.oy},stiffness:.16,damping:.12,length:0});M.Composite.add(engine.world,held.pull)}else i.g=null;run()});
  e.addEventListener("pointermove",v=>{if(Math.hypot(v.clientX-sx,v.clientY-sy)>7)far=true;if(!held||held.i!==i)return;const r=desk.getBoundingClientRect();held.px=v.clientX-r.left-desk.clientLeft;held.py=v.clientY-r.top-desk.clientTop;
    if(tidy){i.x=held.px-held.ox;i.y=held.py-held.oy;put(i)}else{M.Sleeping.set(i.body,false);run()}});
  const drop=()=>{if(!held||held.i!==i)return;if(held.pull)M.Composite.remove(engine.world,held.pull);e.classList.remove("held");held=null;if(tidy){glide(i,performance.now(),420);if(far)hint.textContent="Nice try. Everything has a place now."}run()};
  e.addEventListener("pointerup",drop);e.addEventListener("pointercancel",drop);e.addEventListener("lostpointercapture",drop);
  if(i.name)e.addEventListener("click",v=>{if(v.detail&&far)return;tap(i)});
});
btn.addEventListener("click",()=>tidy?mess():order());

/* the red button changes its mind a few times, then settles on being pressed */
const face=by("red").e.firstElementChild,MIND=["Do not press","No really, press me"];let mind=0;
const flip=()=>{mind++;face.textContent=MIND[mind%2];if(!calm)face.animate([{transform:"scale(1)"},{transform:"scale(1.14)"},{transform:"scale(1)"}],{duration:360,easing:"ease-out"});if(mind<7)setTimeout(flip,mind%2?3200:2200)};
if(calm)face.textContent=MIND[1];else setTimeout(flip,5200);

/* a visit to 2004 */
let card=null,count=0,left=0;
let bar=null,end=0;
function y2k(){
  if(bar)return over();document.body.classList.add("y2k");bar=document.createElement("div");bar.className="y2k-bar";bar.innerHTML=`<button type="button">Back to ${new Date().getFullYear()} <span aria-hidden="true"></span></button><div class="y2k-run"><span>~*~ WeLcOmE 2 mY pAgE ~*~ you are visitor no. 2004 ~*~ sign my guestbook ~*~ best viewed in Netscape ~*~ brb homework ~*~</span></div>`;document.body.append(bar);bar.querySelector("button").onclick=over;live.textContent="You pressed it. Welcome to my website in 2004. The page changes back by itself in twenty seconds.";
  card=document.createElement("div");card.className="y2k-card";card.setAttribute("aria-hidden","true");card.innerHTML="<b>You pressed it.</b><strong>Welcome to my website in 2004</strong><p>I used to make Piczo pages and Tumblr themes. This is where it all started.</p>";document.body.append(card);
  left=20;const n=bar.querySelector("button span");n.textContent=`(${left})`;count=setInterval(()=>{n.textContent=`(${--left})`;if(left===14&&card)card.classList.add("off")},1000);
  end=setTimeout(over,20000);addEventListener("pointermove",stars);
}
function over(){clearTimeout(end);clearInterval(count);if(card){card.remove();card=null}document.body.classList.remove("y2k");if(bar){const f=bar.contains(document.activeElement);bar.remove();bar=null;if(f)by("red").e.focus({preventScroll:true})}removeEventListener("pointermove",stars)}
let ls=0;const stars=v=>{const n=performance.now();if(calm||n-ls<55)return;ls=n;const s=document.createElement("span");s.className="y2k-star";s.textContent="★";document.body.append(s);s.animate([{transform:`translate(${v.clientX}px,${v.clientY}px)`,opacity:1},{transform:`translate(${v.clientX+(Math.random()-.5)*40}px,${v.clientY+60}px) rotate(120deg)`,opacity:0}],{duration:800}).onfinish=()=>s.remove()};

if(calm){desk.classList.add("tidy");btn.style.display="none";hint.textContent="Tap things to see what they do."}
size();items.forEach(i=>{if(calm){i.x=i.tx;i.y=i.ty}put(i)});
new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible&&!seen&&e.intersectionRatio>.25){seen=true;drop()}if(visible)run()},{threshold:[0,.26]}).observe(desk);
let was=W;new ResizeObserver(()=>{if(desk.clientWidth===was)return;was=desk.clientWidth;const s=seen;size();if(tidy)items.forEach(i=>{i.x=i.tx;i.y=i.ty;i.a=0;i.g=null;put(i)});else if(s)drop();run()}).observe(desk);
return{items,engine};
};
