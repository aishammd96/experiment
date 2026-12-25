/* The homepage opening. A tangle runs into the scissors in the drawing; when cut() is called it snaps into straight
   rows, starting at the blades. The coral row then turns down the page and leads to Selected Works as people scroll.
   root: positioned element to draw in. figure: the cropped drawing. target: where the coral line ends.
   onCut: called as the cut starts, so the scissors can snip. With reduced motion, only the finished rows are shown.
   finished: start with the rows already straight. skip() goes straight there. hurry() plays the rest of the cut faster, for someone already scrolling. */
window.cutTheTangle=function({root,figure,target,onCut,finished}){
const NS="http://www.w3.org/2000/svg",TAU=Math.PI*2,CUT=2.3;let PACE=1.4;
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
const mk=(p,tag,a)=>{const e=document.createElementNS(NS,tag);for(const k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e};
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t,out=t=>1-Math.pow(1-t,3);
const svg=mk(root,"svg",{"aria-hidden":"true",fill:"none","stroke-linecap":"round","stroke-linejoin":"round",style:"position:absolute;left:0;top:0;width:100%;height:100%;z-index:-1;pointer-events:none;overflow:hidden"});
let S,rows=[],bits=[],lead,geo={},t0=null,id=0,shown=finished&&seenHere("thread")?1:0,gone=!!finished;
const at=el=>{let x=0,y=0,e=el;while(e&&e!==root){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}return{x,y,w:el.offsetWidth,h:el.offsetHeight}};

function build(){
  svg.textContent="";rows=[];bits=[];let seed=4211;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const f=at(figure),b=at(target),small=f.w<360,N=small?6:7,gap=small?9:15,tip=f.x+f.w*.004,cy=f.y+f.h*.845,turn=b.x+b.w/2,R=small?14:26,amp=small?44:Math.min(98,figure.parentElement.parentElement.offsetHeight*.4);
  geo={tip,cy,turn,small,end:b.y-8,last:cy+(N-1)/2*gap,R};
  for(let k=0;k<N;k++){
    const hot=k===N-1,f1=(small?120:210)+rnd()*(small?60:130),f2=(small?64:104)+rnd()*(small?30:56),p1=rnd()*TAU,p2=rnd()*TAU,p3=rnd()*TAU,Y=cy+(k-(N-1)/2)*gap,X0=hot?turn+R:-30,pts=[],n=Math.ceil((tip+30)/4);
    for(let i=0;i<=n;i++){
      const u=i/n,x=-30+(tip+30)*u,env=Math.pow(Math.sin(Math.PI/2*clamp((tip-x)/(small?70:190))),.8),nx=x+env*amp*(.62*Math.sin(TAU*x/f2+p1)+.3*Math.sin(TAU*x/(f1*.8)+p3));
      pts.push({X:mix(X0,tip-6,u),Y,tx:mix(tip+(small?4:12),nx,env),ty:cy+env*amp*(.66*Math.sin(TAU*x/f1+p2)+.42*Math.cos(TAU*x/f2+p1)),d:(tip-x)/(tip+30)});
    }
    rows.push({k,Y,pts,hot,pluck:null,el:mk(svg,"path",{stroke:hot?"var(--coral-500)":"var(--navy-900)","stroke-width":(hot?4.6:[3.4,2.4,3.8,2.6,3.4,2.4][k%6])*(small?.72:1)})});
  }
  lead=mk(svg,"path",{stroke:"var(--coral-500)","stroke-width":small?3.3:4.6,d:`M${turn+R} ${geo.last}Q${turn} ${geo.last} ${turn} ${geo.last+R}V${geo.end}`});
  geo.len=lead.getTotalLength();lead.style.strokeDasharray=geo.len+" "+geo.len;
  if(!still)for(let n=0;n<(small?10:22);n++){const s=(small?4:7)+rnd()*9,w=rnd(),q=rnd()>.5?1:-1;
    bits.push({t:.3+w*1.15,x:tip-w*w*tip*.8-10,y:cy+(rnd()-.5)*amp,vx:-40-rnd()*110,vy:-120-rnd()*130,r:rnd()*360,vr:(rnd()-.5)*600,el:mk(svg,"path",{d:`M${-s} 0C${-s/2} ${-s*q} ${s/2} ${s*q} ${s} 0`,stroke:n%3?"var(--navy-900)":"var(--coral-500)","stroke-width":small?2:3})})}
}

function draw(now){
  const t=still||gone?99:t0===null?-1:(now-t0)/1000*PACE,w=now/1000;let busy=t<CUT+.4;
  for(const r of rows){let d="";const p=r.pluck,a=p?w-p.t:9;if(a>1.8)r.pluck=null;else busy=true;
    for(const q of r.pts){
      const e=t-(.24+q.d*1.15),m=e<=0?0:out(clamp(e/.5));
      const g=r.held?Math.exp(-Math.abs(q.X-r.held.x)/120)*clamp((geo.tip-q.X)/60)*(r.hot?clamp((q.X-geo.turn-geo.R)/60):1):0;
      let y=mix(q.ty,q.Y,m)+g*(r.held?r.held.y:0)+(1-m)*3*Math.sin(w*2.4+q.X*.012+r.k);
      if(e>0&&e<1.4)y+=(geo.small?7:15)*Math.exp(-4.6*e)*Math.sin(25*e+r.k)*clamp(e*7)*clamp((geo.tip-q.X)/60);
      if(p)y+=p.a*Math.exp(-3*a)*Math.cos(30*a)*mix(Math.exp(-Math.abs(q.X-p.x)/120),Math.exp(-Math.pow((q.X-p.x)/420,2)),clamp(a*5))*clamp((geo.tip-q.X)/60)*(r.hot?clamp((q.X-geo.turn-geo.R)/60):1);
      d+=(d?"L":"M")+mix(q.tx,q.X,m).toFixed(1)+" "+y.toFixed(1);
    }
    r.el.setAttribute("d",d)}
  for(const b of bits){const a=t-b.t,on=a>0&&a<.85;b.el.style.display=on?"":"none";if(!on)continue;
    b.el.setAttribute("transform",`translate(${(b.x+b.vx*a).toFixed(1)} ${(b.y+b.vy*a+430*a*a).toFixed(1)}) rotate(${(b.r+b.vr*a).toFixed(0)})`);b.el.style.opacity=clamp((.85-a)*3.5)}
  /* the coral line: a first stretch once every row is straight, never before, then the rest as the page scrolls. It has a top speed, so it runs down and never shoots */
  const box=root.getBoundingClientRect(),reach=clamp((innerHeight*.72-box.top-geo.last)/(geo.end-geo.last));
  const want=t<1.9?0:still?1:Math.max(.12,reach);shown=Math.max(shown,shown+(still?want-shown:Math.min((want-shown)*.09,15/geo.len)));if(want-shown>.002)busy=true;else shown=Math.max(shown,want);
  lead.style.strokeDashoffset=geo.len*(1-shown);lead.style.opacity=shown>0?1:0;root.arrived=shown>.985;
  if(t>CUT+.4)gone=true;
  return busy;
}
const tick=n=>{id=0;if(!svg.isConnected)return;if(draw(n))wake()},wake=()=>{if(!id)id=requestAnimationFrame(tick)};
const redo=()=>{if(!figure.isConnected)return;build();draw(performance.now());wake()};redo();
const size=new ResizeObserver(redo);size.observe(root);addEventListener("scroll",wake,{passive:true});
if(document.fonts)document.fonts.ready.then(redo);
/* once straight, the rows are strings: the cursor catches one, pulls it a little way, and it slips off and rings. A tap plucks the nearest one. */
const PULL=small=>small?14:24;let py=null,idle=0;
const ring=(r,x,a)=>{r.held=null;r.pluck={x,t:performance.now()/1000,a};for(const o of rows)if(Math.abs(o.k-r.k)===1&&!o.held&&!o.pluck)o.pluck={x,t:r.pluck.t+.05,a:a*.28}};
const letGo=()=>{for(const r of rows)if(r.held)ring(r,r.held.x,r.held.y);wake()};
const move=e=>{
  if(still||!gone||e.pointerType!=="mouse")return;const b=root.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top,far=PULL(geo.small);
  const on=x<geo.tip-10&&!e.target.closest("a,button");clearTimeout(idle);
  for(const r of rows){
    if(r.held){const d=y-r.Y;if(!on||Math.abs(d)>far)ring(r,r.held.x,clamp(d,-far,far));else r.held={x,y:d}}
    else if(on&&py!==null&&py!==y&&(py-r.Y)*(y-r.Y)<=0&&(!r.hot||x>geo.turn+geo.R)){if(Math.abs(y-py)>far*1.5)ring(r,x,Math.sign(y-py)*far*.8);else{r.pluck=null;r.held={x,y:y-r.Y}}}
  }
  py=y;if(rows.some(r=>r.held))idle=setTimeout(letGo,350);wake()};
const tap=e=>{if(still||!gone||e.pointerType==="mouse"||e.target.closest("a,button"))return;const b=root.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;
  if(x>geo.tip)return;const r=rows.reduce((m,o)=>Math.abs(o.Y-y)<Math.abs(m.Y-y)?o:m);if(Math.abs(r.Y-y)<24){ring(r,x,PULL(geo.small)*.8);wake()}};
addEventListener("pointermove",move,{passive:true});addEventListener("click",tap);
return{done:()=>gone,remove(){size.disconnect();removeEventListener("scroll",wake);removeEventListener("pointermove",move);removeEventListener("click",tap);clearTimeout(idle);cancelAnimationFrame(id);svg.remove()},skip(){gone=true;wake()},hurry(){if(t0===null||gone)return;const n=performance.now();t0=n-(n-t0)*PACE/2.1;PACE=2.1;wake()},cut(){if(t0!==null||still||gone)return;t0=performance.now();wake();
  onCut&&onCut()}};
};

/* On a computer the coral line doesn't stop at Selected Works. It runs down the left margin, hooks around each section number and
   ends at the last word of the footer heading, where it loops into a knot and pulls straight (pullThread). The scroll draws it: it follows the reader and stops when they stop. It never crosses words.
   The only line on this page that moves. Its colours are in index.html (.long-thread). badges: the section numbers. from: the hero, whose own line has to reach the first number before this one leaves it. word: the last word of the footer heading. Reduced motion gets the whole line. */
window.runThread=function({badges,word,from}){
const NS="http://www.w3.org/2000/svg",still=matchMedia("(prefers-reduced-motion:reduce)").matches;
const svg=document.createElementNS(NS,"svg");svg.setAttribute("aria-hidden","true");svg.setAttribute("class","long-thread");document.body.append(svg);
let bits=[],total=0,shown=still?1e9:0,id=0,last=0,first=true,tied=false;
const at=el=>{let x=0,y=0,e=el;while(e){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}return{x,y,w:el.offsetWidth,h:el.offsetHeight}};
function build(){
  const b=badges.map(at),w=at(word),R=16,g=Math.round(b[0].x-40),end=w.y+w.h+parseFloat(getComputedStyle(word).fontSize)*.13;
  /* each stretch leaves one number and hooks into the next */
  const paths=b.map((p,i)=>{const out=p.y+p.h*(i?.72:.5),n=b[i+1],to=n?n.y+n.h*.28:end;
    return`M${p.x-4} ${out}H${g+R}Q${g} ${out} ${g} ${out+R}V${to-R}Q${g} ${to} ${g+R} ${to}H${n?n.x-4:w.x}`});
  /* full coral where it leaves the cut and where it ties the knot, soft beside the work so it never competes with it */
  const top=b[0].y,tall=end-top,stop=(y,c)=>`<stop offset="${(y/tall).toFixed(4)}" class="${c}"/>`;
  svg.innerHTML=`<defs><linearGradient id="thread-ink" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${top}" y2="${end}">${stop(40,"")+stop(320,"soft")+stop(tall-330,"soft")+stop(tall-110,"")}</linearGradient></defs>`;total=0;
  bits=paths.map(d=>{const el=document.createElementNS(NS,"path");el.setAttribute("d",d);svg.append(el);const len=el.getTotalLength(),from=total;total+=len;el.style.strokeDasharray=len+" "+(len+9);
    const a=+d.match(/ ([\d.]+)H/)[1],z=+d.match(/ ([\d.]+)H[\d.]+$/)[1];return{el,len,from,a,z}});
}
/* how far the line should be: level with a spot a little below the middle of the screen, and all the way at the end of the page */
function want(){
  const left=document.documentElement.scrollHeight-innerHeight-scrollY,k=.62+.38*Math.max(0,1-left/(innerHeight*.6)),at=scrollY+innerHeight*k,e=bits[bits.length-1];let to=0;
  /* the last stretch runs a little ahead, so the knot has time to tie and pull while the heading is still well in view */
  const y=at+innerHeight*.26*Math.min(1,Math.max(0,(at-e.a)/(e.z-e.a)/.7));
  for(const s of bits){if(y<s.a)break;to=s.from+(y>=s.z?s.len:s.len*Math.min(1,(y-s.a)/(s.z-s.a))*(1-60/s.len))}
  return left<4?total:to;
}
function draw(now){
  id=0;if(!svg.isConnected)return;const to=want(),dt=Math.min(50,now-last);last=now;
  const jump=first||to-shown>innerHeight*1.2,wait=!jump&&!shown&&!from.arrived;
  if(!still&&to>shown&&!wait)shown=jump?to:Math.min(to,shown+Math.max(1,(to-shown)*(1-Math.exp(-dt*.008))));first=false;
  for(const s of bits){const n=Math.min(s.len,Math.max(0,shown-s.from));s.el.style.strokeDashoffset=s.len-n;s.el.style.visibility=n?"visible":"hidden"}
  if(!tied&&shown>=total-.5){tied=true;word.querySelector("svg")?.dispatchEvent(new CustomEvent("motion",{detail:{now:jump}}))}
  if(!still&&to-shown>.5)id=requestAnimationFrame(draw);
}
const wake=()=>{if(!id){last=performance.now()-16;id=requestAnimationFrame(draw)}};
/* a change of size keeps the same share drawn, and so does coming back to the page later in the visit */
const keep=()=>{if(shown&&!still)seenHere("thread",tied?1:Math.max(seenHere("thread"),shown/total))};addEventListener("pagehide",keep);
const redo=()=>{const share=total?shown/total:seenHere("thread");build();if(!still&&share)shown=share*total;wake()};redo();
const size=new ResizeObserver(redo);size.observe(document.body);addEventListener("scroll",wake,{passive:true});
return()=>{keep();removeEventListener("pagehide",keep);size.disconnect();removeEventListener("scroll",wake);cancelAnimationFrame(id);svg.remove()};
};

/* The end of the page: the thread is knotted beside the footer heading, then pulls straight and becomes the line under "clarity".
   svg: sits inside the word, and waits for a "motion" event. On a computer runThread sends it when the long thread arrives, and the thread draws the knot first, as one line. On phones the knot is already there, it has data-motion="thread" and initMotion does. Once per visit. demo is for the design system window: true starts knotted, false starts straight. A jump, reduced motion or print gets the straight line. */
window.pullThread=function(svg,demo){
  const path=svg.firstChild,word=svg.parentNode,N=150,TAU=Math.PI*2,mix=(a,b,t)=>a+(b-a)*t;let loose=0,id=0;
  /* loose: 1 hanging in a tangle, 0 straight. Everything is measured from the word, so it fits at any size. */
  const draw=()=>{
    const W=word.offsetWidth,em=parseFloat(getComputedStyle(word).fontSize);if(!loose){path.setAttribute("d",`M0 0H${W}`);return}
    let d="";
    for(let i=0;i<=N;i++){
      const u=i/N,v=Math.max(0,(u-.36)/.64),k=Math.min(1,v*5),s=k*k*(3-2*k),own=Math.min(1,loose*(1+.6*u));
      const x=mix(W*Math.min(1,u/.36),W+em*(.3+1.15*v+(.34-.1*v)*Math.sin(TAU*3.2*v)),s),y=mix(em*.06*Math.sin(TAU*u/.12)*(1-s),em*(-.4+(.36-.1*Math.sin(TAU*1.3*v))*Math.cos(TAU*3.2*v)),s);
      d+=(i?"L":"M")+mix(W*u,x,own).toFixed(1)+" "+mix(0,y,own).toFixed(1);
    }
    path.setAttribute("d",d);
  };
  const inked=n=>{path.style.visibility=n?"":"hidden";path.style.strokeDasharray=n<1?n+" 2":""};
  const straight=()=>{cancelAnimationFrame(id);loose=0;inked(1);draw()};
  /* the long thread runs on into the knot, rests a moment, then pulls */
  const tie=()=>{let t0;const go=now=>{t0=t0??now;const t=Math.min(1,(now-t0)/620);inked(t<1?1-Math.pow(1-t,1.8):1);id=t<1?requestAnimationFrame(go):0;if(t===1)setTimeout(pull,140)};id=requestAnimationFrame(go)};
  const pull=()=>{let t0;const go=now=>{t0=t0??now;const t=Math.min(1,(now-t0)/600);loose=t<1?(t<.5?1-4*t*t*t:4*Math.pow(1-t,3)):0;draw();if(t<1)id=requestAnimationFrame(go)};id=requestAnimationFrame(go)};
  if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion:reduce)").matches&&(demo??seenHere("thread")<1)){loose=1;if(!svg.dataset.motion){path.setAttribute("pathLength",1);inked(0)}svg.addEventListener("motion",e=>seenHere("thread",1)&&e.detail.now?straight():svg.dataset.motion?setTimeout(pull,300):tie(),{once:true});addEventListener("beforeprint",straight,{once:true})}
  draw();new ResizeObserver(draw).observe(word);
};
